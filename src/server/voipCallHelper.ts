import fs from "fs";
import path from "path";
import { spawn, execFile } from "child_process";
import { PassThrough } from "stream";
import { promisify } from "util";
import {
  createCallManager,
  createNodeDatachannelDialer,
  CallStatus,
  entersState,
  createAudioPlayer,
  createAudioResource,
  createVideoPlayer,
  createVideoResource,
  VideoStreamType,
} from "baileys-voip";

const execFileAsync = promisify(execFile);

export const MAX_VOIP_CALL_DURATION_MS = 180_000; // 3 minutes hard safety cap
export const VOIP_VIDEO_FPS = 15;
export const VOIP_VIDEO_WIDTH = 480;
export const VOIP_VIDEO_HEIGHT = 848;
export const VOIP_VIDEO_BITRATE = 750_000;

const MAX_DEBUG_LOG_LINES = 200;

export function appendVoipDebugLog(tenantId: string, line: string) {
  try {
    const safeTenant = String(tenantId || "primary").replace(/[^a-zA-Z0-9_-]/g, "_");
    const logPath = path.resolve(process.cwd(), "data", "sessions", safeTenant, "voip_debug.log");
    fs.mkdirSync(path.dirname(logPath), { recursive: true });
    const entry = `[${new Date().toISOString()}] ${line}\n`;
    fs.appendFileSync(logPath, entry, "utf-8");
    // Keep file compact
    const stat = fs.statSync(logPath);
    if (stat.size > 64 * 1024) {
      const lines = fs.readFileSync(logPath, "utf-8").split("\n").filter(Boolean);
      fs.writeFileSync(logPath, lines.slice(-MAX_DEBUG_LOG_LINES).join("\n") + "\n", "utf-8");
    }
  } catch {}
}

/**
 * Ensures a @kaels/casileys socket implements the small helper surface
 * expected by baileys-voip's VoipHost adapter.
 */
export function ensureVoipSocketCompat(
  sock: any,
  isSocketOnline: () => boolean,
  onLog?: (level: string, msg: string) => void
) {
  if (!sock) return sock;
  if (typeof sock.getStatus !== "function") {
    sock.getStatus = () => {
      if (sock?.ws?.isOpen) return "open";
      return isSocketOnline() ? "open" : "close";
    };
  }
  if (typeof sock.onUnexpectedError !== "function") {
    sock.onUnexpectedError = (err: any, msg: string) => {
      onLog?.("WARN", `[VOIP] ${msg}: ${err?.message || err}`);
    };
  }
  // baileys-voip's WASM passes Uint8Array buffers, while @kaels/casileys libsignal strictly checks Buffer.isBuffer()
  const repo = sock.signalRepository;
  if (repo && !repo.__voipBufferShimmed) {
    repo.__voipBufferShimmed = true;
    if (typeof repo.decryptMessage === "function") {
      const origDecrypt = repo.decryptMessage.bind(repo);
      repo.decryptMessage = (args: any) => {
        if (args && args.ciphertext && !Buffer.isBuffer(args.ciphertext)) {
          args = { ...args, ciphertext: Buffer.from(args.ciphertext) };
        }
        return origDecrypt(args);
      };
    }
    if (typeof repo.encryptMessage === "function") {
      const origEncrypt = repo.encryptMessage.bind(repo);
      repo.encryptMessage = (args: any) => {
        if (args && args.data && !Buffer.isBuffer(args.data)) {
          args = { ...args, data: Buffer.from(args.data) };
        }
        return origEncrypt(args);
      };
    }
  }
  return sock;
}

/**
 * Creates a native baileys-voip CallManager attached to a Baileys/Casileys socket,
 * with a diagnostic relay dialer wrapper and generous relay timeout.
 */
