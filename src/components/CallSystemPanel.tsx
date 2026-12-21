import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  PhoneCall,
  Video,
  Users,
  MessageSquare,
  Moon,
  ShieldAlert,
  Sparkles,
  Upload,
  Trash2,
  Plus,
  Search,
  Check,
  X,
  Save,
  RotateCcw,
  Mic,
  Globe,
  AlertCircle,
} from 'lucide-react';
import { withAuthHeaders } from '../utils/authHeaders';
import { soundFX } from '../utils/sound';

type CallAction = 'ring' | 'decline' | 'answer';
type GroupCallAction = 'ring' | 'decline';
type SpamWindowMinutes = 10 | 60 | 1440;
type CountryFilterMode = 'off' | 'allow_only' | 'block_list';
type UnsavedRule = 'default' | 'ring' | 'decline' | 'answer';
type TabId = 'basic' | 'message' | 'dnd' | 'numbers' | 'spam' | 'smart';

interface CallMediaAsset {
  filename: string;
  originalName: string;
  mimeType: string;
  size: number;
  url: string;
}

interface PerNumberCallRule {
  id: string;
  phone: string;
  label: string;
  voiceAction: CallAction;
  videoAction: CallAction;
  customMessage?: string;
}

interface CallSystemConfig {
  enabled: boolean;
  voiceAction: CallAction;
  videoAction: CallAction;
  groupAction: GroupCallAction;
  notifyOwner: boolean;
  loopCount: 1 | 2 | 3 | 5;
  voiceAnswerFile: CallMediaAsset | null;
  videoAnswerFile: CallMediaAsset | null;
  declineMessage: string;
  sendDeclineVoiceNote: boolean;
  declineVoiceFile: CallMediaAsset | null;
  dndEnabled: boolean;
  dndStart: string;
  dndEnd: string;
  dndAction: CallAction;
  timezone: string;
  numberRules: PerNumberCallRule[];
  spamEnabled: boolean;
  spamMaxCalls: number;
  spamWindowMinutes: SpamWindowMinutes;
  spamAction: 'decline' | 'block';
  spamMessage: string;
  unsavedRule: UnsavedRule;
  emergencyCallsEnabled: boolean;
  emergencyCallCount: 2 | 3;
  emergencyWindowMinutes: number;
  countryFilterMode: CountryFilterMode;
  countryCodes: string[];
  countryAction: CallAction;
}

interface CountryOption {
  code: string;
  name: string;
  sinhala: string;
  flag: string;
}

interface Props {
  effectiveUserId: string;
  addToast: (message: string, type?: 'success' | 'error' | 'info') => void;
}

const DEFAULT_CONFIG: CallSystemConfig = {
  enabled: true,
  voiceAction: 'decline',
  videoAction: 'decline',
  groupAction: 'decline',
  notifyOwner: true,
  loopCount: 1,
  voiceAnswerFile: null,
  videoAnswerFile: null,
  declineMessage:
    '📵 සමාවෙන්න! දැන් call ගන්න බැහැ.\nකරුණාකර WhatsApp message එකක් එවන්න හෝ .menu ලෙස type කරන්න.',
  sendDeclineVoiceNote: false,
  declineVoiceFile: null,
  dndEnabled: false,
  dndStart: '22:00',
  dndEnd: '06:00',
  dndAction: 'decline',
  timezone: 'Asia/Colombo',
  numberRules: [],
  spamEnabled: false,
  spamMaxCalls: 5,
  spamWindowMinutes: 10,
  spamAction: 'decline',
  spamMessage: '🚫 කරුණාකර එක දිගට call ගන්න එපා. අවශ්‍ය දේ message එකකින් එවන්න.',
  unsavedRule: 'default',
  emergencyCallsEnabled: false,
  emergencyCallCount: 2,
  emergencyWindowMinutes: 5,
  countryFilterMode: 'off',
  countryCodes: ['94'],
  countryAction: 'decline',
};

const TABS: { id: TabId; label: string; Icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'basic', label: 'මූලික', Icon: PhoneCall },
  { id: 'message', label: 'පණිවිඩය', Icon: MessageSquare },
  { id: 'dnd', label: 'බාධා නොකරන්න', Icon: Moon },
  { id: 'numbers', label: 'Numbers', Icon: Users },
  { id: 'spam', label: 'Spam', Icon: ShieldAlert },
  { id: 'smart', label: 'Smart', Icon: Sparkles },
];

