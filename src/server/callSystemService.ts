import fs from "fs";
import path from "path";

export type CallAction = "ring" | "decline" | "answer";
export type GroupCallAction = "ring" | "decline";
export type SpamWindowMinutes = 10 | 60 | 1440;
export type CountryFilterMode = "off" | "allow_only" | "block_list";
export type UnsavedRule = "default" | "ring" | "decline" | "answer";

export interface CallMediaAsset {
  filename: string;
  originalName: string;
  mimeType: string;
  size: number;
  url: string;
}

export interface PerNumberCallRule {
  id: string;
  phone: string;
  label: string;
  voiceAction: CallAction;
  videoAction: CallAction;
  customMessage?: string;
}

export interface CallSystemConfig {
  enabled: boolean;
  // Basic tab
  voiceAction: CallAction;
  videoAction: CallAction;
  groupAction: GroupCallAction;
  notifyOwner: boolean;
  loopCount: 1 | 2 | 3 | 5;
  voiceAnswerFile: CallMediaAsset | null;
  videoAnswerFile: CallMediaAsset | null;
  // Message tab
  declineMessage: string;
  sendDeclineVoiceNote: boolean;
  declineVoiceFile: CallMediaAsset | null;
  // Do Not Disturb tab
  dndEnabled: boolean;
  dndStart: string; // HH:MM 24h
  dndEnd: string;   // HH:MM 24h
  dndAction: CallAction;
  timezone: string;
  // Numbers tab
  numberRules: PerNumberCallRule[];
  // Spam tab
  spamEnabled: boolean;
  spamMaxCalls: number;
  spamWindowMinutes: SpamWindowMinutes;
  spamAction: "decline" | "block";
  spamMessage: string;
  // Smart tab
  unsavedRule: UnsavedRule;
  emergencyCallsEnabled: boolean;
  emergencyCallCount: 2 | 3;
  emergencyWindowMinutes: number;
  countryFilterMode: CountryFilterMode;
  countryCodes: string[];
  countryAction: CallAction;
}

export interface CountryOption {
  code: string;
  name: string;
  sinhala: string;
  flag: string;
}