export function createBotVoipManager(
  sock: any,
  isSocketOnline: () => boolean,
  onLog?: (level: string, msg: string) => void,
  tenantId?: string
) {
  ensureVoipSocketCompat(sock, isSocketOnline, onLog);

  const trace = (level: string, msg: string) => {
    onLog?.(level, msg);
    if (tenantId) appendVoipDebugLog(tenantId, `[${level}] ${msg}`);
  };

  const baseDialer = createNodeDatachannelDialer({
    timeoutMs: 20_000,
    onSendStats: (stats) => {
      if (stats.sentPackets > 0 || stats.shedAll > 0) {
        trace("INFO", `[VOIP RELAY STATS] sent=${stats.sentPackets}pkts (${stats.sentBytes}B) shed=${stats.shedAll} maxBacklog=${stats.maxBacklog}`);
      }
    },
  });

  const wrappedDialer: typeof baseDialer = async (endpoint, events) => {
    trace("INFO", `[VOIP RELAY] Dialing ${endpoint.ip}:${endpoint.port}...`);
    try {
      const channel = await baseDialer(endpoint, {
        onPacket: events.onPacket,
        onClose: (reason) => {
          trace("WARN", `[VOIP RELAY] Closed (${endpoint.ip}:${endpoint.port}): ${reason || "normal"}`);
          events.onClose(reason);
        },
      });
      trace("INFO", `[VOIP RELAY] Opened ${endpoint.ip}:${endpoint.port}`);
      return channel;
    } catch (err: any) {
      trace("ERROR", `[VOIP RELAY] Failed ${endpoint.ip}:${endpoint.port}: ${err?.message || err}`);
      throw err;
    }
  };

  const manager = createCallManager(sock, { dialRelay: wrappedDialer });
  manager.on("error", (err: any) => {
    trace("WARN", `[VOIP] Engine error: ${err?.message || err}`);
  });
  manager.on("missed", (callId: string, reason: string, info: any) => {
    trace("INFO", `[VOIP] Missed call ${callId} reason=${reason} from=${info?.from || "?"}`);
  });
  manager.on("endedElsewhere", (callId: string, outcome: string, info: any) => {
    trace("INFO", `[VOIP] Call ${callId} ended elsewhere outcome=${outcome} from=${info?.from || "?"}`);
  });
  return manager;
}

/**
 * Checks quickly whether a media file contains an audio stream via ffprobe.
 */
export async function mediaHasAudioStream(filePath: string): Promise<boolean> {
  try {
    const { stdout } = await execFileAsync(
      "ffprobe",
      [
        "-v", "error",
        "-select_streams", "a:0",
        "-show_entries", "stream=codec_type",
        "-of", "csv=p=0",
        filePath,
      ],
      { timeout: 4000 }
    );
    return stdout.trim().toLowerCase().includes("audio");
  } catch {
    return false;
  }
}

/**
 * Encodes any uploaded video directly to H.264 Constrained Baseline (avc1.42E01F) Annex-B
 * in a single FFmpeg process using `-vsync` (compatible with FFmpeg 4.x, 5.x, 6.x, and 7.x;
 * avoids baileys-voip's FFmpeg-5.1+-only `-fps_mode` flag).
 */
export function createCompatibleVideoResource(
  filePath: string,
  options: {
    width?: number;
    height?: number;
    fps?: number;
    bitrate?: number;
    loopCount?: number;
  } = {}
) {
  const width = options.width ?? VOIP_VIDEO_WIDTH;
  const height = options.height ?? VOIP_VIDEO_HEIGHT;
  const fps = options.fps ?? VOIP_VIDEO_FPS;
  const bitrate = options.bitrate ?? VOIP_VIDEO_BITRATE;
  const safeLoopCount = Math.max(1, Math.min(5, Number(options.loopCount) || 1));
  const gop = fps * 2;
  const ffmpegBin = process.env.FFMPEG_PATH || "ffmpeg";

  const args: string[] = [
    "-hide_banner",
    "-loglevel", "error",
    ...(safeLoopCount > 1 ? ["-stream_loop", String(safeLoopCount - 1)] : []),
    "-i", filePath,
    "-an",
    "-vf",
    `scale=${width}:${height}:force_original_aspect_ratio=increase,crop=${width}:${height}:(iw-ow)/2:(ih-oh)/2,setsar=1,fps=${fps},format=yuv420p`,
    "-c:v", "libx264",
    "-profile:v", "baseline",
    "-level:v", "3.1",
    "-preset", "veryfast",
    "-tune", "zerolatency",
    "-pix_fmt", "yuv420p",
    "-g", String(gop),
    "-keyint_min", String(gop),
    "-sc_threshold", "0",
    "-bf", "0",
    "-b:v", String(bitrate),
    "-maxrate", String(bitrate),
    "-bufsize", String(Math.round(bitrate / 2)),
    "-x264-params", "repeat-headers=1",
    "-bsf:v", "h264_metadata=aud=insert",
    "-vsync", "passthrough",
    "-f", "h264",
    "pipe:1",
  ];

  const proc = spawn(ffmpegBin, args, { stdio: ["ignore", "pipe", "pipe"] });
  const output = new PassThrough();
  let stderrTail = "";
  let killed = false;

  proc.stderr?.on("data", (chunk: Buffer) => {
    stderrTail = (stderrTail + chunk.toString("utf8")).slice(-500);
  });

  proc.stdout.pipe(output, { end: false });

  proc.once("error", (err) => {
    output.destroy(err);
  });

  proc.once("close", (code, signal) => {
    if (killed || code === 0) {
      output.end();
    } else {
      const detail = stderrTail.trim();
      output.destroy(new Error(`FFmpeg video encode failed (${code ?? signal})${detail ? `: ${detail}` : ""}`));
    }
  });

  const kill = () => {
    killed = true;
    try { output.destroy(); } catch {}
    if (proc.exitCode === null) {
      try { proc.kill("SIGKILL"); } catch {}
    }
  };

  output.once("close", () => {
    if (proc.exitCode === null) {
      killed = true;
      try { proc.kill("SIGKILL"); } catch {}
    }
  });

  const resource = createVideoResource(output, {
    width,
    height,
    fps,
    bitrate,
    inputType: VideoStreamType.H264,
  });

  return { resource, kill };
}

