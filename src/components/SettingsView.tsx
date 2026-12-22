import React, { useState, useEffect, useRef } from 'react';
import {
  User,
  Check,
  Moon,
  Sun,
  Monitor,
  ShieldCheck,
  Key,
  Lock,
  Trash2,
  Edit2,
  Mic,
  Eye,
  EyeOff,
  Save,
  Layers,
  MousePointerClick,
  FileText,
  Sliders,
  ShieldAlert,
  Ghost,
  PhoneOff,
  PhoneCall,
  Radio,
  Keyboard,
  Image as ImageIcon,
  RefreshCw,
  Bot,
  MessageSquare,
  Bell,
  Palette,
  Upload,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';
import { APP_CONFIG } from '../data/initialData';
import { ThemeMode } from '../types';
import { soundFX } from '../utils/sound';
import { withAuthHeaders } from '../utils/authHeaders';
import { CallSystemPanel } from './CallSystemPanel';
import { getPlanTheme } from '../utils/planTheme';

type BotCategory = 'branding' | 'interface' | 'calls' | 'privacy' | 'presence';

const OFFICIAL_LOGO_PRESETS = [
  { id: 'official', label: 'YASHI Official', url: APP_CONFIG.logoUrl },
  {
    id: 'alt-official',
    label: 'YASHI Cyber',
    url: 'https://i.ibb.co/cXC7c42J/file-000000007c3c8210ae1b96d28b22c655.png',
  },
  { id: 'showcase', label: 'Showcase Card', url: APP_CONFIG.showcaseImageUrl },
];

const ToggleSwitch: React.FC<{
  checked: boolean;
  disabled?: boolean;
  onChange: () => void;
  ariaLabel: string;
}> = ({ checked, disabled, onChange, ariaLabel }) => {
  const { user } = useApp();
  const pt = getPlanTheme(user.plan);
  return (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={ariaLabel}
    disabled={disabled}
    onClick={onChange}
    className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-150 cursor-pointer disabled:opacity-50 ${
      checked ? pt.accentBg : 'bg-white/15'
    }`}
  >
    <span
      className={`inline-block h-4.5 w-4.5 rounded-full bg-white shadow transition-transform duration-150 ${
        checked ? 'translate-x-5.5' : 'translate-x-1'
      }`}
    />
  </button>
  );
};

const SectionHeading: React.FC<{
  title: string;
  description: string;
  rightMeta?: React.ReactNode;
}> = ({ title, description, rightMeta }) => (
  <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-white/[0.08]">
    <div className="space-y-1">
      <h2 className="text-base sm:text-lg font-semibold text-white">{title}</h2>
      <p className="text-xs sm:text-sm text-neutral-400">{description}</p>
    </div>
    {rightMeta && <div className="shrink-0">{rightMeta}</div>}
  </div>
);

export const SettingsView: React.FC = () => {
  const {
    user,
    updateUser,
    theme,
    setTheme,
    setOpenDeleteAccountModal,
    changePlan,
    addToast,
    effectiveUserId,
    isAdmin,
    subscriptionSummary,
    navigateToSubscription,
    serverBotState,
    updateBotConfig,
    syncBotProfilePic,
    refreshBotStatus,
  } = useApp();
  const { lang } = useLanguage();
  const pt = getPlanTheme(user.plan);

  const isProUnlocked = isAdmin || user.plan === 'pro' || user.plan === 'business';
  const isBusinessUnlocked = isAdmin || user.plan === 'business';
  const daysRemaining = subscriptionSummary?.daysRemaining ?? 30;

  // Primary split: Bot Settings vs Account
  const [sectionTab, setSectionTab] = useState<'bot' | 'account'>(() => {
    try {
      const saved = sessionStorage.getItem('yashi_settings_initial_tab');
      if (saved === 'account' || saved === 'bot') {
        sessionStorage.removeItem('yashi_settings_initial_tab');
        return saved;
      }
    } catch {}
    return 'bot';
  });

  // Sub-category inside Bot Settings
  const [botCategory, setBotCategory] = useState<BotCategory>('branding');

  useEffect(() => {
    const syncTab = () => {
      try {
        const saved = sessionStorage.getItem('yashi_settings_initial_tab');
        if (saved === 'account' || saved === 'bot') {
          sessionStorage.removeItem('yashi_settings_initial_tab');
          setSectionTab(saved);
        }
      } catch {}
    };
    window.addEventListener('yashi-settings-tab', syncTab);
    return () => window.removeEventListener('yashi-settings-tab', syncTab);
  }, []);

  // Account username edit state
  const [isEditingUsername, setIsEditingUsername] = useState(false);
  const [newUsername, setNewUsername] = useState(user.username);

  // Bot Branding & Identity state
  const [botName, setBotName] = useState(serverBotState?.config?.botName || 'YASHI HALLS');
  const [botLogoUrl, setBotLogoUrl] = useState(serverBotState?.config?.botLogoUrl || APP_CONFIG.logoUrl);
  const [logoPreviewFailed, setLogoPreviewFailed] = useState(false);
  const [ownerNumber, setOwnerNumber] = useState(serverBotState?.config?.ownerNumber || APP_CONFIG.ownerNumberFull);
  const [prefix, setPrefix] = useState(serverBotState?.config?.prefix || '.');
  const [botMode, setBotMode] = useState<'public' | 'private'>(
    serverBotState?.config?.mode === 'private' ? 'private' : 'public'
  );
  const [welcomeMessage, setWelcomeMessage] = useState<boolean>(Boolean(serverBotState?.config?.welcomeMessage));
  const [customGreetingSinhala, setCustomGreetingSinhala] = useState(serverBotState?.config?.customGreetingSinhala || '');
  const [customGreetingEnglish, setCustomGreetingEnglish] = useState(serverBotState?.config?.customGreetingEnglish || '');
  const [channelAutoReact, setChannelAutoReact] = useState<boolean>(serverBotState?.config?.channelAutoReact ?? true);
  const [channelReactEmojis, setChannelReactEmojis] = useState(
    serverBotState?.config?.channelReactEmojis || '❤️,🔥,⚡,👍,🌟,🎉,🚀,😍,👏,💯'
  );
  const [smartAutoReply, setSmartAutoReply] = useState<boolean>(serverBotState?.config?.smartAutoReply ?? true);
  const [antiLink, setAntiLink] = useState<boolean>(Boolean(serverBotState?.config?.antiLink));
  const [isSavingIdentity, setIsSavingIdentity] = useState(false);
  const [isSyncingPic, setIsSyncingPic] = useState(false);
  const [isUploadingLogo, setIsUploadingLogo] = useState(false);
  const logoFileInputRef = useRef<HTMLInputElement | null>(null);

  // Voice & display state
  const [voiceAutoReplyEnabled, setVoiceAutoReplyEnabled] = useState(true);
  const [menuStyle, setMenuStyle] = useState<'ui' | 'button' | 'text'>('button');
  const [downloadTextEnabled, setDownloadTextEnabled] = useState(true);
  const [isSavingBotDisplay, setIsSavingBotDisplay] = useState(false);

  // Business token state
  const [businessBotToken, setBusinessBotToken] = useState('');
  const [showToken, setShowToken] = useState(false);
  const [isSavingToken, setIsSavingToken] = useState(false);
  const [tokenSaved, setTokenSaved] = useState(false);

  // Privacy, Recovery, Security & Presence state
  const [botFeatures, setBotFeatures] = useState({
    antiDeleteEnabled: true,
    antiDeleteTarget: 'owner' as 'owner' | 'chat',
    antiViewOnceEnabled: true,
    autoCaptureViewOnce: false,
    antiEditEnabled: true,
    autoReadStatus: true,
    autoStatusReact: false,
    antiBadWord: false,
    antiSpam: false,
    antiFake: false,
    antiFakeAllowedCodes: '94',
    callDetectorEnabled: false,
    autoBlockRepeatCallers: false,
    autoTyping: false,
    autoRecording: false,
    alwaysOnline: false,
    ghostMode: false,
    autoReadMessages: false,
  });
  const [fakeCodesInput, setFakeCodesInput] = useState('94');
  const [isSavingFeature, setIsSavingFeature] = useState(false);

  useEffect(() => {
    fetch('/api/voice-replies/customer', { headers: withAuthHeaders() })
      .then((res) => res.json())
      .then((data) => {
        if (data.success && typeof data.voiceAutoReplyEnabled === 'boolean') {
          setVoiceAutoReplyEnabled(data.voiceAutoReplyEnabled);
        }
      })
      .catch(() => {});

    fetch('/api/bot/config', {
      headers: withAuthHeaders({ 'x-user-id': effectiveUserId }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (!data.success || !data.data) return;
        const d = data.data;
        if (d.botName) setBotName(d.botName);
        if (d.botLogoUrl) setBotLogoUrl(d.botLogoUrl);
        if (d.ownerNumber) setOwnerNumber(d.ownerNumber);
        if (d.prefix) setPrefix(d.prefix);
        if (d.mode === 'private' || d.mode === 'public') setBotMode(d.mode);
        if (typeof d.welcomeMessage === 'boolean') setWelcomeMessage(d.welcomeMessage);
        if (typeof d.customGreetingSinhala === 'string') setCustomGreetingSinhala(d.customGreetingSinhala);
        if (typeof d.customGreetingEnglish === 'string') setCustomGreetingEnglish(d.customGreetingEnglish);
        if (typeof d.channelAutoReact === 'boolean') setChannelAutoReact(d.channelAutoReact);
        if (typeof d.channelReactEmojis === 'string') setChannelReactEmojis(d.channelReactEmojis);
        if (typeof d.smartAutoReply === 'boolean') setSmartAutoReply(d.smartAutoReply);
        if (typeof d.antiLink === 'boolean') setAntiLink(d.antiLink);
        if (d.businessBotToken) setBusinessBotToken(d.businessBotToken);
        if (d.menuStyle === 'ui' || d.menuStyle === 'button' || d.menuStyle === 'text') {
          setMenuStyle(d.menuStyle);
        }
        if (typeof d.downloadTextEnabled === 'boolean') {
          setDownloadTextEnabled(d.downloadTextEnabled);
        }
        setBotFeatures((prev) => ({
          antiDeleteEnabled: typeof d.antiDeleteEnabled === 'boolean' ? d.antiDeleteEnabled : prev.antiDeleteEnabled,
          antiDeleteTarget: d.antiDeleteTarget === 'chat' ? 'chat' : 'owner',
          antiViewOnceEnabled: typeof d.antiViewOnceEnabled === 'boolean' ? d.antiViewOnceEnabled : prev.antiViewOnceEnabled,
          autoCaptureViewOnce: typeof d.autoCaptureViewOnce === 'boolean' ? d.autoCaptureViewOnce : prev.autoCaptureViewOnce,
          antiEditEnabled: typeof d.antiEditEnabled === 'boolean' ? d.antiEditEnabled : prev.antiEditEnabled,
          autoReadStatus: typeof d.autoReadStatus === 'boolean' ? d.autoReadStatus : prev.autoReadStatus,
          autoStatusReact: typeof d.autoStatusReact === 'boolean' ? d.autoStatusReact : prev.autoStatusReact,
          antiBadWord: typeof d.antiBadWord === 'boolean' ? d.antiBadWord : prev.antiBadWord,
          antiSpam: typeof d.antiSpam === 'boolean' ? d.antiSpam : prev.antiSpam,
          antiFake: typeof d.antiFake === 'boolean' ? d.antiFake : prev.antiFake,
          antiFakeAllowedCodes:
            typeof d.antiFakeAllowedCodes === 'string' && d.antiFakeAllowedCodes.trim()
              ? d.antiFakeAllowedCodes
              : prev.antiFakeAllowedCodes,
          callDetectorEnabled: typeof d.callDetectorEnabled === 'boolean' ? d.callDetectorEnabled : prev.callDetectorEnabled,
          autoBlockRepeatCallers:
            typeof d.autoBlockRepeatCallers === 'boolean' ? d.autoBlockRepeatCallers : prev.autoBlockRepeatCallers,
          autoTyping: typeof d.autoTyping === 'boolean' ? d.autoTyping : prev.autoTyping,
          autoRecording: typeof d.autoRecording === 'boolean' ? d.autoRecording : prev.autoRecording,
          alwaysOnline: typeof d.alwaysOnline === 'boolean' ? d.alwaysOnline : prev.alwaysOnline,
          ghostMode: typeof d.ghostMode === 'boolean' ? d.ghostMode : prev.ghostMode,
          autoReadMessages: typeof d.autoReadMessages === 'boolean' ? d.autoReadMessages : prev.autoReadMessages,
        }));
        if (typeof d.antiFakeAllowedCodes === 'string' && d.antiFakeAllowedCodes.trim()) {
          setFakeCodesInput(d.antiFakeAllowedCodes);
        }
      })
      .catch(() => {});
  }, [effectiveUserId]);

  useEffect(() => {
    setLogoPreviewFailed(false);
  }, [botLogoUrl]);

  const handleSaveIdentity = async (e: React.FormEvent) => {
    e.preventDefault();
    soundFX.playClick();
    setIsSavingIdentity(true);
    try {
      const cleanBotName = botName.trim() || 'YASHI HALLS';
      await updateBotConfig({
        botName: cleanBotName,
        ownerName: cleanBotName,
        botLogoUrl: botLogoUrl.trim() || APP_CONFIG.logoUrl,
        ownerNumber: ownerNumber.trim(),
        prefix: prefix.trim() || '.',
        mode: botMode,
        welcomeMessage,
        customGreetingSinhala: customGreetingSinhala.trim(),
        customGreetingEnglish: customGreetingEnglish.trim(),
        channelAutoReact,
        channelReactEmojis: channelReactEmojis.trim(),
      });
      soundFX.playSuccess();
      addToast('Bot profile & settings saved live!', 'success');
      await refreshBotStatus();
    } catch {
      addToast('Failed to save bot profile', 'error');
    } finally {
      setIsSavingIdentity(false);
    }
  };

  const handleSyncLogoToWhatsApp = async () => {
    soundFX.playClick();
    setIsSyncingPic(true);
    try {
      await syncBotProfilePic(botLogoUrl.trim() || APP_CONFIG.logoUrl);
      soundFX.playSuccess();
      addToast('WhatsApp profile picture synced!', 'success');
    } catch {
      addToast('Failed to sync WhatsApp profile picture', 'error');
    } finally {
      setIsSyncingPic(false);
    }
  };

  const handleLogoFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!/^image\/(png|jpeg|jpg|webp|gif)$/i.test(file.type)) {
      addToast(lang === 'si' ? 'PNG, JPG, WEBP හෝ GIF පින්තූරයක් පමණක් තෝරන්න.' : 'Please choose a PNG, JPG, WEBP, or GIF image.', 'error');
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      addToast(lang === 'si' ? 'ලොගෝ පින්තූරය 4 MB ට අඩු විය යුතුය.' : 'Logo image must be smaller than 4 MB.', 'error');
      return;
    }
    setIsUploadingLogo(true);
    try {
      const base64Data = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => reject(new Error('Failed to read image file'));
        reader.readAsDataURL(file);
      });
      const headers = await withAuthHeaders({ 'Content-Type': 'application/json' });
      const res = await fetch('/api/bot/upload-logo', {
        method: 'POST',
        headers,
        body: JSON.stringify({ base64Data, originalName: file.name }),
      });
      const json = await res.json();
      if (!res.ok || !json?.success || !json?.logoUrl) {
        throw new Error(json?.message || 'Logo upload failed');
      }
      setLogoPreviewFailed(false);
      setBotLogoUrl(json.logoUrl);
      soundFX.playSuccess();
      addToast(lang === 'si' ? 'බොට් ලොගෝව සාර්ථකව අප්ලෝඩ් වුණා!' : 'Bot logo uploaded successfully!', 'success');
      await refreshBotStatus();
    } catch (err: any) {
      addToast(err?.message || 'Failed to upload bot logo', 'error');
    } finally {
      setIsUploadingLogo(false);
    }
  };

  const handleUpdateBotFeatures = async (updates: Partial<typeof botFeatures> & { antiLink?: boolean; smartAutoReply?: boolean }, label: string) => {
    soundFX.playClick();
    const prev = { ...botFeatures };
    const prevAntiLink = antiLink;
    const prevSmartAi = smartAutoReply;

    if (typeof updates.antiLink === 'boolean') setAntiLink(updates.antiLink);
    if (typeof updates.smartAutoReply === 'boolean') setSmartAutoReply(updates.smartAutoReply);
    setBotFeatures((curr) => ({
      ...curr,
      ...Object.fromEntries(
        Object.entries(updates).filter(([k]) => k in curr)
      ),
    }));

    setIsSavingFeature(true);
    try {
      const res = await fetch('/api/bot/config', {
        method: 'POST',
        headers: withAuthHeaders({
          'Content-Type': 'application/json',
          'x-user-id': effectiveUserId,
        }),
        body: JSON.stringify({ ...updates, userId: effectiveUserId }),
      });
      const data = await res.json();
      if (data.success) {
        soundFX.playSuccess();
        if (typeof data.data?.antiFakeAllowedCodes === 'string') {
          setFakeCodesInput(data.data.antiFakeAllowedCodes);
        }
        addToast(label, 'success');
      } else {
        setBotFeatures(prev);
        setAntiLink(prevAntiLink);
        setSmartAutoReply(prevSmartAi);
        addToast(data.message || 'Failed to update bot setting', 'error');
      }
    } catch {
      setBotFeatures(prev);
      setAntiLink(prevAntiLink);
      setSmartAutoReply(prevSmartAi);
      addToast('Failed to update bot setting', 'error');
    } finally {
      setIsSavingFeature(false);
    }
  };

  const handleToggleVoiceAutoReply = async () => {
    const nextState = !voiceAutoReplyEnabled;
    soundFX.playClick();
    setVoiceAutoReplyEnabled(nextState);
    try {
      await fetch('/api/voice-replies/customer/toggle', {
        method: 'POST',
        headers: withAuthHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({ enabled: nextState }),
      });
      addToast(
        nextState ? 'Voice auto-replies enabled' : 'Voice auto-replies disabled',
        nextState ? 'success' : 'info'
      );
    } catch {
      setVoiceAutoReplyEnabled(!nextState);
      addToast('Failed to update voice setting', 'error');
    }
  };

  const handleUpdateBotDisplayConfig = async (updates: { menuStyle?: 'ui' | 'button' | 'text'; downloadTextEnabled?: boolean }) => {
    soundFX.playClick();
    const prevStyle = menuStyle;
    const prevDlText = downloadTextEnabled;
    if (updates.menuStyle !== undefined) setMenuStyle(updates.menuStyle);
    if (updates.downloadTextEnabled !== undefined) setDownloadTextEnabled(updates.downloadTextEnabled);
    setIsSavingBotDisplay(true);
    try {
      const res = await fetch('/api/bot/config', {
        method: 'POST',
        headers: withAuthHeaders({
          'Content-Type': 'application/json',
          'x-user-id': effectiveUserId,
        }),
        body: JSON.stringify({ ...updates, userId: effectiveUserId }),
      });
      const data = await res.json();
      if (data.success) {
        soundFX.playSuccess();
        if (updates.menuStyle !== undefined) {
          addToast(`Menu style set to ${updates.menuStyle.toUpperCase()}`, 'success');
        } else if (updates.downloadTextEnabled !== undefined) {
          addToast(
            updates.downloadTextEnabled ? 'Download captions enabled' : 'Download captions disabled',
            'info'
          );
        }
      } else {
        setMenuStyle(prevStyle);
        setDownloadTextEnabled(prevDlText);
        addToast(data.message || 'Failed to save menu setting', 'error');
      }
    } catch {
      setMenuStyle(prevStyle);
      setDownloadTextEnabled(prevDlText);
      addToast('Failed to update menu setting', 'error');
    } finally {
      setIsSavingBotDisplay(false);
    }
  };

  const handleSaveBusinessToken = async (e: React.FormEvent) => {
    e.preventDefault();
    soundFX.playClick();
    setIsSavingToken(true);
    try {
      const res = await fetch('/api/bot/config', {
        method: 'POST',
        headers: withAuthHeaders({
          'Content-Type': 'application/json',
          'x-user-id': effectiveUserId,
        }),
        body: JSON.stringify({
          businessBotToken: businessBotToken.trim(),
          userId: effectiveUserId,
        }),
      });
      const data = await res.json();
      if (data.success) {
        soundFX.playSuccess();
        setTokenSaved(true);
        addToast('Business Bot token saved!', 'success');
        setTimeout(() => setTokenSaved(false), 2500);
      } else {
        addToast(data.message || 'Failed to save token', 'error');
      }
    } catch {
      addToast('Failed to save token', 'error');
    } finally {
      setIsSavingToken(false);
    }
  };

  const handleSaveUsername = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUsername.trim()) return;
    soundFX.playSuccess();
    updateUser({ username: newUsername.trim() });
    setIsEditingUsername(false);
  };

  const botCategories: { id: BotCategory; label: string; Icon: React.ElementType }[] = [
    {
      id: 'branding',
      label: lang === 'si' ? 'ලොගෝ සහ නම' : lang === 'ta' ? 'லோகோ & பெயர்' : 'Branding & Profile',
      Icon: ImageIcon,
    },
    {
      id: 'interface',
      label: lang === 'si' ? 'මෙනු සහ හඬ' : lang === 'ta' ? 'மெனு & குரல்' : 'Menus & Voice',
      Icon: Sliders,
    },
    {
      id: 'calls',
      label: lang === 'si' ? 'ඔටෝ කෝල්' : lang === 'ta' ? 'ஆட்டோ கால்' : 'Auto Calls',
      Icon: PhoneCall,
    },
    {
      id: 'privacy',
      label: lang === 'si' ? 'ආරක්ෂාව' : lang === 'ta' ? 'பாதுகாப்பு' : 'Privacy & Shield',
      Icon: ShieldAlert,
    },
    {
      id: 'presence',
      label: lang === 'si' ? 'Presence & Business' : lang === 'ta' ? 'Presence & Business' : 'Presence & Business',
      Icon: Ghost,
    },
  ];

  const privacyToggles = [
    { key: 'antiDeleteEnabled', title: 'Anti-Delete Recovery', desc: 'Recover deleted messages, photos, videos, voice notes & files (.antidelete)' },
    { key: 'antiViewOnceEnabled', title: 'Anti View-Once Unlock', desc: 'Reply to any View-Once media with .vv or .vo to unlock it' },
    { key: 'autoCaptureViewOnce', title: 'Auto-Capture View-Once', desc: 'Save incoming View-Once media automatically without replying' },
    { key: 'antiEditEnabled', title: 'Anti-Edit Detection', desc: 'Show original text whenever someone edits a message (.antiedit)' },
    { key: 'autoReadStatus', title: 'Auto Status View', desc: 'Automatically view incoming WhatsApp status updates' },
    { key: 'autoStatusReact', title: 'Auto Status React', desc: 'React to viewed WhatsApp statuses with emojis (.statusreact)' },
    { key: 'antiBadWord', title: 'Anti-Bad Word Filter', desc: 'Delete offensive Sinhala, Singlish, or English words in groups' },
    { key: 'antiSpam', title: 'Anti-Spam Flood Guard', desc: 'Prevent rapid message flooding in connected groups' },
    { key: 'autoBlockRepeatCallers', title: 'Auto-Block Repeat Callers', desc: 'Block callers automatically after repeated rejected attempts' },
  ] as const;

  const presenceToggles = [
    { key: 'ghostMode', title: 'Ghost Mode (Stealth)', desc: 'Hide online status, typing, recording, and blue ticks', Icon: Ghost },
    { key: 'alwaysOnline', title: 'Always Online', desc: 'Keep WhatsApp presence shown as online 24/7', Icon: Radio },
    { key: 'autoTyping', title: 'Auto Typing Indicator', desc: 'Show "typing..." while preparing replies', Icon: Keyboard },
    { key: 'autoRecording', title: 'Auto Recording Indicator', desc: 'Show "recording audio..." on incoming chats', Icon: Mic },
    { key: 'autoReadMessages', title: 'Auto Read (Blue Ticks)', desc: 'Mark incoming messages as read when Ghost Mode is off', Icon: Check },
  ] as const;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 pb-28 space-y-6">
      {/* Page Header & Primary Split Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-white/[0.08]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            {sectionTab === 'bot'
              ? lang === 'si'
                ? 'බොට් සැකසුම්'
                : lang === 'ta'
                ? 'போட் அமைப்புகள்'
                : 'Bot Settings'
              : lang === 'si'
              ? 'ගිණුමේ විස්තර'
              : lang === 'ta'
              ? 'கணக்கு விவரங்கள்'
              : 'Account'}
          </h1>
          <p className="text-sm text-neutral-400 mt-1">
            {sectionTab === 'bot'
              ? lang === 'si'
                ? 'බොට්ගේ ලොගෝව, නම, ඔටෝ කෝල් සහ ආරක්ෂක සැකසුම් කැටගරි වශයෙන් පාලනය කරන්න.'
                : lang === 'ta'
                ? 'போட் லோகோ, பெயர், ஆட்டோ கால் மற்றும் பாதுகாப்பு அமைப்புகளை வகைவாரியாக நிர்வகிக்கவும்.'
                : 'Customize your bot identity, menus, auto calls, privacy shield, and presence.'
              : lang === 'si'
              ? 'ඔබේ ප්‍රොෆයිල්, පැකේජය, භාෂාව සහ ගිණුමේ ආරක්ෂාව කළමනාකරණය කරන්න.'
              : lang === 'ta'
              ? 'உங்கள் சுயவிவரம், திட்டம், மொழி மற்றும் கணக்கு பாதுகாப்பை நிர்வகிக்கவும்.'
              : 'Manage your profile, subscription, language, theme, and security.'}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Settings mode"
          className="inline-grid grid-cols-2 gap-1 p-1 rounded-xl bg-white/[0.04] border border-white/[0.08] shrink-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={sectionTab === 'bot'}
            onClick={() => {
              soundFX.playClick();
              setSectionTab('bot');
            }}
            className={`inline-flex items-center justify-center gap-2 py-2 px-4 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              sectionTab === 'bot'
                ? pt.accentSolidBtn
                : 'text-neutral-300 hover:text-white'
            }`}
          >
            <Bot className="w-4 h-4" />
            <span>{lang === 'si' ? 'බොට් සැකසුම්' : lang === 'ta' ? 'போட்' : 'Bot Settings'}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={sectionTab === 'account'}
            onClick={() => {
              soundFX.playClick();
              setSectionTab('account');
            }}
            className={`inline-flex items-center justify-center gap-2 py-2 px-4 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              sectionTab === 'account'
                ? pt.accentSolidBtn
                : 'text-neutral-300 hover:text-white'
            }`}
          >
            <User className="w-4 h-4" />
            <span>{lang === 'si' ? 'ගිණුම' : lang === 'ta' ? 'கணக்கு' : 'Account'}</span>
          </button>
        </div>
      </div>

      {/* ━━━━━━━━━━━━━━━━━━━ BOT SETTINGS WORKSPACE ━━━━━━━━━━━━━━━━━━━ */}
      {sectionTab === 'bot' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          {/* Category Navigation (Sidebar on desktop, scrollable row on mobile) */}
          <nav
            aria-label="Bot settings categories"
            className="md:col-span-3 flex md:flex-col gap-1.5 overflow-x-auto pb-1 md:pb-0 md:sticky md:top-20"
          >
            {botCategories.map(({ id, label, Icon }) => {
              const active = botCategory === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    soundFX.playClick();
                    setBotCategory(id);
                  }}
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 text-left cursor-pointer border ${
                    active
                      ? pt.accentOutlineBtn
                      : 'bg-transparent border-transparent text-neutral-400 hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{label}</span>
                </button>
              );
            })}
          </nav>

          {/* Active Category Panel */}
          <div className="md:col-span-9 min-w-0">
            <AnimatePresence mode="wait">
              {botCategory === 'branding' && (
                <motion.form
                  key="branding"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  onSubmit={handleSaveIdentity}
                  className={`rounded-2xl ${pt.surfaceCardBg} border ${pt.surfaceCardBorder} p-5 sm:p-7 space-y-6`}
                >
                  <SectionHeading
                    title={lang === 'si' ? 'බොට්ගේ ලොගෝව සහ නම' : lang === 'ta' ? 'போட் லோகோ & பெயர்' : 'Branding & Identity'}
                    description={
                      lang === 'si'
                        ? 'බොට්ගේ පෙනෙන නම, ලොගෝව, Prefix එක, Owner අංකය සහ Welcome පණිවිඩ වෙනස් කරන්න.'
                        : 'Update your bot logo, display name, command prefix, owner number, and greetings.'
                    }
                  />

                  {/* Logo Preview & URL */}
                  <div className="flex flex-col sm:flex-row gap-5 items-start sm:items-center">
                    <div className={`w-20 h-20 rounded-2xl overflow-hidden border border-white/15 ${pt.inputBg} shrink-0 flex items-center justify-center`}>
                      {!logoPreviewFailed && botLogoUrl ? (
                        <img
                          src={botLogoUrl}
                          alt="Bot Logo Preview"
                          referrerPolicy="no-referrer"
                          onError={() => setLogoPreviewFailed(true)}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Bot className={`w-8 h-8 ${pt.accentText} opacity-75`} />
                      )}
                    </div>

                    <div className="flex-1 w-full space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <input
                          ref={logoFileInputRef}
                          type="file"
                          accept="image/png,image/jpeg,image/webp,image/gif"
                          onChange={handleLogoFileSelect}
                          className="hidden"
                        />
                        <button
                          type="button"
                          disabled={isUploadingLogo}
                          onClick={() => logoFileInputRef.current?.click()}
                          className={`inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap cursor-pointer disabled:opacity-50 ${pt.accentSolidBtn}`}
                        >
                          {isUploadingLogo ? (
                            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <Upload className="w-3.5 h-3.5" />
                          )}
                          <span>
                            {isUploadingLogo
                              ? lang === 'si'
                                ? 'අප්ලෝඩ් වෙමින්...'
                                : 'Uploading...'
                              : lang === 'si'
                              ? 'ලොගෝව Upload කරන්න'
                              : lang === 'ta'
                              ? 'லோகோ பதிவேற்று'
                              : 'Upload Logo'}
                          </span>
                        </button>
                        <button
                          type="button"
                          disabled={isSyncingPic}
                          onClick={handleSyncLogoToWhatsApp}
                          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-medium text-white transition-colors whitespace-nowrap cursor-pointer disabled:opacity-50"
                        >
                          <RefreshCw className={`w-3.5 h-3.5 ${isSyncingPic ? 'animate-spin' : ''}`} />
                          <span>{isSyncingPic ? 'Syncing...' : 'Sync to WhatsApp DP'}</span>
                        </button>
                      </div>
                      <p className="text-[11px] text-neutral-400">
                        {lang === 'si'
                          ? 'PNG, JPG, WEBP හෝ GIF (උපරිම 4 MB) — නැත්නම් පහතින් Image Link එකක් දාන්න.'
                          : 'PNG, JPG, WEBP or GIF (max 4 MB), or paste an image link below.'}
                      </p>
                      <label className="block text-xs font-medium text-neutral-300 pt-1">
                        {lang === 'si' ? 'බොට් ලොගෝ URL එක (විකල්ප)' : 'Bot Logo Image URL (Optional)'}
                      </label>
                      <input
                        type="text"
                        value={botLogoUrl}
                        onChange={(e) => setBotLogoUrl(e.target.value)}
                        placeholder="https://example.com/logo.png"
                        className={`w-full ${pt.inputBg} border border-white/12 rounded-lg px-3.5 py-2 text-sm text-white placeholder-neutral-500 focus:outline-none ${pt.accentFocusBorder}`}
                      />
                      <div className="flex flex-wrap items-center gap-2 pt-0.5">
                        <span className="text-[11px] text-neutral-500">Quick presets:</span>
                        {OFFICIAL_LOGO_PRESETS.map((preset) => (
                          <button
                            key={preset.id}
                            type="button"
                            onClick={() => {
                              soundFX.playClick();
                              setBotLogoUrl(preset.url);
                            }}
                            className={`text-xs px-2.5 py-1 rounded-md border transition-colors cursor-pointer ${
                              botLogoUrl === preset.url
                                ? pt.accentOutlineBtn
                                : 'border-white/10 text-neutral-400 hover:text-white'
                            }`}
                          >
                            {preset.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Name, Owner Number, Prefix, Mode */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/[0.06]">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-medium text-neutral-300">
                        {lang === 'si' ? 'බොට්ගේ නම' : 'Bot Name'}
                      </label>
                      <input
                        type="text"
                        value={botName}
                        onChange={(e) => setBotName(e.target.value)}
                        placeholder="YASHI HALLS"
                        className={`w-full ${pt.inputBg} border border-white/12 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-neutral-500 focus:outline-none ${pt.accentFocusBorder}`}
                      />
                      <p className="text-[11px] text-neutral-400">
                        {lang === 'si'
                          ? 'බොට්ගේ නම වෙනස් කළ විට Bot Owner නමද ස්වයංක්‍රීයව එයටම සමමුහුර්ත වේ.'
                          : 'Changing Bot Name automatically updates Bot Owner Name to match.'}
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-medium text-neutral-300">
                        {lang === 'si' ? 'Owner දුරකථන අංකය' : 'Owner Number'}
                      </label>
                      <input
                        type="text"
                        value={ownerNumber}
                        onChange={(e) => setOwnerNumber(e.target.value)}
                        placeholder="94740712934"
                        className={`w-full ${pt.inputBg} border border-white/12 rounded-lg px-3.5 py-2.5 text-sm text-white font-mono tabular-nums placeholder-neutral-500 focus:outline-none ${pt.accentFocusBorder}`}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-medium text-neutral-300">
                        {lang === 'si' ? 'කමන්ඩ් Prefix එක' : 'Command Prefix'}
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          maxLength={3}
                          value={prefix}
                          onChange={(e) => setPrefix(e.target.value)}
                          className={`w-20 ${pt.inputBg} border border-white/12 rounded-lg px-3.5 py-2.5 text-sm text-center text-white font-mono focus:outline-none ${pt.accentFocusBorder}`}
                        />
                        <div className="flex items-center gap-1">
                          {['.', '!', '/', '#'].map((p) => (
                            <button
                              key={p}
                              type="button"
                              onClick={() => {
                                soundFX.playClick();
                                setPrefix(p);
                              }}
                              className={`w-9 h-9 rounded-lg font-mono text-sm border transition-colors cursor-pointer ${
                                prefix === p
                                  ? pt.accentOutlineBtn
                                  : `${pt.inputBg} border-white/10 text-neutral-400 hover:text-white`
                              }`}
                            >
                              {p}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-medium text-neutral-300">
                        {lang === 'si' ? 'බොට් මාදිලිය' : 'Access Mode'}
                      </label>
                      <div className={`grid grid-cols-2 gap-1 p-1 rounded-lg ${pt.inputBg} border border-white/12`}>
                        {(['public', 'private'] as const).map((m) => (
                          <button
                            key={m}
                            type="button"
                            onClick={() => {
                              soundFX.playClick();
                              setBotMode(m);
                            }}
                            className={`py-1.5 rounded-md text-xs font-semibold capitalize transition-colors cursor-pointer ${
                              botMode === m
                                ? pt.accentSolidBtn
                                : 'text-neutral-400 hover:text-white'
                            }`}
                          >
                            {m}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Welcome & Channel Auto-React */}
                  <div className="pt-4 border-t border-white/[0.06] space-y-4">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <div className="text-sm font-medium text-white">Welcome Message</div>
                        <div className="text-xs text-neutral-400 mt-0.5">
                          Greet new members automatically when they join groups.
                        </div>
                      </div>
                      <ToggleSwitch
                        checked={welcomeMessage}
                        ariaLabel="Toggle welcome message"
                        onChange={() => setWelcomeMessage((v) => !v)}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="block text-xs font-medium text-neutral-300">
                          Custom Greeting (Sinhala)
                        </label>
                        <textarea
                          rows={2}
                          value={customGreetingSinhala}
                          onChange={(e) => setCustomGreetingSinhala(e.target.value)}
                          placeholder="ආයුබෝවන්! සාදරයෙන් පිළිගනිමු."
                          className={`w-full ${pt.inputBg} border border-white/12 rounded-lg px-3.5 py-2 text-sm text-white placeholder-neutral-500 focus:outline-none ${pt.accentFocusBorder} resize-none`}
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="block text-xs font-medium text-neutral-300">
                          Custom Greeting (English)
                        </label>
                        <textarea
                          rows={2}
                          value={customGreetingEnglish}
                          onChange={(e) => setCustomGreetingEnglish(e.target.value)}
                          placeholder="Welcome! Type .menu to get started."
                          className={`w-full ${pt.inputBg} border border-white/12 rounded-lg px-3.5 py-2 text-sm text-white placeholder-neutral-500 focus:outline-none ${pt.accentFocusBorder} resize-none`}
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-4 pt-2">
                      <div>
                        <div className="text-sm font-medium text-white">Channel Auto-React</div>
                        <div className="text-xs text-neutral-400 mt-0.5">
                          React automatically to new posts in connected WhatsApp channels.
                        </div>
                      </div>
                      <ToggleSwitch
                        checked={channelAutoReact}
                        ariaLabel="Toggle channel auto react"
                        onChange={() => setChannelAutoReact((v) => !v)}
                      />
                    </div>

                    {channelAutoReact && (
                      <div className="space-y-1.5">
                        <label className="block text-xs font-medium text-neutral-300">
                          Reaction Emojis (comma separated)
                        </label>
                        <input
                          type="text"
                          value={channelReactEmojis}
                          onChange={(e) => setChannelReactEmojis(e.target.value)}
                          placeholder="❤️,🔥,⚡,👍,🌟"
                          className={`w-full ${pt.inputBg} border border-white/12 rounded-lg px-3.5 py-2 text-sm text-white placeholder-neutral-500 focus:outline-none ${pt.accentFocusBorder}`}
                        />
                      </div>
                    )}
                  </div>

                  {/* Save Button */}
                  <div className="pt-4 border-t border-white/[0.08] flex justify-end">
                    <button
                      type="submit"
                      disabled={isSavingIdentity}
                      className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg ${pt.accentSolidBtn} text-sm font-semibold transition-colors cursor-pointer disabled:opacity-50`}
                    >
                      <Save className="w-4 h-4" />
                      <span>{isSavingIdentity ? 'Saving...' : 'Save Bot Profile'}</span>
                    </button>
                  </div>
                </motion.form>
              )}

              {botCategory === 'interface' && (
                <motion.div
                  key="interface"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  className={`rounded-2xl ${pt.surfaceCardBg} border ${pt.surfaceCardBorder} p-5 sm:p-7 space-y-6`}
                >
                  <SectionHeading
                    title={lang === 'si' ? 'මෙනු, AI සහ හඬ පිළිතුරු' : 'Menus, AI & Voice Replies'}
                    description="Choose how your bot displays menus, sends download captions, and responds with AI or voice notes."
                  />

                  {/* Menu Style */}
                  <div className="space-y-3">
                    <div>
                      <div className="text-sm font-medium text-white">Default Menu Style</div>
                      <p className="text-xs text-neutral-400 mt-0.5">
                        Can also be changed per chat with <span className={`font-mono ${pt.accentText}`}>.btn on</span>,{' '}
                        <span className={`font-mono ${pt.accentText}`}>.ui on</span>, or{' '}
                        <span className={`font-mono ${pt.accentText}`}>.ui off</span>.
                      </p>
                    </div>
                    <div className={`grid grid-cols-3 gap-2 p-1 rounded-xl ${pt.inputBg} border border-white/10`}>
                      {([
                        { id: 'button', label: 'Buttons (Default)', Icon: MousePointerClick },
                        { id: 'ui', label: 'UI Cards', Icon: Layers },
                        { id: 'text', label: 'Clean Text', Icon: FileText },
                      ] as const).map(({ id, label, Icon }) => {
                        const active = menuStyle === id;
                        return (
                          <button
                            key={id}
                            type="button"
                            disabled={isSavingBotDisplay}
                            onClick={() => handleUpdateBotDisplayConfig({ menuStyle: id })}
                            className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer disabled:opacity-50 ${
                              active
                                ? `${pt.accentSolidBtn} font-semibold`
                                : 'text-neutral-300 hover:text-white'
                            }`}
                          >
                            <Icon className="w-4 h-4 shrink-0" />
                            <span>{label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Clean hairline-divided toggles */}
                  <div className="divide-y divide-white/[0.06] border-t border-white/[0.06]">
                    <div className="py-4 flex items-center justify-between gap-4">
                      <div>
                        <div className="text-sm font-medium text-white">Download Progress &amp; Captions</div>
                        <div className="text-xs text-neutral-400 mt-0.5">
                          Send clean text progress while downloading songs, videos, and files.
                        </div>
                      </div>
                      <ToggleSwitch
                        checked={downloadTextEnabled}
                        disabled={isSavingBotDisplay}
                        ariaLabel="Toggle download progress captions"
                        onChange={() =>
                          handleUpdateBotDisplayConfig({ downloadTextEnabled: !downloadTextEnabled })
                        }
                      />
                    </div>

                    <div className="py-4 flex items-center justify-between gap-4">
                      <div className="flex items-start gap-2.5">
                        <MessageSquare className={`w-4 h-4 ${pt.accentText} mt-0.5 shrink-0`} />
                        <div>
                          <div className="text-sm font-medium text-white">Smart AI Auto-Reply</div>
                          <div className="text-xs text-neutral-400 mt-0.5">
                            Reply naturally to incoming chats in Sinhala, English, or Tamil.
                          </div>
                        </div>
                      </div>
                      <ToggleSwitch
                        checked={smartAutoReply}
                        disabled={isSavingFeature}
                        ariaLabel="Toggle smart AI auto reply"
                        onChange={() =>
                          handleUpdateBotFeatures(
                            { smartAutoReply: !smartAutoReply },
                            `Smart AI auto-reply ${!smartAutoReply ? 'enabled' : 'disabled'}`
                          )
                        }
                      />
                    </div>

                    <div className="py-4 flex items-center justify-between gap-4">
                      <div className="flex items-start gap-2.5">
                        <Mic className={`w-4 h-4 ${pt.accentText} mt-0.5 shrink-0`} />
                        <div>
                          <div className="text-sm font-medium text-white">Voice Auto-Replies</div>
                          <div className="text-xs text-neutral-400 mt-0.5">
                            Send recorded voice notes when keywords match. Limit:{' '}
                            <span className="text-neutral-200 tabular-nums">
                              {user.plan === 'business'
                                ? 'Unlimited (25 MB/file)'
                                : user.plan === 'pro'
                                ? '15 slots (8 MB/file)'
                                : '3 slots (2 MB/file)'}
                            </span>
                          </div>
                        </div>
                      </div>
                      <ToggleSwitch
                        checked={voiceAutoReplyEnabled}
                        ariaLabel="Toggle voice auto replies"
                        onChange={handleToggleVoiceAutoReply}
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {botCategory === 'calls' && (
                <motion.div
                  key="calls"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                >
                  <CallSystemPanel effectiveUserId={effectiveUserId} addToast={addToast} />
                </motion.div>
              )}

              {botCategory === 'privacy' && (
                <motion.div
                  key="privacy"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  className={`rounded-2xl ${pt.surfaceCardBg} border ${pt.surfaceCardBorder} p-5 sm:p-7 space-y-6`}
                >
                  <SectionHeading
                    title={lang === 'si' ? 'ආරක්ෂාව සහ මැසේජ් රිකවරි' : 'Privacy & Security Shield'}
                    description="Recover deleted messages and view-once media, filter links or spam, and protect groups."
                  />

                  {/* Alert destination */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/[0.06]">
                    <div>
                      <div className="text-sm font-medium text-white">Recovery Alert Destination</div>
                      <div className="text-xs text-neutral-400 mt-0.5">
                        Owner Inbox sends to your own paired WhatsApp chat; Same Chat posts right back in the chat where it was deleted (.antidelete owner|chat).
                      </div>
                    </div>
                    <div className={`inline-grid grid-cols-2 gap-1 p-1 rounded-lg ${pt.inputBg} border border-white/10 shrink-0`}>
                      {([
                        { id: 'owner', label: 'My WhatsApp' },
                        { id: 'chat', label: 'Same Chat' },
                      ] as const).map(({ id, label }) => {
                        const active = botFeatures.antiDeleteTarget === id;
                        return (
                          <button
                            key={id}
                            type="button"
                            disabled={isSavingFeature}
                            onClick={() =>
                              handleUpdateBotFeatures(
                                { antiDeleteTarget: id },
                                `Recovery alerts set to ${label}`
                              )
                            }
                            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                              active
                                ? `${pt.accentSolidBtn} font-semibold`
                                : 'text-neutral-300 hover:text-white'
                            }`}
                          >
                            {label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Divider-separated toggle list */}
                  <div className="divide-y divide-white/[0.06]">
                    {privacyToggles.map((item) => {
                      const checked = Boolean(botFeatures[item.key]);
                      return (
                        <div key={item.key} className="py-3.5 flex items-center justify-between gap-4">
                          <div className="min-w-0">
                            <div className="text-sm font-medium text-white">{item.title}</div>
                            <div className="text-xs text-neutral-400 mt-0.5">{item.desc}</div>
                          </div>
                          <ToggleSwitch
                            checked={checked}
                            disabled={isSavingFeature}
                            ariaLabel={item.title}
                            onChange={() =>
                              handleUpdateBotFeatures(
                                { [item.key]: !checked },
                                `${item.title} ${!checked ? 'enabled' : 'disabled'}`
                              )
                            }
                          />
                        </div>
                      );
                    })}

                    {/* Anti-Link (Pro / Business) */}
                    <div className="py-3.5 flex items-center justify-between gap-4">
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-white flex items-center gap-2">
                          <span>Anti-Link Group Defense</span>
                          {!isProUnlocked && <Lock className="w-3.5 h-3.5 text-neutral-400" />}
                        </div>
                        <div className="text-xs text-neutral-400 mt-0.5">
                          Remove unauthorized links in groups automatically (Pro &amp; Business).
                        </div>
                      </div>
                      <ToggleSwitch
                        checked={antiLink}
                        disabled={isSavingFeature || !isProUnlocked}
                        ariaLabel="Anti-Link Group Defense"
                        onChange={() =>
                          handleUpdateBotFeatures(
                            { antiLink: !antiLink },
                            `Anti-Link ${!antiLink ? 'enabled' : 'disabled'}`
                          )
                        }
                      />
                    </div>

                    {/* Anti-Fake Numbers */}
                    <div className="py-4 space-y-3">
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-start gap-2.5">
                          <PhoneOff className="w-4 h-4 text-neutral-400 mt-0.5 shrink-0" />
                          <div>
                            <div className="text-sm font-medium text-white">Anti-Fake Numbers Guard</div>
                            <div className="text-xs text-neutral-400 mt-0.5">
                              Auto-remove joining group members outside allowed country codes.
                            </div>
                          </div>
                        </div>
                        <ToggleSwitch
                          checked={botFeatures.antiFake}
                          disabled={isSavingFeature}
                          ariaLabel="Anti-Fake Numbers Guard"
                          onChange={() =>
                            handleUpdateBotFeatures(
                              { antiFake: !botFeatures.antiFake },
                              `Anti-Fake Guard ${!botFeatures.antiFake ? 'enabled' : 'disabled'}`
                            )
                          }
                        />
                      </div>
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={fakeCodesInput}
                          onChange={(e) => setFakeCodesInput(e.target.value)}
                          placeholder="94,44,1"
                          className={`flex-1 ${pt.inputBg} border border-white/12 rounded-lg px-3.5 py-2 text-xs text-white font-mono placeholder-neutral-500 focus:outline-none ${pt.accentFocusBorder}`}
                        />
                        <button
                          type="button"
                          disabled={isSavingFeature}
                          onClick={() =>
                            handleUpdateBotFeatures(
                              { antiFakeAllowedCodes: fakeCodesInput.trim() || '94' },
                              `Allowed codes saved (${fakeCodesInput.trim() || '94'})`
                            )
                          }
                          className="px-4 py-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-medium text-white cursor-pointer disabled:opacity-50 whitespace-nowrap"
                        >
                          Save Codes
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {botCategory === 'presence' && (
                <motion.div
                  key="presence"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  className="space-y-5"
                >
                  {/* Presence Controls */}
                  <div className={`rounded-2xl ${pt.surfaceCardBg} border ${pt.surfaceCardBorder} p-5 sm:p-7 space-y-4`}>
                    <SectionHeading
                      title="Presence & Ghost Mode"
                      description="Control online status, typing/recording indicators, blue ticks, and stealth mode."
                    />
                    <div className="divide-y divide-white/[0.06]">
                      {presenceToggles.map(({ key, title, desc, Icon }) => {
                        const checked = Boolean(botFeatures[key]);
                        const extraUpdates =
                          key === 'autoTyping' && !checked
                            ? { autoRecording: false }
                            : key === 'autoRecording' && !checked
                            ? { autoTyping: false }
                            : key === 'ghostMode' && !checked
                            ? { alwaysOnline: false }
                            : key === 'alwaysOnline' && !checked
                            ? { ghostMode: false }
                            : {};
                        return (
                          <div key={key} className="py-3.5 flex items-center justify-between gap-4">
                            <div className="flex items-start gap-2.5 min-w-0">
                              <Icon className="w-4 h-4 text-neutral-400 mt-0.5 shrink-0" />
                              <div>
                                <div className="text-sm font-medium text-white">{title}</div>
                                <div className="text-xs text-neutral-400 mt-0.5">{desc}</div>
                              </div>
                            </div>
                            <ToggleSwitch
                              checked={checked}
                              disabled={isSavingFeature}
                              ariaLabel={title}
                              onChange={() =>
                                handleUpdateBotFeatures(
                                  { [key]: !checked, ...extraUpdates },
                                  `${title} ${!checked ? 'enabled' : 'disabled'}`
                                )
                              }
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Business Bot Token */}
                  <div className={`rounded-2xl ${pt.surfaceCardBg} border ${pt.surfaceCardBorder} p-5 sm:p-7 space-y-5`}>
                    <SectionHeading
                      title="Business Bot Credentials"
                      description="Configure your Business Bot API token for webhooks and external integrations."
                      rightMeta={
                        <span className="text-xs text-neutral-400">
                          {isBusinessUnlocked ? 'Unlocked' : 'Business plan required'}
                        </span>
                      }
                    />

                    {!isBusinessUnlocked ? (
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <p className="text-sm text-neutral-300">
                          Upgrade to the Business tier to unlock API tokens, auto-orders, and payment verification.
                        </p>
                        <button
                          type="button"
                          onClick={() => navigateToSubscription('business')}
                          className={`px-4 py-2 rounded-lg ${pt.accentSolidBtn} text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer`}
                        >
                          View Business Plan
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleSaveBusinessToken} className="space-y-4">
                        <div className="space-y-1.5">
                          <label className="block text-xs font-medium text-neutral-300">
                            Bot Token / Secret Key
                          </label>
                          <div className="relative">
                            <Key className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                            <input
                              type={showToken ? 'text' : 'password'}
                              value={businessBotToken}
                              onChange={(e) => setBusinessBotToken(e.target.value)}
                              placeholder="YASHI_BIZ_TOKEN_xxxxxxxxxxxxxxxx"
                              className={`w-full ${pt.inputBg} border border-white/12 rounded-lg pl-10 pr-10 py-2.5 text-sm text-white font-mono placeholder-neutral-500 focus:outline-none ${pt.accentFocusBorder}`}
                            />
                            <button
                              type="button"
                              onClick={() => setShowToken(!showToken)}
                              aria-label={showToken ? 'Hide token' : 'Show token'}
                              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white p-1 cursor-pointer"
                            >
                              {showToken ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                          </div>
                        </div>
                        <div className="flex justify-end">
                          <button
                            type="submit"
                            disabled={isSavingToken}
                            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg ${pt.accentSolidBtn} text-sm font-semibold transition-colors cursor-pointer disabled:opacity-50`}
                          >
                            {tokenSaved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
                            <span>{tokenSaved ? 'Saved' : isSavingToken ? 'Saving...' : 'Save Token'}</span>
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      )}

      {/* ━━━━━━━━━━━━━━━━━━━ ACCOUNT SETTINGS WORKSPACE ━━━━━━━━━━━━━━━━━━━ */}
      {sectionTab === 'account' && (
        <div className="max-w-2xl space-y-5">
          {/* Profile Summary */}
          <div className={`rounded-2xl ${pt.surfaceCardBg} border ${pt.surfaceCardBorder} p-5 sm:p-6 flex items-center justify-between gap-4`}>
            <div className="flex items-center gap-4 min-w-0">
              <div className={`w-14 h-14 rounded-full border ${pt.heroBadgeCls} font-bold text-xl flex items-center justify-center shrink-0`}>
                {user.avatarLetter}
              </div>
              <div className="min-w-0">
                <h2 className="text-lg font-semibold text-white truncate">{user.username}</h2>
                <p className="text-xs sm:text-sm text-neutral-400 truncate mt-0.5">
                  {user.email} · <span className={`capitalize ${pt.accentText}`}>{user.plan} plan</span>
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                setNewUsername(user.username);
                setIsEditingUsername(true);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-xs font-medium text-white transition-colors shrink-0 cursor-pointer"
            >
              <Edit2 className="w-3.5 h-3.5" />
              <span>Edit</span>
            </button>
          </div>

          {/* Account & Plan */}
          <div className={`rounded-2xl ${pt.surfaceCardBg} border ${pt.surfaceCardBorder} p-5 sm:p-6 space-y-4`}>
            <SectionHeading
              title="Account & Plan"
              description="Your sign-in details and active subscription tier."
            />
            <dl className="divide-y divide-white/[0.06] text-sm">
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-neutral-400">Username</dt>
                <dd className="text-white font-medium">{user.username}</dd>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-neutral-400">Email address</dt>
                <dd className="text-white font-mono text-xs sm:text-sm truncate">{user.email}</dd>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-neutral-400">Sign-in method</dt>
                <dd className="text-neutral-200">{user.signInMethod || 'Social / Email'}</dd>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-neutral-400">Active tier</dt>
                <dd className={`${pt.accentText} font-medium capitalize tabular-nums`}>
                  {user.plan}
                  {!isAdmin && user.plan !== 'mini' ? ` · ${daysRemaining}d left` : ''}
                </dd>
              </div>
            </dl>
            <div className="grid grid-cols-3 gap-2 pt-2">
              <button
                type="button"
                onClick={() => changePlan('mini')}
                className={`py-2 px-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer border ${
                  user.plan === 'mini'
                    ? pt.accentOutlineBtn
                    : `${pt.inputBg} border-white/10 text-neutral-400 hover:text-white`
                }`}
              >
                MINI (1)
              </button>
              <button
                type="button"
                onClick={() => (isProUnlocked ? changePlan('pro') : navigateToSubscription('pro'))}
                className={`py-2 px-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer border inline-flex items-center justify-center gap-1 ${
                  user.plan === 'pro'
                    ? `${pt.accentSolidBtn} border-transparent`
                    : `${pt.inputBg} border-white/10 text-neutral-400 hover:text-white`
                }`}
              >
                {!isProUnlocked && <Lock className="w-3 h-3" />}
                <span>PRO (5)</span>
              </button>
              <button
                type="button"
                onClick={() => (isBusinessUnlocked ? changePlan('business') : navigateToSubscription('business'))}
                className={`py-2 px-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer border inline-flex items-center justify-center gap-1 ${
                  user.plan === 'business'
                    ? 'bg-amber-400 text-[#181104] border-amber-400'
                    : `${pt.inputBg} border-white/10 text-neutral-400 hover:text-white`
                }`}
              >
                {!isBusinessUnlocked && <Lock className="w-3 h-3" />}
                <span>BIZ (25)</span>
              </button>
            </div>
          </div>

          {/* Appearance & Language */}
          <div className={`rounded-2xl ${pt.surfaceCardBg} border ${pt.surfaceCardBorder} p-5 sm:p-6 space-y-5`}>
            <SectionHeading
              title="Appearance & Language"
              description="Adjust interface theme and select your preferred language."
              rightMeta={<Palette className="w-4 h-4 text-neutral-400" />}
            />

            <div className="space-y-2.5">
              <div className="text-xs font-medium text-neutral-300">Theme</div>
              <div className={`grid grid-cols-3 gap-2 p-1 rounded-xl ${pt.inputBg} border border-white/10`}>
                {(['dark', 'light', 'system'] as ThemeMode[]).map((mode) => {
                  const active = theme === mode;
                  const Icon = mode === 'dark' ? Moon : mode === 'light' ? Sun : Monitor;
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => {
                        soundFX.playClick();
                        setTheme(mode);
                      }}
                      className={`flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-medium capitalize transition-colors cursor-pointer ${
                        active
                          ? `${pt.accentSolidBtn} font-semibold`
                          : 'text-neutral-400 hover:text-white'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{mode}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="text-sm font-medium text-white">
                  {lang === 'si' ? 'භාෂාව' : lang === 'ta' ? 'மொழி' : 'Language'}
                </div>
                <div className="text-xs text-neutral-400 mt-0.5">
                  Switch between English, සිංහල, and தமிழ் anytime.
                </div>
              </div>
              <LanguageSwitcher compact variant={user.plan === 'mini' ? 'light' : 'dark'} />
            </div>
          </div>

          {/* Notifications */}
          <div className={`rounded-2xl ${pt.surfaceCardBg} border ${pt.surfaceCardBorder} p-5 sm:p-6 space-y-4`}>
            <SectionHeading
              title="Notifications"
              description="Choose which account updates you want to receive."
              rightMeta={<Bell className="w-4 h-4 text-neutral-400" />}
            />
            <div className="divide-y divide-white/[0.06]">
              <div className="py-3 flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-medium text-white">Email notifications</div>
                  <div className="text-xs text-neutral-400 mt-0.5">
                    Updates about your deployments and billing.
                  </div>
                </div>
                <ToggleSwitch
                  checked={Boolean(user.emailNotifications)}
                  ariaLabel="Toggle email notifications"
                  onChange={() => {
                    soundFX.playClick();
                    updateUser({ emailNotifications: !user.emailNotifications });
                    addToast(
                      !user.emailNotifications ? 'Email notifications enabled' : 'Email notifications disabled',
                      'info'
                    );
                  }}
                />
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-medium text-white">Product updates</div>
                  <div className="text-xs text-neutral-400 mt-0.5">
                    Announcements about new commands and features.
                  </div>
                </div>
                <ToggleSwitch
                  checked={Boolean(user.productUpdates)}
                  ariaLabel="Toggle product updates"
                  onChange={() => {
                    soundFX.playClick();
                    updateUser({ productUpdates: !user.productUpdates });
                    addToast(
                      !user.productUpdates ? 'Product updates enabled' : 'Product updates disabled',
                      'info'
                    );
                  }}
                />
              </div>
            </div>
          </div>

          {/* Security & Danger Zone */}
          <div className={`rounded-2xl ${pt.surfaceCardBg} border ${pt.surfaceCardBorder} p-5 sm:p-6 space-y-4`}>
            <SectionHeading
              title="Security"
              description="Keep your account protected."
              rightMeta={<ShieldCheck className={`w-4 h-4 ${pt.accentText}`} />}
            />
            <p className="text-xs sm:text-sm text-neutral-400">
              Authentication is managed through Google Firebase Auth for secure sign-in across devices.
            </p>
            <div className="pt-4 border-t border-rose-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="text-sm font-medium text-rose-300">Delete account</div>
                <div className="text-xs text-neutral-400 mt-0.5">
                  Permanently remove your account, bots, coins, and history.
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  setOpenDeleteAccountModal(true);
                }}
                className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/35 text-rose-300 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete account</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Username Modal */}
      <AnimatePresence>
        {isEditingUsername && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="w-full max-w-sm rounded-2xl bg-[#101614] border border-white/12 p-6 shadow-2xl space-y-4"
            >
              <div>
                <h3 className="text-base font-semibold text-white">Update Username</h3>
                <p className="text-xs text-neutral-400 mt-0.5">
                  Choose how your name appears in YASHI HALLS.
                </p>
              </div>
              <form onSubmit={handleSaveUsername} className="space-y-4">
                <input
                  type="text"
                  value={newUsername}
                  onChange={(e) => setNewUsername(e.target.value)}
                  className={`w-full ${pt.inputBg} border border-white/12 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none ${pt.accentFocusBorder}`}
                  placeholder="Username"
                  autoFocus
                />
                <div className="flex gap-2 justify-end">
                  <button
                    type="button"
                    onClick={() => setIsEditingUsername(false)}
                    className="px-4 py-2 rounded-lg text-xs font-medium text-neutral-300 hover:text-white hover:bg-white/[0.06] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className={`px-5 py-2 rounded-lg ${pt.accentSolidBtn} font-semibold text-xs cursor-pointer`}
                  >
                    Save
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