export const COUNTRY_OPTIONS: CountryOption[] = [
  { code: "94", name: "Sri Lanka", sinhala: "ශ්‍රී ලංකාව", flag: "🇱🇰" },
  { code: "91", name: "India", sinhala: "ඉන්දියාව", flag: "🇮🇳" },
  { code: "971", name: "UAE (Dubai)", sinhala: "එක්සත් අරාබි එමීර්", flag: "🇦🇪" },
  { code: "44", name: "United Kingdom", sinhala: "එක්සත් රාජධානිය", flag: "🇬🇧" },
  { code: "1", name: "USA / Canada", sinhala: "ඇමරිකාව / කැනඩාව", flag: "🇺🇸" },
  { code: "966", name: "Saudi Arabia", sinhala: "සෞදි අරාබිය", flag: "🇸🇦" },
  { code: "974", name: "Qatar", sinhala: "කටාර්", flag: "🇶🇦" },
  { code: "965", name: "Kuwait", sinhala: "කුවේට්", flag: "🇰🇼" },
  { code: "973", name: "Bahrain", sinhala: "බහරේන්", flag: "🇧🇭" },
  { code: "968", name: "Oman", sinhala: "ඕමාන්", flag: "🇴🇲" },
  { code: "61", name: "Australia", sinhala: "ඕස්ට්‍රේලියාව", flag: "🇦🇺" },
  { code: "64", name: "New Zealand", sinhala: "නවසීලන්තය", flag: "🇳🇿" },
  { code: "65", name: "Singapore", sinhala: "සිංගප්පූරුව", flag: "🇸🇬" },
  { code: "60", name: "Malaysia", sinhala: "මැලේසියාව", flag: "🇲🇾" },
  { code: "39", name: "Italy", sinhala: "ඉතාලිය", flag: "🇮🇹" },
  { code: "33", name: "France", sinhala: "ප්‍රංශය", flag: "🇫🇷" },
  { code: "49", name: "Germany", sinhala: "ජර්මනිය", flag: "🇩🇪" },
  { code: "81", name: "Japan", sinhala: "ජපානය", flag: "🇯🇵" },
  { code: "82", name: "South Korea", sinhala: "දකුණු කොරියාව", flag: "🇰🇷" },
  { code: "960", name: "Maldives", sinhala: "මාලදිවයින", flag: "🇲🇻" },
  { code: "92", name: "Pakistan", sinhala: "පාකිස්ථානය", flag: "🇵🇰" },
  { code: "880", name: "Bangladesh", sinhala: "බංග්ලාදේශය", flag: "🇧🇩" },
  { code: "977", name: "Nepal", sinhala: "නේපාලය", flag: "🇳🇵" },
  { code: "66", name: "Thailand", sinhala: "තායිලන්තය", flag: "🇹🇭" },
  { code: "62", name: "Indonesia", sinhala: "ඉන්දුනීසියාව", flag: "🇮🇩" },
  { code: "63", name: "Philippines", sinhala: "පිලිපීනය", flag: "🇵🇭" },
  { code: "86", name: "China", sinhala: "චීනය", flag: "🇨🇳" },
  { code: "7", name: "Russia", sinhala: "රුසියාව", flag: "🇷🇺" },
  { code: "90", name: "Turkey", sinhala: "තුර්කිය", flag: "🇹🇷" },
  { code: "27", name: "South Africa", sinhala: "දකුණු අප්‍රිකාව", flag: "🇿🇦" },
  { code: "234", name: "Nigeria", sinhala: "නයිජීරියාව", flag: "🇳🇬" },
  { code: "20", name: "Egypt", sinhala: "ඊජිප්තුව", flag: "🇪🇬" },
  { code: "55", name: "Brazil", sinhala: "බ්‍රසීලය", flag: "🇧🇷" },
  { code: "34", name: "Spain", sinhala: "ස්පාඤ්ඤය", flag: "🇪🇸" },
  { code: "31", name: "Netherlands", sinhala: "නෙදර්ලන්තය", flag: "🇳🇱" },
  { code: "46", name: "Sweden", sinhala: "ස්වීඩනය", flag: "🇸🇪" },
  { code: "41", name: "Switzerland", sinhala: "ස්විට්සර්ලන්තය", flag: "🇨🇭" },
  { code: "353", name: "Ireland", sinhala: "අයර්ලන්තය", flag: "🇮🇪" },
  { code: "354", name: "Iceland", sinhala: "අයිස්ලන්තය", flag: "🇮🇸" },
  { code: "994", name: "Azerbaijan", sinhala: "අසර්බයිජානය", flag: "🇦🇿" },
];

export const DEFAULT_CALL_SYSTEM_CONFIG: CallSystemConfig = {
  enabled: true,
  voiceAction: "decline",
  videoAction: "decline",
  groupAction: "decline",
  notifyOwner: true,
  loopCount: 1,
  voiceAnswerFile: null,
  videoAnswerFile: null,
  declineMessage:
    "📵 සමාවෙන්න! දැන් call ගන්න බැහැ.\nකරුණාකර WhatsApp message එකක් එවන්න හෝ .menu ලෙස type කරන්න.",
  sendDeclineVoiceNote: false,
  declineVoiceFile: null,
  dndEnabled: false,
  dndStart: "22:00",
  dndEnd: "06:00",
  dndAction: "decline",
  timezone: "Asia/Colombo",
  numberRules: [],
  spamEnabled: false,
  spamMaxCalls: 5,
  spamWindowMinutes: 10,
  spamAction: "decline",
  spamMessage: "🚫 කරුණාකර එක දිගට call ගන්න එපා. අවශ්‍ය දේ message එකකින් එවන්න.",
  unsavedRule: "default",
  emergencyCallsEnabled: false,
  emergencyCallCount: 2,
  emergencyWindowMinutes: 5,
  countryFilterMode: "off",
  countryCodes: ["94"],
  countryAction: "decline",
};

