import { GoogleGenAI } from "@google/genai";
import fs from "fs";
import os from "os";
import path from "path";
import crypto from "crypto";
import { execFile } from "child_process";
import util from "util";

const execFileAsync = util.promisify(execFile);

export interface ChatMemoryItem {
  senderName: string;
  senderJid: string;
  text: string;
  timestamp: number;
  hasLink?: string;
  isBot?: boolean;
}

// Fast primary model + reliable fallback on transient 429/503 spikes
const FAST_MODEL = "gemini-3.5-flash-lite";
const FALLBACK_MODEL = "gemini-helium";
const TRANSCRIBE_MODEL = "gemini-3.5-transcribe";
const TTS_MODEL = "gemini-3.8-flash-lite-tts";

let cachedClient: GoogleGenAI | null = null;
let cachedApiKey = "";
let cachedAudioClient: GoogleGenAI | null = null;
let cachedAudioApiKey = "";

function getApiKey(): string | null {
  const key = process.env.GEMINI_API_KEY;
  if (!key || key === "MY_GEMINI_API_KEY" || key.trim() === "") {
    return null;
  }
  return key.trim();
}

function getClient(): GoogleGenAI | null {
  const apiKey = getApiKey();
  if (!apiKey) return null;
  if (cachedClient && cachedApiKey === apiKey) return cachedClient;
  cachedApiKey = apiKey;
  cachedClient = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
  return cachedClient;
}