export interface StreamMediaOptions {
  isVideoCall: boolean;
  videoFilePath?: string | null;
  audioFilePath?: string | null;
  loopCount?: number;
  maxDurationMs?: number;
  tenantId?: string;
  onLog?: (level: string, msg: string) => void;
}

/**
 * Accepts an incoming WhatsApp call offer via baileys-voip and streams the uploaded
 * video (with its audio track) or voice clip live inside the active call.
 */
export async function acceptAndStreamMediaIntoCall(offer: any, options: StreamMediaOptions) {
  const {
    isVideoCall,
    videoFilePath,
    audioFilePath,
    loopCount = 1,
    maxDurationMs = MAX_VOIP_CALL_DURATION_MS,
    tenantId,
    onLog,
  } = options;

  const trace = (level: string, msg: string) => {
    onLog?.(level, msg);
    if (tenantId) appendVoipDebugLog(tenantId, `[${level}] ${msg}`);
  };

  const hasVideoFile = Boolean(isVideoCall && videoFilePath && fs.existsSync(videoFilePath));
  const hasAudioFile = Boolean(audioFilePath && fs.existsSync(audioFilePath));
  const safeLoopCount = Math.max(1, Math.min(5, Number(loopCount) || 1));

  trace("INFO", `[VOIP CALL] Accepting offer id=${offer.id} video=${hasVideoFile} hasAudio=${hasAudioFile} loop=${safeLoopCount}`);

  // Accept call natively via WhatsApp WebRTC/VoIP stack
  const call = await offer.accept({
    video: hasVideoFile,
    fps: VOIP_VIDEO_FPS,
  });

  let ended = false;
  let hangupTimer: ReturnType<typeof setTimeout> | null = null;
  let safetyTimer: ReturnType<typeof setTimeout> | null = null;
  let videoPlayer: any = null;
  let audioPlayer: any = null;
  let stopVideoEncoder: (() => void) | null = null;

  const cleanup = () => {
    ended = true;
    if (hangupTimer) {
      clearTimeout(hangupTimer);
      hangupTimer = null;
    }
    if (safetyTimer) {
      clearTimeout(safetyTimer);
      safetyTimer = null;
    }
    try { stopVideoEncoder?.(); } catch {}
    stopVideoEncoder = null;
    try { videoPlayer?.stop?.(); } catch {}
    try { audioPlayer?.stop?.(); } catch {}
  };

  call.on?.("stateChange", (oldState: any, newState: any) => {
    const reasonStr = newState?.endReason ? ` reason=${JSON.stringify(newState.endReason)}` : "";
    trace("INFO", `[VOIP CALL] State ${oldState?.status || "?"} -> ${newState?.status || "?"}${reasonStr}`);
    if (newState?.status === CallStatus.Ended) {
      cleanup();
    }
  });

  call.on?.("error", (err: any) => {
    trace("WARN", `[VOIP CALL] Stream error: ${err?.message || err}`);
  });

  // Wait until relay media path is Active
  try {
    await entersState(call, CallStatus.Active, 45_000);
  } catch (waitErr: any) {
    const endReason = call?.state?.endReason ? ` endReason=${JSON.stringify(call.state.endReason)}` : "";
    cleanup();
    try { await call.hangup?.(); } catch {}
    throw new Error(`Call did not reach Active state (${waitErr?.message || waitErr})${endReason}`);
  }

  const scheduleHangup = (delayMs = 900) => {
    if (ended || hangupTimer) return;
    hangupTimer = setTimeout(() => {
      hangupTimer = null;
      if (!ended) {
        cleanup();
        void call.hangup?.().catch(() => {});
      }
    }, delayMs);
  };

  // Hard max call duration guard (3 min default)
  safetyTimer = setTimeout(() => {
    if (!ended) {
      trace("INFO", `[VOIP CALL] Reached max duration (${Math.round(maxDurationMs / 1000)}s), hanging up.`);
      cleanup();
      void call.hangup?.().catch(() => {});
    }
  }, maxDurationMs);

  // Determine which audio track to play
  let effectiveAudioPath: string | null = null;
  if (hasVideoFile && videoFilePath) {
    const videoHasAudio = await mediaHasAudioStream(videoFilePath);
    if (videoHasAudio) {
      effectiveAudioPath = videoFilePath;
    } else if (hasAudioFile && audioFilePath) {
      effectiveAudioPath = audioFilePath;
    }
  } else if (hasAudioFile && audioFilePath) {
    effectiveAudioPath = audioFilePath;
  }

  trace("INFO", `[VOIP CALL] Active! Streaming video=${hasVideoFile ? "YES" : "NO"} audio=${effectiveAudioPath ? "YES" : "NO"}`);

  // Stream video live inside the call (noSubscriber: "pause" avoids premature hangup on transient state)
  if (hasVideoFile && videoFilePath) {
    videoPlayer = createVideoPlayer({ behaviors: { noSubscriber: "pause" } });
    call.subscribe(videoPlayer);

    const { resource: videoResource, kill } = createCompatibleVideoResource(videoFilePath, {
      width: VOIP_VIDEO_WIDTH,
      height: VOIP_VIDEO_HEIGHT,
      fps: VOIP_VIDEO_FPS,
      bitrate: VOIP_VIDEO_BITRATE,
      loopCount: safeLoopCount,
    });
    stopVideoEncoder = kill;

    try {
      void call.setVideoOrientation?.(0)?.catch?.(() => {});
    } catch {}

    let videoPlayedFrames = false;
    videoPlayer.on("playing", () => {
      if (!videoPlayedFrames) {
        videoPlayedFrames = true;
        trace("INFO", `[VOIP VIDEO] Streaming full-screen portrait video (${VOIP_VIDEO_WIDTH}x${VOIP_VIDEO_HEIGHT}, ${safeLoopCount}×).`);
      }
    });

    videoPlayer.on("error", (err: any) => {
      trace("WARN", `[VOIP VIDEO] Playback error: ${err?.message || err}`);
      scheduleHangup(600);
    });

    videoPlayer.on("idle", () => {
      if (!ended && videoPlayedFrames) {
        trace("INFO", `[VOIP VIDEO] Finished streaming uploaded video (${safeLoopCount}×).`);
        scheduleHangup(900);
      }
    });

    videoPlayer.play(videoResource);
  }

  // Stream audio live inside the call (re-plays on idle up to loopCount times)
  if (effectiveAudioPath) {
    audioPlayer = createAudioPlayer({ behaviors: { noSubscriber: "pause" } });
    call.subscribe(audioPlayer);

    let remainingPlays = safeLoopCount;
    let audioPlayed = false;
    const playNextAudio = () => {
      if (ended || remainingPlays <= 0) return;
      remainingPlays--;
      try {
        const res = createAudioResource(effectiveAudioPath!);
        audioPlayer.play(res);
      } catch (err: any) {
        trace("WARN", `[VOIP AUDIO] Failed to create audio resource: ${err?.message || err}`);
        if (!hasVideoFile) scheduleHangup(600);
      }
    };

    audioPlayer.on("playing", () => {
      if (!audioPlayed) {
        audioPlayed = true;
        trace("INFO", `[VOIP AUDIO] Streaming live audio frames.`);
      }
    });

    audioPlayer.on("error", (err: any) => {
      trace("WARN", `[VOIP AUDIO] Playback error: ${err?.message || err}`);
      if (!hasVideoFile) scheduleHangup(600);
    });

    audioPlayer.on("idle", () => {
      if (ended || !audioPlayed) return;
      if (remainingPlays > 0) {
        playNextAudio();
      } else if (!hasVideoFile) {
        trace("INFO", `[VOIP AUDIO] Finished streaming uploaded audio (${safeLoopCount}×).`);
        scheduleHangup(900);
      }
    });

    playNextAudio();
  }

  // If neither video nor audio file is uploaded, keep the answered call brief & clean
  if (!hasVideoFile && !effectiveAudioPath) {
    scheduleHangup(4000);
  }

  return call;
}