function sanitizeTenantId(tenantId: string): string {
  const cleaned = String(tenantId || "primary").replace(/[^a-zA-Z0-9_-]/g, "_");
  return cleaned || "primary";
}

function getCallConfigPath(tenantId: string): string {
  return path.resolve(process.cwd(), "data", "sessions", sanitizeTenantId(tenantId), "call_system.json");
}

export function getCallAssetsDir(tenantId: string): string {
  return path.resolve(process.cwd(), "data", "sessions", sanitizeTenantId(tenantId), "call_assets");
}

export function resolveCallAssetLocalPath(tenantId: string, filename: string): string | null {
  const safeFile = path.basename(String(filename || ""));
  if (!/^[a-zA-Z0-9_.-]+\.(mp3|ogg|opus|m4a|wav|webm|mp4|mov)$/i.test(safeFile)) {
    return null;
  }
  const assetsDir = getCallAssetsDir(tenantId);
  const fullPath = path.resolve(assetsDir, safeFile);
  if (!fullPath.startsWith(assetsDir + path.sep)) return null;
  return fs.existsSync(fullPath) ? fullPath : null;
}

function normalizeTimeHHMM(val: any, fallback: string): string {
  const s = String(val || "").trim();
  const match = s.match(/^([01]?\d|2[0-3]):([0-5]\d)$/);
  if (!match) return fallback;
  return `${match[1].padStart(2, "0")}:${match[2]}`;
}

function normalizePhoneDigits(val: any): string {
  return String(val || "").split("@")[0].split(":")[0].replace(/\D/g, "");
}

function normalizeAction(val: any, fallback: CallAction): CallAction {
  const s = String(val || "").toLowerCase().trim();
  if (s === "ring" || s === "decline" || s === "answer") return s;
  return fallback;
}