const formatBytesShort = (bytes: number) => {
  if (!bytes) return '0 KB';
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

const SwitchToggle: React.FC<{ checked: boolean; onToggle: () => void; colorClass?: string; disabled?: boolean }> = ({
  checked,
  onToggle,
  colorClass = 'bg-cyan-500',
  disabled,
}) => (
  <motion.button
    whileTap={{ scale: 0.9 }}
    type="button"
    disabled={disabled}
    onClick={onToggle}
    className={`w-12 h-6.5 rounded-full transition-colors p-1 relative shrink-0 cursor-pointer disabled:opacity-60 ${
      checked ? colorClass : 'bg-slate-700'
    }`}
  >
    <motion.div
      animate={{ x: checked ? 22 : 0 }}
      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      className="w-4.5 h-4.5 rounded-full bg-white shadow-md"
    />
  </motion.button>
);

export const CallSystemPanel: React.FC<Props> = ({ effectiveUserId, addToast }) => {
  const [activeTab, setActiveTab] = useState<TabId>('basic');
  const [savedConfig, setSavedConfig] = useState<CallSystemConfig>(DEFAULT_CONFIG);
  const [draft, setDraft] = useState<CallSystemConfig>(DEFAULT_CONFIG);
  const [countries, setCountries] = useState<CountryOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingSlot, setUploadingSlot] = useState<'voiceAnswer' | 'videoAnswer' | 'declineVoice' | null>(null);

  // Per-number rule form state
  const [newRulePhone, setNewRulePhone] = useState('');
  const [newRuleLabel, setNewRuleLabel] = useState('');
  const [newRuleVoice, setNewRuleVoice] = useState<CallAction>('ring');
  const [newRuleVideo, setNewRuleVideo] = useState<CallAction>('ring');
  const [newRuleMsg, setNewRuleMsg] = useState('');

  // Country picker modal/drawer state
  const [showCountryPicker, setShowCountryPicker] = useState(false);
  const [countrySearch, setCountrySearch] = useState('');

  const voiceInputRef = useRef<HTMLInputElement | null>(null);
  const videoInputRef = useRef<HTMLInputElement | null>(null);
  const declineVoiceInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setLoading(true);
    fetch('/api/bot/calls/config', {
      headers: withAuthHeaders({ 'x-user-id': effectiveUserId }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data) {
          setSavedConfig(data.data);
          setDraft(data.data);
        }
        if (Array.isArray(data.countries)) {
          setCountries(data.countries);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [effectiveUserId]);

  const dirtyCount = useMemo(() => {
    const compareKeys: (keyof CallSystemConfig)[] = [
      'enabled',
      'voiceAction',
      'videoAction',
      'groupAction',
      'notifyOwner',
      'loopCount',
      'declineMessage',
      'sendDeclineVoiceNote',
      'dndEnabled',
      'dndStart',
      'dndEnd',
      'dndAction',
      'numberRules',
      'spamEnabled',
      'spamMaxCalls',
      'spamWindowMinutes',
      'spamAction',
      'spamMessage',
      'unsavedRule',
      'emergencyCallsEnabled',
      'emergencyCallCount',
      'countryFilterMode',
      'countryCodes',
      'countryAction',
    ];
    let count = 0;
    for (const k of compareKeys) {
      if (JSON.stringify(draft[k]) !== JSON.stringify(savedConfig[k])) count++;
    }
    return count;
  }, [draft, savedConfig]);

  const updateDraft = <K extends keyof CallSystemConfig>(key: K, value: CallSystemConfig[K]) => {
    soundFX.playClick();
    setDraft((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = async () => {
    soundFX.playClick();
    setSaving(true);
    try {
      const res = await fetch('/api/bot/calls/config', {
        method: 'POST',
        headers: withAuthHeaders({
          'Content-Type': 'application/json',
          'x-user-id': effectiveUserId,
        }),
        body: JSON.stringify({ ...draft, userId: effectiveUserId }),
      });
      const data = await res.json();
      if (data.success && data.data) {
        soundFX.playSuccess();
        setSavedConfig(data.data);
        setDraft(data.data);
        addToast('Auto Call settings saved!', 'success');
      } else {
        addToast(data.message || 'Failed to save call settings', 'error');
      }
    } catch {
      addToast('Failed to save call settings', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDiscard = () => {
    soundFX.playClick();
    setDraft(savedConfig);
  };

  const handleUploadMedia = (slot: 'voiceAnswer' | 'videoAnswer' | 'declineVoice', file?: File | null) => {
    if (!file) return;
    const maxBytes = slot === 'videoAnswer' ? 25 * 1024 * 1024 : slot === 'voiceAnswer' ? 15 * 1024 * 1024 : 8 * 1024 * 1024;
    if (file.size > maxBytes) {
      addToast(`File too large. Max ${Math.round(maxBytes / 1024 / 1024)} MB allowed.`, 'error');
      return;
    }
    const reader = new FileReader();
    setUploadingSlot(slot);
    reader.onload = async () => {
      try {
        const res = await fetch('/api/bot/calls/upload-media', {
          method: 'POST',
          headers: withAuthHeaders({
            'Content-Type': 'application/json',
            'x-user-id': effectiveUserId,
          }),
          body: JSON.stringify({
            slot,
            base64Data: String(reader.result || ''),
            originalName: file.name,
            userId: effectiveUserId,
          }),
        });
        const data = await res.json();
        if (data.success && data.data) {
          soundFX.playSuccess();
          setSavedConfig(data.data);
          setDraft((prev) => ({
            ...prev,
            voiceAnswerFile: data.data.voiceAnswerFile,
            videoAnswerFile: data.data.videoAnswerFile,
            declineVoiceFile: data.data.declineVoiceFile,
            ...(slot === 'declineVoice' ? { sendDeclineVoiceNote: true } : {}),
          }));
          addToast(`Uploaded ${file.name}`, 'success');
        } else {
          addToast(data.message || 'Upload failed', 'error');
        }
      } catch {
        addToast('Failed to upload media file', 'error');
      } finally {
        setUploadingSlot(null);
      }
    };
    reader.onerror = () => {
      setUploadingSlot(null);
      addToast('Could not read file', 'error');
    };
    reader.readAsDataURL(file);
  };

  const handleDeleteMedia = async (slot: 'voiceAnswer' | 'videoAnswer' | 'declineVoice') => {
    soundFX.playClick();
    try {
      const res = await fetch(`/api/bot/calls/media/${slot}`, {
        method: 'DELETE',
        headers: withAuthHeaders({ 'x-user-id': effectiveUserId }),
      });
      const data = await res.json();
      if (data.success && data.data) {
        setSavedConfig(data.data);
        setDraft((prev) => ({
          ...prev,
          voiceAnswerFile: data.data.voiceAnswerFile,
          videoAnswerFile: data.data.videoAnswerFile,
          declineVoiceFile: data.data.declineVoiceFile,
        }));
        addToast('Removed custom file (reset to Default)', 'info');
      }
    } catch {
      addToast('Failed to remove file', 'error');
    }
  };

  const handleAddNumberRule = () => {
    const cleanPhone = newRulePhone.replace(/\D/g, '');
    if (cleanPhone.length < 7) {
      addToast('Enter a valid WhatsApp number (e.g. 94771234567)', 'error');
      return;
    }
    soundFX.playClick();
    const rule: PerNumberCallRule = {
      id: `nr_${Date.now()}`,
      phone: cleanPhone,
      label: newRuleLabel.trim() || `+${cleanPhone}`,
      voiceAction: newRuleVoice,
      videoAction: newRuleVideo,
      customMessage: newRuleMsg.trim(),
    };
    setDraft((prev) => ({
      ...prev,
      numberRules: [rule, ...prev.numberRules.filter((r) => r.phone !== cleanPhone)],
    }));
    setNewRulePhone('');
    setNewRuleLabel('');
    setNewRuleMsg('');
    addToast(`Added rule for ${rule.label} — click Save to apply`, 'info');
  };

  const toggleCountryCode = (code: string) => {
    soundFX.playClick();
    setDraft((prev) => {
      const exists = prev.countryCodes.includes(code);
      if (exists) {
        return { ...prev, countryCodes: prev.countryCodes.filter((c) => c !== code) };
      }
      if (prev.countryCodes.length >= 30) {
        addToast('Maximum 30 countries allowed', 'error');
        return prev;
      }
      return { ...prev, countryCodes: [...prev.countryCodes, code] };
    });
  };

  const filteredCountries = useMemo(() => {
    const q = countrySearch.trim().toLowerCase();
    if (!q) return countries;
    return countries.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.sinhala.toLowerCase().includes(q) ||
        c.code.includes(q.replace('+', ''))
    );
  }, [countries, countrySearch]);

  const SegmentedAction: React.FC<{
    value: CallAction;
    onChange: (v: CallAction) => void;
    options?: CallAction[];
  }> = ({ value, onChange, options = ['ring', 'decline', 'answer'] }) => (
    <div className={`grid gap-1.5 p-1 bg-[#0e1520] rounded-xl border border-[#1c2939] ${options.length === 2 ? 'grid-cols-2' : 'grid-cols-3'}`}>
      {options.map((opt) => {
        const active = value === opt;
        const label = opt === 'ring' ? 'Ring' : opt === 'decline' ? 'Decline' : 'Answer';
        const activeStyle =
          opt === 'answer'
            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
            : opt === 'decline'
            ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
            : 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40';
        return (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            className={`py-2 rounded-lg text-xs font-semibold transition-all border cursor-pointer ${
              active ? activeStyle : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );

  return (
    <motion.div
      whileHover={{ scale: 1.005 }}
      transition={{ duration: 0.2 }}
      className="rounded-3xl bg-[#111822]/90 backdrop-blur-md border border-cyan-500/30 p-5 shadow-lg space-y-4 relative overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-6 h-6 rounded bg-cyan-500/15 flex items-center justify-center text-cyan-400">
              <PhoneCall className="w-3.5 h-3.5" />
            </div>
            <span className="text-xs font-mono tracking-wider text-cyan-300 uppercase">
              // FULL CUSTOMISE AUTO CALL SYSTEM
            </span>
          </div>
          <h3 className="text-base font-bold text-white">Calls Settings (Auto Call පාලනය)</h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Voice &amp; Video rules, custom reply media, DND schedule, VIP numbers, Spam limits &amp; Country filters.
          </p>
        </div>
        <SwitchToggle
          checked={draft.enabled}
          onToggle={() => updateDraft('enabled', !draft.enabled)}
          colorClass="bg-emerald-500"
        />
      </div>

      {/* Scrollable Tabs matching video */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar border-b border-[#1f2e40]">
        {TABS.map(({ id, label, Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => {
                soundFX.playClick();
                setActiveTab(id);
              }}
              className={`shrink-0 flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-t-xl border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? 'border-cyan-400 text-cyan-300 bg-cyan-500/10'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{label}</span>
              {id === 'numbers' && draft.numberRules.length > 0 && (
                <span className="px-1.5 py-0.2 rounded bg-cyan-500/20 text-[10px] font-mono text-cyan-300">
                  {draft.numberRules.length}
                </span>
              )}
              {id === 'smart' && draft.countryFilterMode !== 'off' && (
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              )}
            </button>
          );
        })}
      </div>

      {loading ? (
        <div className="py-10 text-center text-xs text-slate-400 font-mono">Loading call settings...</div>
      ) : (
        <div className="space-y-3">
          {/* ─── TAB 1: BASIC (මූලික) ─── */}
          {activeTab === 'basic' && (
            <div className="space-y-3">
              {/* Live VoIP capability notice */}
              <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 flex items-start gap-2.5 text-[11px] text-emerald-100/90 leading-relaxed">
                <AlertCircle className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
                <span>
                  Choosing <strong>Answer</strong> now <strong>auto-answers the WhatsApp Voice/Video call live</strong> and streams your uploaded Audio or Video clip right inside the call (looping up to your chosen count, max 3 min).
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#15202c] border border-[#223345] space-y-2.5">
                <div>
                  <div className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                    <PhoneCall className="w-3.5 h-3.5 text-emerald-400" /> Voice calls
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    Ring = normal ring • Decline = reject call • Answer = auto-answer &amp; play audio live in call.
                  </div>
                </div>
                <SegmentedAction value={draft.voiceAction} onChange={(v) => updateDraft('voiceAction', v)} />
                {draft.voiceAction === 'answer' && !draft.voiceAnswerFile && (
                  <div className="text-[11px] text-amber-300/90">
                    Tip: Upload a voice answer audio clip below so callers hear it when the bot answers.
                  </div>
                )}
              </div>

              <div className="p-3.5 rounded-2xl bg-[#15202c] border border-[#223345] space-y-2.5">
                <div>
                  <div className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                    <Video className="w-3.5 h-3.5 text-cyan-400" /> Video calls
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    Ring = normal ring • Decline = reject call • Answer = auto-answer &amp; stream video live in call.
                  </div>
                </div>
                <SegmentedAction value={draft.videoAction} onChange={(v) => updateDraft('videoAction', v)} />
                {draft.videoAction === 'answer' && !draft.videoAnswerFile && (
                  <div className="text-[11px] text-amber-300/90">
                    Tip: Upload a video answer clip below so callers see it inside the live video call.
                  </div>
                )}
              </div>

              <div className="p-3.5 rounded-2xl bg-[#15202c] border border-[#223345] space-y-2.5">
                <div>
                  <div className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-amber-400" /> Group &amp; other calls
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    Group calls can only be allowed to Ring or Declined.
                  </div>
                </div>
                <SegmentedAction
                  value={draft.groupAction}
                  onChange={(v) => updateDraft('groupAction', v === 'ring' ? 'ring' : 'decline')}
                  options={['ring', 'decline']}
                />
              </div>

              {/* Notify Owner */}
              <div className="p-3.5 rounded-2xl bg-[#15202c] border border-[#223345] flex items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold text-slate-200">හැම call එකක් ගැනම කියන්න (Owner Report)</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    Send a summary note to your Owner WhatsApp inbox after every call.
                  </div>
                </div>
                <SwitchToggle
                  checked={draft.notifyOwner}
                  onToggle={() => updateDraft('notifyOwner', !draft.notifyOwner)}
                  colorClass="bg-cyan-500"
                />
              </div>

              {/* Loop Count */}
              <div className="p-3.5 rounded-2xl bg-[#15202c] border border-[#223345] space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs font-semibold text-slate-200">File එක ආයෙ play කරන්න (Loop)</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">Live in-call repeat playback count (max 3 min).</div>
                  </div>
                  <span className="text-xs font-mono font-bold text-cyan-300">
                    {draft.loopCount === 1 ? 'Off' : `${draft.loopCount}×`}
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {([1, 2, 3, 5] as const).map((cnt) => (
                    <button
                      key={cnt}
                      type="button"
                      onClick={() => updateDraft('loopCount', cnt)}
                      className={`py-2 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                        draft.loopCount === cnt
                          ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                          : 'bg-[#0e1520] text-slate-400 border-[#1c2939] hover:text-white'
                      }`}
                    >
                      {cnt === 1 ? 'Off' : `${cnt} පාරක්`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Answer Media Uploads */}
              <div className="p-3.5 rounded-2xl bg-[#15202c] border border-[#223345] space-y-3">
                <div>
                  <div className="text-xs font-semibold text-slate-200">Answer කරනකොට play වෙන files</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    Upload your custom audio (up to 180s) and video (up to 30s) clips.
                  </div>
                </div>

                {/* Voice answer file */}
                <div className="p-3 rounded-xl bg-[#0e1520] border border-[#1d2c3f] space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                      <Mic className="w-3.5 h-3.5 text-emerald-400" /> Voice call answer audio
                    </div>
                    <span className="px-2 py-0.5 rounded bg-slate-800 text-[10px] font-mono text-slate-300">
                      {draft.voiceAnswerFile ? formatBytesShort(draft.voiceAnswerFile.size) : 'Default'}
                    </span>
                  </div>
                  {draft.voiceAnswerFile && (
                    <audio controls src={draft.voiceAnswerFile.url} className="w-full h-9" />
                  )}
                  <input
                    ref={voiceInputRef}
                    type="file"
                    accept="audio/*"
                    className="hidden"
                    onChange={(e) => {
                      handleUploadMedia('voiceAnswer', e.target.files?.[0]);
                      e.target.value = '';
                    }}
                  />
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={uploadingSlot === 'voiceAnswer'}
                      onClick={() => voiceInputRef.current?.click()}
                      className="flex-1 py-2 px-3 rounded-lg bg-[#152233] hover:bg-[#1a2b40] border border-[#263a52] text-xs font-semibold text-cyan-300 flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>{uploadingSlot === 'voiceAnswer' ? 'Uploading...' : 'Audio File එකක් තෝරන්න'}</span>
                    </button>
                    {draft.voiceAnswerFile && (
                      <button
                        type="button"
                        onClick={() => handleDeleteMedia('voiceAnswer')}
                        className="p-2 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-300 cursor-pointer"
                        title="Remove audio"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Video answer file */}
                <div className="p-3 rounded-xl bg-[#0e1520] border border-[#1d2c3f] space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                      <Video className="w-3.5 h-3.5 text-cyan-400" /> Video call answer video
                    </div>
                    <span className="px-2 py-0.5 rounded bg-slate-800 text-[10px] font-mono text-slate-300">
                      {draft.videoAnswerFile ? formatBytesShort(draft.videoAnswerFile.size) : 'Default'}
                    </span>
                  </div>
                  {draft.videoAnswerFile && (
                    <video controls src={draft.videoAnswerFile.url} className="w-full max-h-48 rounded-lg bg-black" />
                  )}
                  <input
                    ref={videoInputRef}
                    type="file"
                    accept="video/mp4,video/webm,video/quicktime"
                    className="hidden"
                    onChange={(e) => {
                      handleUploadMedia('videoAnswer', e.target.files?.[0]);
                      e.target.value = '';
                    }}
                  />
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={uploadingSlot === 'videoAnswer'}
                      onClick={() => videoInputRef.current?.click()}
                      className="flex-1 py-2 px-3 rounded-lg bg-[#152233] hover:bg-[#1a2b40] border border-[#263a52] text-xs font-semibold text-cyan-300 flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>{uploadingSlot === 'videoAnswer' ? 'Uploading...' : 'Video File එකක් තෝරන්න'}</span>
                    </button>
                    {draft.videoAnswerFile && (
                      <button
                        type="button"
                        onClick={() => handleDeleteMedia('videoAnswer')}
                        className="p-2 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-300 cursor-pointer"
                        title="Remove video"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ─── TAB 2: MESSAGE (පණිවිඩය) ─── */}
          {activeTab === 'message' && (
            <div className="space-y-3">
              <div className="p-3.5 rounded-2xl bg-[#15202c] border border-[#223345] space-y-2">
                <div className="flex items-center justify-between">
                  <div className="text-xs font-semibold text-slate-200">Message එක (Decline Auto-Reply)</div>
                  <span className="text-[10px] font-mono text-slate-400">{draft.declineMessage.length} / 500</span>
                </div>
                <p className="text-[11px] text-slate-400">
                  Sent automatically to callers after a call is declined. Leave blank to send no text.
                </p>
                <textarea
                  rows={4}
                  maxLength={500}
                  value={draft.declineMessage}
                  onChange={(e) => setDraft((prev) => ({ ...prev, declineMessage: e.target.value }))}
                  placeholder="සමාවෙන්න, දැන් call ගන්න බැහැ."
                  className="w-full bg-[#0e1520] border border-[#24364a] rounded-xl px-3.5 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 resize-none"
                />
              </div>

              <div className="p-3.5 rounded-2xl bg-[#15202c] border border-[#223345] space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-semibold text-slate-200">Voice note එකකුත් යවන්න</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      Also deliver a custom PTT voice note (up to 60s) when declining calls.
                    </div>
                  </div>
                  <SwitchToggle
                    checked={draft.sendDeclineVoiceNote}
                    onToggle={() => updateDraft('sendDeclineVoiceNote', !draft.sendDeclineVoiceNote)}
                    colorClass="bg-purple-500"
                  />
                </div>

                {draft.sendDeclineVoiceNote && (
                  <div className="p-3 rounded-xl bg-[#0e1520] border border-[#1d2c3f] space-y-2.5">
                    {draft.declineVoiceFile && (
                      <audio controls src={draft.declineVoiceFile.url} className="w-full h-9" />
                    )}
                    <input
                      ref={declineVoiceInputRef}
                      type="file"
                      accept="audio/*"
                      className="hidden"
                      onChange={(e) => {
                        handleUploadMedia('declineVoice', e.target.files?.[0]);
                        e.target.value = '';
                      }}
                    />
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={uploadingSlot === 'declineVoice'}
                        onClick={() => declineVoiceInputRef.current?.click()}
                        className="flex-1 py-2 px-3 rounded-lg bg-[#152233] hover:bg-[#1a2b40] border border-[#263a52] text-xs font-semibold text-purple-300 flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        <span>{uploadingSlot === 'declineVoice' ? 'Uploading...' : 'Decline Voice Note තෝරන්න'}</span>
                      </button>
                      {draft.declineVoiceFile && (
                        <button
                          type="button"
                          onClick={() => handleDeleteMedia('declineVoice')}
                          className="p-2 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-300 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ─── TAB 3: DND (බාධා නොකරන්න) ─── */}
          {activeTab === 'dnd' && (
            <div className="space-y-3">
              <div className="p-3.5 rounded-2xl bg-[#15202c] border border-[#223345] flex items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold text-slate-200">Do not disturb (බාධා නොකරන්න)</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    Apply a special call rule automatically during your sleep/work hours ({draft.timezone}).
                  </div>
                </div>
                <SwitchToggle
                  checked={draft.dndEnabled}
                  onToggle={() => updateDraft('dndEnabled', !draft.dndEnabled)}
                  colorClass="bg-indigo-500"
                />
              </div>

              {draft.dndEnabled && (
                <div className="p-3.5 rounded-2xl bg-[#15202c] border border-[#223345] space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] text-slate-400 mb-1">පටන් ගන්නේ (Start)</label>
                      <input
                        type="time"
                        value={draft.dndStart}
                        onChange={(e) => updateDraft('dndStart', e.target.value)}
                        className="w-full bg-[#0e1520] border border-[#24364a] rounded-xl px-3 py-2 text-xs text-white font-mono focus:outline-none focus:border-cyan-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-slate-400 mb-1">ඉවර වෙන්නේ (End)</label>
                      <input
                        type="time"
                        value={draft.dndEnd}
                        onChange={(e) => updateDraft('dndEnd', e.target.value)}
                        className="w-full bg-[#0e1520] border border-[#24364a] rounded-xl px-3 py-2 text-xs text-white font-mono focus:outline-none focus:border-cyan-500"
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <div className="text-[11px] text-slate-400">මේ වෙලාවෙදී හැම call එකකටම</div>
                    <SegmentedAction value={draft.dndAction} onChange={(v) => updateDraft('dndAction', v)} />
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ─── TAB 4: NUMBERS (PER-CONTACT RULES) ─── */}
          {activeTab === 'numbers' && (
            <div className="space-y-3">
              <div className="p-3.5 rounded-2xl bg-[#15202c] border border-[#223345] space-y-2.5">
                <div className="text-xs font-semibold text-slate-200">+ Number එකක් එකතු කරන්න</div>
                <p className="text-[11px] text-slate-400">
                  VIP rules override default, DND, spam &amp; country rules for family, friends, or customers.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={newRulePhone}
                    onChange={(e) => setNewRulePhone(e.target.value)}
                    placeholder="94771234567"
                    className="bg-[#0e1520] border border-[#24364a] rounded-xl px-3 py-2 text-xs text-cyan-300 font-mono placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                  />
                  <input
                    type="text"
                    value={newRuleLabel}
                    onChange={(e) => setNewRuleLabel(e.target.value)}
                    placeholder="Name (e.g. Amma / Best Friend)"
                    className="bg-[#0e1520] border border-[#24364a] rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <div className="text-[10px] text-slate-400 mb-1">Voice Action</div>
                    <SegmentedAction value={newRuleVoice} onChange={setNewRuleVoice} />
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400 mb-1">Video Action</div>
                    <SegmentedAction value={newRuleVideo} onChange={setNewRuleVideo} />
                  </div>
                </div>
                <input
                  type="text"
                  value={newRuleMsg}
                  onChange={(e) => setNewRuleMsg(e.target.value)}
                  placeholder="Optional custom reply message for this number"
                  className="w-full bg-[#0e1520] border border-[#24364a] rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                />
                <button
                  type="button"
                  onClick={handleAddNumberRule}
                  className="w-full py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-cyan-300 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Contact Rule
                </button>
              </div>

              <div className="space-y-2">
                {draft.numberRules.length === 0 ? (
                  <div className="p-4 rounded-2xl bg-[#0e1520] border border-[#1d2c3f] text-center text-xs text-slate-400">
                    No custom contact rules added yet.
                  </div>
                ) : (
                  draft.numberRules.map((rule) => (
                    <div
                      key={rule.id}
                      className="p-3 rounded-2xl bg-[#15202c] border border-[#223345] flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-white truncate">{rule.label}</div>
                        <div className="text-[11px] font-mono text-slate-400">
                          +{rule.phone} • V:{rule.voiceAction.toUpperCase()} / Vid:{rule.videoAction.toUpperCase()}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          updateDraft(
                            'numberRules',
                            draft.numberRules.filter((r) => r.id !== rule.id)
                          )
                        }
                        className="p-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* ─── TAB 5: SPAM ─── */}
          {activeTab === 'spam' && (
            <div className="space-y-3">
              <div className="p-3.5 rounded-2xl bg-[#15202c] border border-[#223345] flex items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold text-slate-200">Spam Call Rate Limit</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    Auto-decline or block callers exceeding your call limit in a time window.
                  </div>
                </div>
                <SwitchToggle
                  checked={draft.spamEnabled}
                  onToggle={() => updateDraft('spamEnabled', !draft.spamEnabled)}
                  colorClass="bg-amber-500"
                />
              </div>

              {draft.spamEnabled && (
                <div className="p-3.5 rounded-2xl bg-[#15202c] border border-[#223345] space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="text-xs font-semibold text-slate-200">එක්කෙනෙකුට max calls</div>
                      <div className="text-[11px] text-slate-400">Triggers action after this many calls.</div>
                    </div>
                    <input
                      type="number"
                      min={1}
                      max={50}
                      value={draft.spamMaxCalls}
                      onChange={(e) => updateDraft('spamMaxCalls', Math.max(1, Math.min(50, Number(e.target.value) || 5)))}
                      className="w-20 bg-[#0e1520] border border-[#24364a] rounded-xl px-3 py-1.5 text-center text-xs text-amber-300 font-mono font-bold focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <div className="text-[11px] text-slate-400">ගණන් කරන කාලය (Time Window)</div>
                    <div className="grid grid-cols-3 gap-1.5">
                      {([
                        { v: 10, l: 'විනාඩි 10' },
                        { v: 60, l: 'පැය 1' },
                        { v: 1440, l: 'දවස 1' },
                      ] as const).map(({ v, l }) => (
                        <button
                          key={v}
                          type="button"
                          onClick={() => updateDraft('spamWindowMinutes', v)}
                          className={`py-2 rounded-lg text-xs font-semibold border cursor-pointer ${
                            draft.spamWindowMinutes === v
                              ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                              : 'bg-[#0e1520] text-slate-400 border-[#1c2939] hover:text-white'
                          }`}
                        >
                          {l}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="text-[11px] text-slate-400">ඊට පස්සේ (Action)</div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {(['decline', 'block'] as const).map((a) => (
                        <button
                          key={a}
                          type="button"
                          onClick={() => updateDraft('spamAction', a)}
                          className={`py-2 rounded-lg text-xs font-semibold border cursor-pointer capitalize ${
                            draft.spamAction === a
                              ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                              : 'bg-[#0e1520] text-slate-400 border-[#1c2939] hover:text-white'
                          }`}
                        >
                          {a === 'block' ? 'Decline + Auto Block' : 'Decline Only'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <textarea
                    rows={2}
                    maxLength={500}
                    value={draft.spamMessage}
                    onChange={(e) => setDraft((prev) => ({ ...prev, spamMessage: e.target.value }))}
                    placeholder="Spam reply message..."
                    className="w-full bg-[#0e1520] border border-[#24364a] rounded-xl px-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500 resize-none"
                  />
                </div>
              )}
            </div>
          )}

          {/* ─── TAB 6: SMART ─── */}
          {activeTab === 'smart' && (
            <div className="space-y-3">
              {/* Unsaved numbers */}
              <div className="p-3.5 rounded-2xl bg-[#15202c] border border-[#223345] space-y-2">
                <div className="text-xs font-semibold text-slate-200">Save කරලා නැති numbers</div>
                <div className="text-[11px] text-slate-400">Special rule for callers not saved in your WhatsApp contacts.</div>
                <div className="grid grid-cols-4 gap-1.5">
                  {(['default', 'ring', 'decline', 'answer'] as const).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => updateDraft('unsavedRule', opt)}
                      className={`py-2 rounded-lg text-xs font-semibold border capitalize cursor-pointer ${
                        draft.unsavedRule === opt
                          ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                          : 'bg-[#0e1520] text-slate-400 border-[#1c2939] hover:text-white'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Emergency calls bypass */}
              <div className="p-3.5 rounded-2xl bg-[#15202c] border border-[#223345] space-y-2">
                <div className="text-xs font-semibold text-slate-200">හදිසි calls ring වෙන්න (DND Bypass)</div>
                <div className="text-[11px] text-slate-400">
                  If the same caller calls repeatedly within {draft.emergencyWindowMinutes} minutes, let it ring even during DND.
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {([
                    { on: false, count: 2 as const, label: 'Off' },
                    { on: true, count: 2 as const, label: '2 පාරක්' },
                    { on: true, count: 3 as const, label: '3 පාරක්' },
                  ]).map((opt) => {
                    const active = opt.on
                      ? draft.emergencyCallsEnabled && draft.emergencyCallCount === opt.count
                      : !draft.emergencyCallsEnabled;
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => {
                          soundFX.playClick();
                          setDraft((prev) => ({
                            ...prev,
                            emergencyCallsEnabled: opt.on,
                            emergencyCallCount: opt.count,
                          }));
                        }}
                        className={`py-2 rounded-lg text-xs font-semibold border cursor-pointer ${
                          active
                            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                            : 'bg-[#0e1520] text-slate-400 border-[#1c2939] hover:text-white'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Country filter */}
              <div className="p-3.5 rounded-2xl bg-[#15202c] border border-[#223345] space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-cyan-400" /> රට අනුව (Country Filter)
                  </div>
                  <span className="text-[10px] font-mono text-slate-400">{draft.countryCodes.length}/30</span>
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {([
                    { id: 'off', label: 'Off' },
                    { id: 'allow_only', label: 'මේ රටවල් විතරක්' },
                    { id: 'block_list', label: 'මේ රටවල් හැර / Block' },
                  ] as const).map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => updateDraft('countryFilterMode', m.id)}
                      className={`py-2 px-1.5 rounded-lg text-[11px] font-semibold border cursor-pointer leading-tight ${
                        draft.countryFilterMode === m.id
                          ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                          : 'bg-[#0e1520] text-slate-400 border-[#1c2939] hover:text-white'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>

                {draft.countryFilterMode !== 'off' && (
                  <>
                    <div className="flex flex-wrap gap-1.5">
                      {draft.countryCodes.map((code) => {
                        const info = countries.find((c) => c.code === code);
                        return (
                          <button
                            key={code}
                            type="button"
                            onClick={() => toggleCountryCode(code)}
                            className="px-2.5 py-1 rounded-lg bg-[#0e1520] border border-cyan-500/35 text-[11px] text-cyan-200 flex items-center gap-1 cursor-pointer hover:bg-rose-500/20"
                          >
                            <span>{info?.flag || '🌍'}</span>
                            <span>+{code}</span>
                            <X className="w-3 h-3 opacity-70" />
                          </button>
                        );
                      })}
                      <button
                        type="button"
                        onClick={() => setShowCountryPicker((v) => !v)}
                        className="px-2.5 py-1 rounded-lg bg-cyan-500/20 border border-cyan-500/40 text-[11px] font-bold text-cyan-300 cursor-pointer"
                      >
                        {showCountryPicker ? 'Close list' : '+ රටවල් තෝරන්න'}
                      </button>
                    </div>

                    <AnimatePresence>
                      {showCountryPicker && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="p-2.5 rounded-xl bg-[#0e1520] border border-[#1d2c3f] space-y-2 mt-1">
                            <div className="relative">
                              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                              <input
                                type="text"
                                value={countrySearch}
                                onChange={(e) => setCountrySearch(e.target.value)}
                                placeholder="රටවල් හොයන්න (Sri Lanka / 94)..."
                                className="w-full bg-[#15202c] border border-[#24364a] rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                              />
                            </div>
                            <div className="max-h-44 overflow-y-auto space-y-1 pr-1">
                              {filteredCountries.map((c) => {
                                const selected = draft.countryCodes.includes(c.code);
                                return (
                                  <button
                                    key={c.code}
                                    type="button"
                                    onClick={() => toggleCountryCode(c.code)}
                                    className={`w-full px-2.5 py-1.5 rounded-lg flex items-center justify-between text-xs cursor-pointer transition-colors ${
                                      selected ? 'bg-cyan-500/20 text-cyan-200' : 'hover:bg-[#15202c] text-slate-300'
                                    }`}
                                  >
                                    <span className="flex items-center gap-2 truncate">
                                      <span>{c.flag}</span>
                                      <span className="truncate">{c.sinhala} ({c.name})</span>
                                    </span>
                                    <span className="flex items-center gap-1.5 font-mono text-[11px] shrink-0">
                                      <span>+{c.code}</span>
                                      {selected && <Check className="w-3.5 h-3.5 text-cyan-400" />}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div className="space-y-1">
                      <div className="text-[11px] text-slate-400">මේ rule එකට අනුව ක්‍රියා කරන විදිහ</div>
                      <SegmentedAction value={draft.countryAction} onChange={(v) => updateDraft('countryAction', v)} />
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Floating Unsaved Changes Save Bar (mirrors the video workflow) */}
      <AnimatePresence>
        {dirtyCount > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="mt-2 p-3 rounded-2xl bg-[#0c1622] border border-cyan-500/40 shadow-[0_10px_25px_rgba(0,0,0,0.45)] flex items-center justify-between gap-2"
          >
            <div className="text-xs font-semibold text-cyan-200">
              වෙනස්කම් {dirtyCount}ක් (Unsaved)
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={saving}
                onClick={handleDiscard}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold flex items-center gap-1 cursor-pointer disabled:opacity-60"
              >
                <RotateCcw className="w-3 h-3" /> Discard
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={handleSave}
                className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 text-slate-950 text-xs font-black flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
              >
                <Save className="w-3.5 h-3.5" /> {saving ? 'Saving...' : 'Save කරන්න'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
