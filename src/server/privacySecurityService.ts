/**
 * Privacy, Recovery & Security Utilities for YASHI HALLS WhatsApp Bot (MINI & PRO)
 * Powers real Anti-ViewOnce, Anti-Delete, Anti-Edit, Status Saver, Anti-BadWord,
 * Anti-Spam, and Anti-Fake detection without blocking the Baileys socket loop.
 */

export interface UnwrappedMediaInfo {
  type: "image" | "video" | "audio" | "sticker" | "document" | "text" | "unknown";
  node: any;
  caption: string;
  text: string;
  mimetype: string;
  fileName?: string;
  ptt?: boolean;
  isViewOnce: boolean;
}

const BAD_WORDS_LIST = [
  // English
  "fuck", "fucking", "fucker", "motherfucker", "shit", "bitch", "asshole",
  "bastard", "dick", "pussy", "cunt", "whore", "slut", "nigger", "porn",
  // Singlish / Sinhala
  "pakaya", "paka", "pako", "hutta", "hutti", "huththo", "huththi", "huththa",
  "wesige", "wesi", "wesa", "ponnaya", "ponna", "keriya", "kariya", "kari",
  "balla", "balli", "hukanna", "hukapan", "paiya", "payya", "bijja",
  "පකයා", "හුත්තා", "හුත්තෝ", "වේසි", "පොන්නයා", "කැරියා", "හුකන්නා", "පයිය",
];

const BAD_WORD_REGEX = new RegExp(
  `(^|[\\s.,!?*_-])(${BAD_WORDS_LIST.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})($|[\\s.,!?*_-])`,
  "i"
);

export function containsBadWord(text: string): boolean {
  if (!text || text.length < 3) return false;
  return BAD_WORD_REGEX.test(text);
}

/**
 * Unwraps ephemeral, viewOnce, viewOnceV2, viewOnceV2Extension, and documentWithCaption wrappers.
 * Tracks whether any layer was a View-Once message.
 */
export function unwrapWaMessage(rawMsg: any): { inner: any; isViewOnce: boolean } {
  let inner = rawMsg;
  let isViewOnce = false;
  for (let depth = 0; depth < 6 && inner; depth++) {
    if (inner.viewOnceMessage?.message) {
      isViewOnce = true;
      inner = inner.viewOnceMessage.message;
    } else if (inner.viewOnceMessageV2?.message) {
      isViewOnce = true;
      inner = inner.viewOnceMessageV2.message;
    } else if (inner.viewOnceMessageV2Extension?.message) {
      isViewOnce = true;
      inner = inner.viewOnceMessageV2Extension.message;
    } else if (inner.ephemeralMessage?.message) {
      inner = inner.ephemeralMessage.message;
    } else if (inner.documentWithCaptionMessage?.message) {
      inner = inner.documentWithCaptionMessage.message;
    } else if (inner.editedMessage?.message) {
      inner = inner.editedMessage.message;
    } else {
      break;
    }
  }
  if (
    inner?.imageMessage?.viewOnce ||
    inner?.videoMessage?.viewOnce ||
    inner?.audioMessage?.viewOnce
  ) {
    isViewOnce = true;
  }
  return { inner, isViewOnce };
}

export function extractTextFromWaMessage(rawMsg: any): string {
  const { inner } = unwrapWaMessage(rawMsg);
  if (!inner) return "";
  return (
    inner.conversation ||
    inner.extendedTextMessage?.text ||
    inner.imageMessage?.caption ||
    inner.videoMessage?.caption ||
    inner.documentMessage?.caption ||
    ""
  ).trim();
}

export function inspectWaMedia(rawMsg: any): UnwrappedMediaInfo {
  const { inner, isViewOnce } = unwrapWaMessage(rawMsg);
  if (!inner) {
    return { type: "unknown", node: null, caption: "", text: "", mimetype: "", isViewOnce };
  }
  if (inner.imageMessage) {
    return {
      type: "image",
      node: inner.imageMessage,
      caption: inner.imageMessage.caption || "",
      text: inner.imageMessage.caption || "",
      mimetype: inner.imageMessage.mimetype || "image/jpeg",
      isViewOnce: isViewOnce || Boolean(inner.imageMessage.viewOnce),
    };
  }
  if (inner.videoMessage) {
    return {
      type: "video",
      node: inner.videoMessage,
      caption: inner.videoMessage.caption || "",
      text: inner.videoMessage.caption || "",
      mimetype: inner.videoMessage.mimetype || "video/mp4",
      isViewOnce: isViewOnce || Boolean(inner.videoMessage.viewOnce),
    };
  }
  if (inner.audioMessage) {
    return {
      type: "audio",
      node: inner.audioMessage,
      caption: "",
      text: "",
      mimetype: inner.audioMessage.mimetype || "audio/ogg; codecs=opus",
      ptt: Boolean(inner.audioMessage.ptt),
      isViewOnce: isViewOnce || Boolean(inner.audioMessage.viewOnce),
    };
  }
  if (inner.stickerMessage) {
    return {
      type: "sticker",
      node: inner.stickerMessage,
      caption: "",
      text: "",
      mimetype: inner.stickerMessage.mimetype || "image/webp",
      isViewOnce,
    };
  }
  if (inner.documentMessage) {
    return {
      type: "document",
      node: inner.documentMessage,
      caption: inner.documentMessage.caption || "",
      text: inner.documentMessage.caption || "",
      mimetype: inner.documentMessage.mimetype || "application/octet-stream",
      fileName: inner.documentMessage.fileName || "file",
      isViewOnce,
    };
  }
  const text = extractTextFromWaMessage(inner);
  if (text) {
    return { type: "text", node: inner, caption: "", text, mimetype: "text/plain", isViewOnce };
  }
  return { type: "unknown", node: inner, caption: "", text: "", mimetype: "", isViewOnce };
}

/**
 * Checks if a joining participant phone number violates allowed country code prefixes.
 */
export function isFakePhoneNumber(jid: string, allowedCodesCsv = "94"): boolean {
  const digits = String(jid || "").split("@")[0].split(":")[0].replace(/\D/g, "");
  if (!digits || digits.length < 7) return false;
  const codes = String(allowedCodesCsv || "94")
    .split(",")
    .map((c) => c.replace(/\D/g, ""))
    .filter(Boolean);
  if (codes.length === 0) return false;
  return !codes.some((code) => digits.startsWith(code));
}

/**
 * Tracks per-user message timestamps for sliding-window anti-spam flood detection.
 */
export function checkSpamBurst(
  tracker: Map<string, number[]>,
  key: string,
  maxMessages = 6,
  windowMs = 5000
): { isSpam: boolean; count: number } {
  const now = Date.now();
  const prev = tracker.get(key) || [];
  const fresh = prev.filter((ts) => now - ts < windowMs);
  fresh.push(now);
  tracker.set(key, fresh);
  if (tracker.size > 500) {
    const oldest = tracker.keys().next().value;
    if (oldest) tracker.delete(oldest);
  }
  return { isSpam: fresh.length >= maxMessages, count: fresh.length };
}