export function sanitizeCallSystemConfig(raw: any, base: CallSystemConfig = DEFAULT_CALL_SYSTEM_CONFIG): CallSystemConfig {
  const input = raw && typeof raw === "object" ? raw : {};
  const loopRaw = Number(input.loopCount);
  const loopCount: 1 | 2 | 3 | 5 = loopRaw === 2 || loopRaw === 3 || loopRaw === 5 ? loopRaw : 1;
  const winRaw = Number(input.spamWindowMinutes);
  const spamWindowMinutes: SpamWindowMinutes = winRaw === 60 || winRaw === 1440 ? winRaw : 10;
  const emCountRaw = Number(input.emergencyCallCount);
  const emergencyCallCount: 2 | 3 = emCountRaw === 3 ? 3 : 2;
  const filterRaw = String(input.countryFilterMode || base.countryFilterMode);
  const countryFilterMode: CountryFilterMode =
    filterRaw === "allow_only" || filterRaw === "block_list" ? filterRaw : "off";
  const unsavedRaw = String(input.unsavedRule || base.unsavedRule);
  const unsavedRule: UnsavedRule =
    unsavedRaw === "ring" || unsavedRaw === "decline" || unsavedRaw === "answer" ? unsavedRaw : "default";

  const numberRules: PerNumberCallRule[] = Array.isArray(input.numberRules)
    ? input.numberRules
        .map((r: any, idx: number) => {
          const phone = normalizePhoneDigits(r?.phone);
          if (phone.length < 7 || phone.length > 16) return null;
          return {
            id: String(r?.id || `rule_${idx}_${phone.slice(-6)}`).replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 48),
            phone,
            label: String(r?.label || phone).trim().slice(0, 60),
            voiceAction: normalizeAction(r?.voiceAction, "ring"),
            videoAction: normalizeAction(r?.videoAction, "ring"),
            customMessage: typeof r?.customMessage === "string" ? r.customMessage.trim().slice(0, 500) : "",
          };
        })
        .filter((x: PerNumberCallRule | null): x is PerNumberCallRule => Boolean(x))
        .slice(0, 100)
    : base.numberRules;

  const countryCodes: string[] = Array.isArray(input.countryCodes)
    ? Array.from(
        new Set(
          input.countryCodes
            .map((c: any) => String(c || "").replace(/\D/g, ""))
            .filter((c: string) => c.length >= 1 && c.length <= 4)
        )
      ).slice(0, 30)
    : base.countryCodes;

  return {
    enabled: typeof input.enabled === "boolean" ? input.enabled : base.enabled,
    voiceAction: normalizeAction(input.voiceAction, base.voiceAction),
    videoAction: normalizeAction(input.videoAction, base.videoAction),
    groupAction: input.groupAction === "ring" ? "ring" : input.groupAction === "decline" ? "decline" : base.groupAction,
    notifyOwner: typeof input.notifyOwner === "boolean" ? input.notifyOwner : base.notifyOwner,
    loopCount: input.loopCount !== undefined ? loopCount : base.loopCount,
    voiceAnswerFile: base.voiceAnswerFile,
    videoAnswerFile: base.videoAnswerFile,
    declineMessage: typeof input.declineMessage === "string" ? input.declineMessage.slice(0, 500) : base.declineMessage,
    sendDeclineVoiceNote:
      typeof input.sendDeclineVoiceNote === "boolean" ? input.sendDeclineVoiceNote : base.sendDeclineVoiceNote,
    declineVoiceFile: base.declineVoiceFile,
    dndEnabled: typeof input.dndEnabled === "boolean" ? input.dndEnabled : base.dndEnabled,
    dndStart: input.dndStart !== undefined ? normalizeTimeHHMM(input.dndStart, base.dndStart) : base.dndStart,
    dndEnd: input.dndEnd !== undefined ? normalizeTimeHHMM(input.dndEnd, base.dndEnd) : base.dndEnd,
    dndAction: normalizeAction(input.dndAction, base.dndAction),
    timezone: typeof input.timezone === "string" && input.timezone.trim() ? input.timezone.trim().slice(0, 48) : base.timezone,
    numberRules,
    spamEnabled: typeof input.spamEnabled === "boolean" ? input.spamEnabled : base.spamEnabled,
    spamMaxCalls:
      input.spamMaxCalls !== undefined
        ? Math.max(1, Math.min(50, Math.round(Number(input.spamMaxCalls) || 5)))
        : base.spamMaxCalls,
    spamWindowMinutes: input.spamWindowMinutes !== undefined ? spamWindowMinutes : base.spamWindowMinutes,
    spamAction: input.spamAction === "block" ? "block" : input.spamAction === "decline" ? "decline" : base.spamAction,
    spamMessage: typeof input.spamMessage === "string" ? input.spamMessage.slice(0, 500) : base.spamMessage,
    unsavedRule,
    emergencyCallsEnabled:
      typeof input.emergencyCallsEnabled === "boolean" ? input.emergencyCallsEnabled : base.emergencyCallsEnabled,
    emergencyCallCount: input.emergencyCallCount !== undefined ? emergencyCallCount : base.emergencyCallCount,
    emergencyWindowMinutes:
      input.emergencyWindowMinutes !== undefined
        ? Math.max(1, Math.min(30, Math.round(Number(input.emergencyWindowMinutes) || 5)))
        : base.emergencyWindowMinutes,
    countryFilterMode,
    countryCodes,
    countryAction: normalizeAction(input.countryAction, base.countryAction),
  };
}