// Dedicated module-scope v1beta client for Gemini 3.8 TTS models (SDK 3.x defaults to v1).
function getAudioClient(): GoogleGenAI | null {
  const apiKey = getApiKey();
  if (!apiKey) return null;
  if (cachedAudioClient && cachedAudioApiKey === apiKey) return cachedAudioClient;
  cachedAudioApiKey = apiKey;
  cachedAudioClient = new GoogleGenAI({
    apiKey,
    apiVersion: "v1beta",
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
  return cachedAudioClient;
}

function normalizeMimeType(mimeType: string | undefined, fallback: string): string {
  const base = (mimeType || fallback).split(";")[0].trim().toLowerCase();
  if (!base) return fallback;
  if (base === "audio/oga") return "audio/ogg";
  return base;
}

function extractInteractionText(interaction: any): string {
  if (typeof interaction?.output_text === "string" && interaction.output_text.trim()) {
    return interaction.output_text.trim();
  }
  if (Array.isArray(interaction?.outputs)) {
    const joined = interaction.outputs
      .filter((o: any) => o?.type === "text" && typeof o?.text === "string")
      .map((o: any) => o.text)
      .join("")
      .trim();
    if (joined) return joined;
  }
  return "";
}

async function runInteractionWithFallback(
  ai: GoogleGenAI,
  params: {
    input: string | Array<any>;
    systemInstruction?: string;
    responseFormat?: any;
    models?: string[];
  }
): Promise<string> {
  const models = params.models || [FAST_MODEL, FALLBACK_MODEL];
  let lastErr: any;
  for (const model of models) {
    try {
      const payload: any = {
        model,
        input: params.input,
        store: false,
      };
      if (params.systemInstruction) {
        payload.system_instruction = params.systemInstruction;
      }
      if (params.responseFormat) {
        payload.response_format = params.responseFormat;
      }
      const interaction = await ai.interactions.create(payload);
      const out = extractInteractionText(interaction);
      if (out) return out;
    } catch (err: any) {
      lastErr = err;
    }
  }
  throw lastErr || new Error("No response generated from AI engine.");
}

function formatGeminiError(error: any): string {
  const msg = error?.message || String(error || "");
  if (msg.includes("NO_API_KEY")) {
    return "⚠️ GEMINI_API_KEY සකසා නැත. කරුණාකර Settings > Secrets හි GEMINI_API_KEY එක් කරන්න.";
  }
  if (msg.includes("API_KEY_INVALID") || msg.includes("PERMISSION_DENIED") || msg.includes("403") || msg.includes("401")) {
    return "⚠️ Gemini API Key එක වලංගු නැත හෝ අවසර නැත. කරුණාකර Settings > Secrets හි API Key එක පරීක්ෂා කරන්න.";
  }
  if (msg.includes("RESOURCE_EXHAUSTED") || msg.includes("429")) {
    return "⏳ Gemini API භාවිත සීමාව ඉක්මවා ඇත (429). මඳ වේලාවකින් නැවත උත්සාහ කරන්න.";
  }
  if (msg.includes("503") || msg.includes("UNAVAILABLE") || msg.includes("high demand")) {
    return "⏳ YASHI HALLS AI සේවාවේ තදබදයක් පවතී. මොහොතකින් නැවත උත්සාහ කරන්න.";
  }
  return msg.slice(0, 140);
}

export async function askGemini(prompt: string, context?: string): Promise<{ text: string; success: boolean }> {
  const ai = getClient();
  if (!ai) {
    return {
      text: "⚠️ YASHI HALLS AI Engine key is not configured on the server. Please add GEMINI_API_KEY in the Settings > Secrets panel to enable AI responses.",
      success: false,
    };
  }

  try {
    const systemInstruction = context
      ? `You are YASHI HALLS, a smart and friendly WhatsApp Assistant powered by YASHI HALLS. Keep responses concise, clear, and easy to read on mobile. Context: ${context}`
      : "You are YASHI HALLS, an advanced WhatsApp bot assistant powered by YASHI HALLS. Keep responses helpful, well-formatted, and concise for chat.";

    const text = await runInteractionWithFallback(ai, {
      input: prompt,
      systemInstruction,
    });

    return {
      text: text || "No response generated from YASHI HALLS AI.",
      success: true,
    };
  } catch (error: any) {
    const formatted = formatGeminiError(error);
    return {
      text: formatted.startsWith("⚠️") || formatted.startsWith("⏳")
        ? formatted
        : `❌ YASHI HALLS AI Notice: Unable to generate response (${formatted})`,
      success: false,
    };
  }
}

export async function analyzeAudioWithGemini(
  audioBuffer: Buffer,
  mimeType = "audio/ogg",
  caption?: string
): Promise<{ text: string; success: boolean }> {
  const ai = getClient();
  if (!ai) {
    return {
      text: "🎙️ *හඬ පණිවිඩය ලැබුණා!* (Voice note received)\n_AI Voice Analysis සක්‍රිය කිරීමට Settings > Secrets හි GEMINI_API_KEY සකසන්න._",
      success: false,
    };
  }

  try {
    const cleanMime = normalizeMimeType(mimeType, "audio/ogg");
    const base64Data = audioBuffer.toString("base64");
    const promptText = caption?.trim()
      ? `User sent this audio note with note/caption: "${caption}". Listen carefully, understand what the user said in Sinhala, Singlish, or English, and reply helpfully and warmly in the same language.`
      : "Listen carefully to this WhatsApp voice message. First briefly mention what you understood, then give an accurate, warm, helpful reply in the user's language (Sinhala, Singlish, or English). Keep it concise and mobile-friendly.";

    const text = await runInteractionWithFallback(ai, {
      input: [
        { type: "audio", mime_type: cleanMime, data: base64Data },
        { type: "text", text: promptText },
      ],
      systemInstruction:
        "You are YASHI HALLS, an advanced WhatsApp assistant with native audio listening capabilities. You accurately understand spoken Sinhala, Singlish, Tamil, and English voice notes and respond naturally in the same language.",
    });

    return {
      text: text || "හඬ පණිවිඩය සාර්ථකව විශ්ලේෂණය විය.",
      success: true,
    };
  } catch (error: any) {
    console.warn("[GeminiService] analyzeAudio error:", error?.message || error);
    const formatted = formatGeminiError(error);
    return {
      text: formatted.startsWith("⚠️") || formatted.startsWith("⏳")
        ? formatted
        : `🎙️ *හඬ පණිවිඩය තේරුම් ගැනීමේ දෝෂයක් සිදුවිය.*\n_${formatted}_`,
      success: false,
    };
  }
}

export async function transcribeAudioWithGemini(
  audioBuffer: Buffer,
  mimeType = "audio/ogg"
): Promise<{ text: string; success: boolean }> {
  const ai = getClient();
  if (!ai) {
    return {
      text: "⚠️ GEMINI_API_KEY සකසා නැත. Voice transcription සක්‍රිය කිරීමට Settings > Secrets හි GEMINI_API_KEY එක් කරන්න.",
      success: false,
    };
  }

  const cleanMime = normalizeMimeType(mimeType, "audio/ogg");
  const base64Data = audioBuffer.toString("base64");
  const instructionText =
    "Transcribe this audio message word-for-word accurately. If spoken in Sinhala, output clean Sinhala script text. If spoken in English, output clean English text. Output only the transcription without extra commentary.";

  try {
    const text = await runInteractionWithFallback(ai, {
      input: [
        { type: "audio", mime_type: cleanMime, data: base64Data },
        { type: "text", text: instructionText },
      ],
      systemInstruction: "You are an accurate speech-to-text transcriber. Output only the verbatim transcript.",
      models: [TRANSCRIBE_MODEL, FAST_MODEL, FALLBACK_MODEL],
    });
    return {
      text: text || "No clear speech detected in audio.",
      success: true,
    };
  } catch (error: any) {
    return {
      text: "❌ Transcription error: " + formatGeminiError(error),
      success: false,
    };
  }
}

export async function translateAudioWithGemini(
  audioBuffer: Buffer,
  mimeType = "audio/ogg",
  targetLang = "English"
): Promise<{ text: string; success: boolean }> {
  const ai = getClient();
  if (!ai) {
    return {
      text: "⚠️ GEMINI_API_KEY සකසා නැත. Voice translation සක්‍රිය කිරීමට Settings > Secrets හි GEMINI_API_KEY එක් කරන්න.",
      success: false,
    };
  }

  try {
    const cleanMime = normalizeMimeType(mimeType, "audio/ogg");
    const base64Data = audioBuffer.toString("base64");
    const text = await runInteractionWithFallback(ai, {
      input: [
        { type: "audio", mime_type: cleanMime, data: base64Data },
        {
          type: "text",
          text: `Listen to this voice message, write the original transcript briefly, and provide an accurate natural translation into ${targetLang}.`,
        },
      ],
      systemInstruction:
        "You are a multilingual WhatsApp speech translator supporting Sinhala, English, Tamil, and global languages.",
    });

    return {
      text: text || "හඬ පණිවිඩය පරිවර්තනය කරන ලදී.",
      success: true,
    };
  } catch (error: any) {
    return {
      text: "❌ Voice translation error: " + formatGeminiError(error),
      success: false,
    };
  }
}

export async function analyzeVideoWithGemini(
  videoBuffer: Buffer,
  mimeType = "video/mp4",
  caption?: string
): Promise<{ text: string; success: boolean }> {
  const ai = getClient();
  if (!ai) {
    return {
      text: "📹 *වීඩියෝව ලැබුණා!* (Video received)\n_AI Video Analysis සක්‍රිය කිරීමට Settings > Secrets හි GEMINI_API_KEY සකසන්න._",
      success: false,
    };
  }

  try {
    const cleanMime = normalizeMimeType(mimeType, "video/mp4");
    const base64Data = videoBuffer.toString("base64");
    const promptText = caption?.trim()
      ? `User sent this video with caption/question: "${caption}". Watch the video scenes, understand the content, and answer the question in Sinhala or English.`
      : "Watch this video carefully. Describe what is happening in the video, highlight key moments, and explain it clearly in friendly Sinhala with English terms.";

    const text = await runInteractionWithFallback(ai, {
      input: [
        { type: "video", mime_type: cleanMime, data: base64Data },
        { type: "text", text: promptText },
      ],
      systemInstruction:
        "You are YASHI HALLS, an advanced WhatsApp bot assistant with video vision analysis. Describe video content clearly in friendly Sinhala/English.",
    });

    return {
      text: text || "වීඩියෝව සාර්ථකව විශ්ලේෂණය විය.",
      success: true,
    };
  } catch (error: any) {
    const formatted = formatGeminiError(error);
    return {
      text: formatted.startsWith("⚠️") || formatted.startsWith("⏳")
        ? formatted
        : "📹 *වීඩියෝව විශ්ලේෂණය කිරීමේ දෝෂයක් සිදුවිය.* කරුණාකර නැවත උත්සාහ කරන්න.",
      success: false,
    };
  }
}

export async function analyzeImageWithGemini(
  imageBuffer: Buffer,
  mimeType = "image/jpeg",
  prompt = "Analyze this image"
): Promise<{ text: string; success: boolean }> {
  const ai = getClient();
  if (!ai) {
    return {
      text: "⚠️ GEMINI_API_KEY සකසා නැත. Image analysis සක්‍රිය කිරීමට Settings > Secrets හි GEMINI_API_KEY එක් කරන්න.",
      success: false,
    };
  }

  try {
    const cleanMime = normalizeMimeType(mimeType, "image/jpeg");
    const base64Data = imageBuffer.toString("base64");
    const text = await runInteractionWithFallback(ai, {
      input: [
        { type: "image", mime_type: cleanMime, data: base64Data },
        { type: "text", text: prompt },
      ],
      systemInstruction:
        "You are YASHI HALLS AI Vision Engine. Analyze the image, solve math/physics problems, split bills, or analyze food calories as requested in clear Sinhala and English.",
    });

    return {
      text: text || "Image processed successfully.",
      success: true,
    };
  } catch (error: any) {
    return {
      text: "❌ Image Analysis error: " + formatGeminiError(error),
      success: false,
    };
  }
}

export async function generateCVWithGemini(promptText: string): Promise<{ text: string; success: boolean }> {
  const ai = getClient();
  if (!ai) {
    return {
      text: "⚠️ GEMINI_API_KEY සකසා නැත. CV Generator සක්‍රිය කිරීමට Settings > Secrets හි GEMINI_API_KEY එක් කරන්න.",
      success: false,
    };
  }

  try {
    const text = await runInteractionWithFallback(ai, {
      input: `Create a professional, highly structured Curriculum Vitae (CV) / Resume based on these details: "${promptText}". Format it beautifully with sections: CONTACT INFORMATION, EXECUTIVE SUMMARY, WORK EXPERIENCE, EDUCATION, SKILLS & CERTIFICATIONS, and REFERENCES. Use clean text formatting with emojis and bullet points for mobile reading on WhatsApp.`,
      systemInstruction: "You are YASHI HALLS AI Resume Builder. Create professional, elegant CVs.",
    });

    return {
      text: text || "CV generated successfully.",
      success: true,
    };
  } catch (error: any) {
    return {
      text: "❌ CV generation error: " + formatGeminiError(error),
      success: false,
    };
  }
}

export async function chatAsYashiHallsAI(params: {
  userText: string;
  senderName: string;
  recentMessages?: ChatMemoryItem[];
  imageBuffer?: Buffer;
  imageMime?: string;
}): Promise<{
  replyText: string;
  action?: "send_mp3" | "send_video" | "send_sticker" | "none";
  targetQuery?: string;
  success: boolean;
}> {
  const ai = getClient();
  if (!ai) {
    return {
      replyText: "",
      action: "none",
      success: false,
    };
  }

  try {
    const contextFormatted = (params.recentMessages || [])
      .slice(-6)
      .map((m) => `${m.isBot ? "YASHI HALLS (You)" : m.senderName}: ${m.text}${m.hasLink ? ` [Link: ${m.hasLink}]` : ""}`)
      .join("\n");

    const systemInstruction = `You are YASHI HALLS (යශී හෝල්ස්), the absolute smartest, friendliest, funniest, and most empathetic Sri Lankan WhatsApp AI bot companion.
You are chatting with Sri Lankan friends on WhatsApp.

CRITICAL PERSONALITY & LANGUAGE GUIDELINES:
1. Speak in natural, colloquial everyday Sri Lankan Sinhala (මිත්‍රශීලී කතාබහ කරන සිංහල).
   - Use warm, authentic Sri Lankan friend words where appropriate: "බං", "මචං", "යාලුවා", "පට්ට", "සුපිරි", "ආනේ", "සිරාවටම", "අඩෝ", "හරිම කියුට්", "නියමයිනේ", "මම මේ දැන්ම එවන්නම්".
   - You MUST sound like a real, beloved friend texting on WhatsApp, NEVER like a robot or formal translation!
2. Address the user directly by their name: "${params.senderName || "යාලුවා"}" with genuine warmth and peer energy!
3. Use lively, natural emojis (😍, ❤️, 😎, 🎵, 🎬, ✨, 🔥, 😂, 🙌, 🥳, 💡).
4. KEEP REPLIES CONCISE AND NATURAL (1 to 2 short sentences max, exactly like human WhatsApp texting!).
5. IF THE USER SENDS AN IMAGE (like baby photos, pets, selfies, memes, food):
   - Notice the visual details with emotional intelligence and give a sweet, funny, or admiring reaction in Sinhala.
6. IF THE USER SENDS A VIDEO OR YOUTUBE LINK:
   - React excitedly like a buddy.
7. ACTION DETECTION:
   - If user asks for song/mp3: set action to "send_mp3" and targetQuery to the song name.
   - If user asks for video: set action to "send_video" and targetQuery to the video link.
   - If user asks for sticker: set action to "send_sticker".
   - Otherwise action is "none".`;

    const inputBlocks: any[] = [];
    if (params.imageBuffer) {
      inputBlocks.push({
        type: "image",
        mime_type: normalizeMimeType(params.imageMime, "image/jpeg"),
        data: params.imageBuffer.toString("base64"),
      });
    }

    const userPrompt = `Chat History Context:
${contextFormatted || "(No previous messages)"}

New message from ${params.senderName}: "${params.userText || "(Sent an image)"}"`;

    inputBlocks.push({ type: "text", text: userPrompt });

    const rawText = await runInteractionWithFallback(ai, {
      input: inputBlocks,
      systemInstruction,
      responseFormat: {
        type: "text",
        mime_type: "application/json",
        schema: {
          type: "object",
          properties: {
            replyText: { type: "string" },
            action: { type: "string" },
            targetQuery: { type: "string" },
          },
          required: ["replyText", "action"],
        },
      },
    });

    const parsed = JSON.parse(rawText || "{}");
    const validActions = ["send_mp3", "send_video", "send_sticker", "none"];
    const action = validActions.includes(parsed.action) ? parsed.action : "none";

    return {
      replyText: parsed.replyText || `පට්ට නේ ${params.senderName}! 😎❤️`,
      action,
      targetQuery: parsed.targetQuery || "",
      success: true,
    };
  } catch {
    return {
      replyText: `පට්ට නේ ${params.senderName}! මම ඔයාට උදව් කරන්න ලෑස්තියි ❤️`,
      action: "none",
      success: false,
    };
  }
}

async function convertWavToOggOpus(wavBuffer: Buffer): Promise<{ buffer: Buffer; mimeType: string }> {
  const id = crypto.randomBytes(6).toString("hex");
  const tmpDir = os.tmpdir();
  const wavPath = path.join(tmpDir, `yashi_tts_${id}.wav`);
  const opusPath = path.join(tmpDir, `yashi_tts_${id}.opus`);
  try {
    await fs.promises.writeFile(wavPath, wavBuffer);
    await execFileAsync("ffmpeg", [
      "-y",
      "-i",
      wavPath,
      "-c:a",
      "libopus",
      "-b:a",
      "48k",
      "-vbr",
      "on",
      opusPath,
    ]);
    const opusBuffer = await fs.promises.readFile(opusPath);
    if (opusBuffer.length > 0) {
      return { buffer: opusBuffer, mimeType: "audio/ogg; codecs=opus" };
    }
  } catch (err: any) {
    console.warn("[GeminiService] ffmpeg WAV->Opus fallback to WAV:", err?.message || err);
  } finally {
    await fs.promises.unlink(wavPath).catch(() => {});
    await fs.promises.unlink(opusPath).catch(() => {});
  }
  return { buffer: wavBuffer, mimeType: "audio/wav" };
}

export async function generateSpeechWithGemini(params: {
  text: string;
  gender: "girl" | "boy";
  tone?: "natural" | "sweet" | "deep";
}): Promise<{
  audioBuffer?: Buffer;
  mimeType: string;
  voiceName: string;
  success: boolean;
  error?: string;
}> {
  const audioAi = getAudioClient();
  if (!audioAi) {
    return {
      mimeType: "audio/ogg; codecs=opus",
      voiceName: params.gender === "boy" ? "Puck" : "Kore",
      success: false,
      error: "⚠️ GEMINI_API_KEY සකසා නැත. AI Voice Note සක්‍රිය කිරීමට Settings > Secrets හි GEMINI_API_KEY එක් කරන්න.",
    };
  }

  const cleanText = (params.text || "").trim().slice(0, 1200);
  if (!cleanText) {
    return {
      mimeType: "audio/ogg; codecs=opus",
      voiceName: params.gender === "boy" ? "Puck" : "Kore",
      success: false,
      error: "⚠️ කරුණාකර හඬපටයක් (Voice Note) සෑදීමට අවශ්‍ය වචන හෝ වාක්‍යය ඇතුළත් කරන්න.",
    };
  }

  const isBoy = params.gender === "boy";
  const voiceName = isBoy
    ? params.tone === "deep"
      ? "Charon"
      : "Puck"
    : params.tone === "sweet"
    ? "Zephyr"
    : "Kore";

  const voiceStyle = isBoy
    ? params.tone === "deep"
      ? "Deep, calm, clear, warm male voice speaking naturally"
      : "Clear, friendly, energetic young male voice speaking naturally and expressively"
    : params.tone === "sweet"
    ? "Soft, bright, gentle, sweet young female voice speaking expressively"
    : "Warm, natural, clear, friendly young female voice speaking expressively";

  const hasSinhala = /[\u0D80-\u0DFF]/.test(cleanText);
  const hasTamil = /[\u0B80-\u0BFF]/.test(cleanText);
  const detectedLanguage = hasSinhala ? "si-LK" : hasTamil ? "ta-LK" : "en-US";

  const runTtsRequest = async (includeLanguage: boolean) => {
    const speechEntry: Record<string, string> = includeLanguage
      ? { language: detectedLanguage, voice: voiceName }
      : { voice: voiceName };

    return audioAi.interactions.create({
      model: TTS_MODEL,
      input: [
        {
          type: "text",
          text: cleanText,
          annotations: [
            {
              type: "speech_metadata",
              style: voiceStyle,
            },
          ],
        },
      ],
      response_format: { type: "audio" },
      generation_config: {
        speech_config: [speechEntry],
      },
      store: false,
    });
  };

  try {
    let interaction: any;
    try {
      interaction = await runTtsRequest(true);
    } catch (firstErr: any) {
      const msg = String(firstErr?.message || firstErr || "");
      if (msg.includes("400") || msg.includes("INVALID_ARGUMENT") || msg.includes("language")) {
        interaction = await runTtsRequest(false);
      } else {
        throw firstErr;
      }
    }

    const audioPart = interaction?.output_audio;
    if (!audioPart?.data) {
      throw new Error("No audio data returned from Gemini TTS.");
    }

    const wavBuffer = Buffer.from(audioPart.data, "base64");
    const converted = await convertWavToOggOpus(wavBuffer);

    return {
      audioBuffer: converted.buffer,
      mimeType: converted.mimeType,
      voiceName,
      success: true,
    };
  } catch (error: any) {
    console.warn("[GeminiService] TTS error:", error?.message || error);
    return {
      mimeType: "audio/ogg; codecs=opus",
      voiceName,
      success: false,
      error: "❌ AI Voice Note දෝෂයක්: " + formatGeminiError(error),
    };
  }
}