export function loadCallSystemConfig(tenantId: string): CallSystemConfig {
  try {
    const filePath = getCallConfigPath(tenantId);
    if (!fs.existsSync(filePath)) return { ...DEFAULT_CALL_SYSTEM_CONFIG, numberRules: [], countryCodes: ["94"] };
    const parsed = JSON.parse(fs.readFileSync(filePath, "utf-8"));
    const merged: CallSystemConfig = {
      ...DEFAULT_CALL_SYSTEM_CONFIG,
      voiceAnswerFile: parsed?.voiceAnswerFile || null,
      videoAnswerFile: parsed?.videoAnswerFile || null,
      declineVoiceFile: parsed?.declineVoiceFile || null,
    };
    return sanitizeCallSystemConfig(parsed, merged);
  } catch {
    return { ...DEFAULT_CALL_SYSTEM_CONFIG, numberRules: [], countryCodes: ["94"] };
  }
}

export function saveCallSystemConfig(tenantId: string, updates: Partial<CallSystemConfig>): CallSystemConfig {
  const current = loadCallSystemConfig(tenantId);
  const next = sanitizeCallSystemConfig(updates, current);
  const filePath = getCallConfigPath(tenantId);
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(next, null, 2), "utf-8");
  return next;
}

export type CallMediaSlot = "voiceAnswer" | "videoAnswer" | "declineVoice";

const SLOT_RULES: Record<CallMediaSlot, { maxBytes: number; allowedMimes: Record<string, string>; field: keyof CallSystemConfig }> = {
  voiceAnswer: {
    maxBytes: 15 * 1024 * 1024,
    allowedMimes: {
      "audio/mpeg": "mp3",
      "audio/mp3": "mp3",
      "audio/ogg": "ogg",
      "audio/opus": "opus",
      "audio/mp4": "m4a",
      "audio/x-m4a": "m4a",
      "audio/wav": "wav",
      "audio/webm": "webm",
    },
    field: "voiceAnswerFile",
  },
  videoAnswer: {
    maxBytes: 25 * 1024 * 1024,
    allowedMimes: {
      "video/mp4": "mp4",
      "video/webm": "webm",
      "video/quicktime": "mov",
    },
    field: "videoAnswerFile",
  },
  declineVoice: {
    maxBytes: 8 * 1024 * 1024,
    allowedMimes: {
      "audio/mpeg": "mp3",
      "audio/mp3": "mp3",
      "audio/ogg": "ogg",
      "audio/opus": "opus",
      "audio/mp4": "m4a",
      "audio/x-m4a": "m4a",
      "audio/wav": "wav",
      "audio/webm": "webm",
    },
    field: "declineVoiceFile",
  },
};

export function saveCallMediaFromBase64(
  tenantId: string,
  slot: CallMediaSlot,
  base64Data: string,
  originalName = "media"
): { asset: CallMediaAsset; config: CallSystemConfig } {
  const rule = SLOT_RULES[slot];
  if (!rule) throw new Error("Invalid media slot.");
  const match = String(base64Data || "").match(/^data:([^;]+);base64,(.+)$/s);
  if (!match) {
    throw new Error("Invalid media payload. Expected a base64 data URL.");
  }
  const cleanMime = match[1].toLowerCase().split(";")[0].trim();
  const ext = rule.allowedMimes[cleanMime];
  if (!ext) {
    throw new Error(`Unsupported file type (${cleanMime}) for ${slot}.`);
  }
  const buffer = Buffer.from(match[2], "base64");
  if (!buffer.length) throw new Error("Uploaded file is empty.");
  if (buffer.length > rule.maxBytes) {
    throw new Error(`File exceeds maximum allowed size (${Math.round(rule.maxBytes / 1024 / 1024)} MB).`);
  }

  const safeTenant = sanitizeTenantId(tenantId);
  const assetsDir = getCallAssetsDir(safeTenant);
  fs.mkdirSync(assetsDir, { recursive: true });

  // Delete previous file for this slot if it exists
  const currentConfig = loadCallSystemConfig(safeTenant);
  const prevAsset = currentConfig[rule.field] as CallMediaAsset | null;
  if (prevAsset?.filename) {
    const prevPath = resolveCallAssetLocalPath(safeTenant, prevAsset.filename);
    if (prevPath) {
      try { fs.unlinkSync(prevPath); } catch {}
    }
  }

  const filename = `${slot}_${Date.now()}.${ext}`;
  fs.writeFileSync(path.resolve(assetsDir, filename), buffer);

  const safeOrig = String(originalName || filename).replace(/[^a-zA-Z0-9._ -]/g, "").slice(0, 80) || filename;
  const asset: CallMediaAsset = {
    filename,
    originalName: safeOrig,
    mimeType: cleanMime,
    size: buffer.length,
    url: `/api/bot/calls/assets/${encodeURIComponent(safeTenant)}/${encodeURIComponent(filename)}`,
  };

  const nextConfig: CallSystemConfig = {
    ...currentConfig,
    [rule.field]: asset,
    ...(slot === "declineVoice" ? { sendDeclineVoiceNote: true } : {}),
  };
  const filePath = getCallConfigPath(safeTenant);
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(nextConfig, null, 2), "utf-8");

  return { asset, config: nextConfig };
}

export function deleteCallMediaSlot(tenantId: string, slot: CallMediaSlot): CallSystemConfig {
  const rule = SLOT_RULES[slot];
  if (!rule) throw new Error("Invalid media slot.");
  const safeTenant = sanitizeTenantId(tenantId);
  const currentConfig = loadCallSystemConfig(safeTenant);
  const prevAsset = currentConfig[rule.field] as CallMediaAsset | null;
  if (prevAsset?.filename) {
    const prevPath = resolveCallAssetLocalPath(safeTenant, prevAsset.filename);
    if (prevPath) {
      try { fs.unlinkSync(prevPath); } catch {}
    }
  }
  const nextConfig: CallSystemConfig = {
    ...currentConfig,
    [rule.field]: null,
  };
  const filePath = getCallConfigPath(safeTenant);
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(nextConfig, null, 2), "utf-8");
  return nextConfig;
}

export function isTimeInDndWindow(startHHMM: string, endHHMM: string, now: Date = new Date(), timezone = "Asia/Colombo"): boolean {
  let hour = now.getHours();
  let minute = now.getMinutes();
  try {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: timezone,
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).formatToParts(now);
    const hPart = parts.find((p) => p.type === "hour")?.value;
    const mPart = parts.find((p) => p.type === "minute")?.value;
    if (hPart && mPart) {
      hour = parseInt(hPart, 10) % 24;
      minute = parseInt(mPart, 10);
    }
  } catch {}
  const [sh, sm] = normalizeTimeHHMM(startHHMM, "22:00").split(":").map(Number);
  const [eh, em] = normalizeTimeHHMM(endHHMM, "06:00").split(":").map(Number);
  const currentMin = hour * 60 + minute;
  const startMin = sh * 60 + sm;
  const endMin = eh * 60 + em;
  if (startMin === endMin) return true; // full 24h DND
  if (startMin < endMin) {
    return currentMin >= startMin && currentMin < endMin;
  }
  // Overnight wrap (e.g., 22:00 -> 06:00)
  return currentMin >= startMin || currentMin < endMin;
}

export interface CallEvaluationContext {
  callerDigits: string;
  callType: "voice" | "video" | "group";
  isSavedContact: boolean;
  recentCallsInSpamWindow: number;
  recentCallsInEmergencyWindow: number;
  now?: Date;
}

export interface CallDecision {
  action: CallAction | "block";
  ruleLabel: string;
  customMessage: string;
  isSpam: boolean;
  isEmergency: boolean;
}

/**
 * Pure priority engine for the Full Customise Auto Call System.
 * Priority: Per-Number > Emergency Bypass (during DND) > Spam Limit > DND > Country Filter > Unsaved Rule > Default.
 */
export function resolveCallAction(config: CallSystemConfig, ctx: CallEvaluationContext): CallDecision {
  const digits = normalizePhoneDigits(ctx.callerDigits);

  // Group calls only support Ring or Decline
  if (ctx.callType === "group") {
    return {
      action: config.groupAction,
      ruleLabel: "Group Call Rule",
      customMessage: config.declineMessage,
      isSpam: false,
      isEmergency: false,
    };
  }

  // 1. Per-Number Custom Rules (match suffix so 077... / 9477... both match)
  const matchedNumber = config.numberRules.find((rule) => {
    const rDigits = normalizePhoneDigits(rule.phone);
    if (!rDigits || !digits) return false;
    return digits === rDigits || (rDigits.length >= 9 && digits.endsWith(rDigits.slice(-9)));
  });
  if (matchedNumber) {
    const act = ctx.callType === "video" ? matchedNumber.videoAction : matchedNumber.voiceAction;
    return {
      action: act,
      ruleLabel: `VIP Rule: ${matchedNumber.label}`,
      customMessage: matchedNumber.customMessage || config.declineMessage,
      isSpam: false,
      isEmergency: false,
    };
  }

  const inDnd =
    config.dndEnabled && isTimeInDndWindow(config.dndStart, config.dndEnd, ctx.now || new Date(), config.timezone);

  // 2. Emergency Repeat Call Bypass (ring through even during DND)
  if (
    inDnd &&
    config.emergencyCallsEnabled &&
    ctx.recentCallsInEmergencyWindow >= config.emergencyCallCount
  ) {
    return {
      action: "ring",
      ruleLabel: `Emergency Repeat (${ctx.recentCallsInEmergencyWindow}x)`,
      customMessage: "",
      isSpam: false,
      isEmergency: true,
    };
  }

  // 3. Spam Rate Limit
  if (config.spamEnabled && ctx.recentCallsInSpamWindow > config.spamMaxCalls) {
    return {
      action: config.spamAction,
      ruleLabel: `Spam Limit (${ctx.recentCallsInSpamWindow}/${config.spamMaxCalls})`,
      customMessage: config.spamMessage || config.declineMessage,
      isSpam: true,
      isEmergency: false,
    };
  }

  // 4. Do Not Disturb Schedule
  if (inDnd) {
    return {
      action: config.dndAction,
      ruleLabel: `DND (${config.dndStart}–${config.dndEnd})`,
      customMessage: config.declineMessage,
      isSpam: false,
      isEmergency: false,
    };
  }

  // 5. Country Code Filter
  if (config.countryFilterMode !== "off" && config.countryCodes.length > 0 && digits.length >= 7) {
    const matchesSelected = config.countryCodes.some((code) => digits.startsWith(code));
    if (config.countryFilterMode === "allow_only" && !matchesSelected) {
      return {
        action: config.countryAction,
        ruleLabel: "Country Filter (Not Allowed)",
        customMessage: config.declineMessage,
        isSpam: false,
        isEmergency: false,
      };
    }
    if (config.countryFilterMode === "block_list" && matchesSelected) {
      return {
        action: config.countryAction,
        ruleLabel: "Country Filter (Blocked)",
        customMessage: config.declineMessage,
        isSpam: false,
        isEmergency: false,
      };
    }
  }

  // 6. Unsaved Number Rule
  if (!ctx.isSavedContact && config.unsavedRule !== "default") {
    return {
      action: config.unsavedRule,
      ruleLabel: "Unsaved Number Rule",
      customMessage: config.declineMessage,
      isSpam: false,
      isEmergency: false,
    };
  }

  // 7. Default Action by Call Type
  const defaultAction = ctx.callType === "video" ? config.videoAction : config.voiceAction;
  return {
    action: defaultAction,
    ruleLabel: ctx.callType === "video" ? "Default Video Call" : "Default Voice Call",
    customMessage: config.declineMessage,
    isSpam: false,
    isEmergency: false,
  };
}
