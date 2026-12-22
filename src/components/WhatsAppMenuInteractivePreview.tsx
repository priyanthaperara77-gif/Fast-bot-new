import React, { useState } from 'react';
import {
  Brain,
  Download,
  Film,
  Sparkles,
  Eye,
  Users,
  Palette,
  Coins,
  Gamepad2,
  Code2,
  Settings,
  Zap,
  Crown,
  ChevronRight,
  Copy,
  Check,
  Phone,
  Send,
  MessageSquare,
  Image as ImageIcon,
  Layers,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { soundFX } from '../utils/sound';
import { useApp } from '../context/AppContext';

export const WhatsAppMenuInteractivePreview: React.FC = () => {
  const { serverBotState, addToast } = useApp();
  const [activeTab, setActiveTab] = useState<'whatsapp' | 'menu' | 'poster'>('whatsapp');
  const [selectedCategory, setSelectedCategory] = useState<number | null>(11);
  const [copiedMenu, setCopiedMenu] = useState(false);
  const [copiedPing, setCopiedPing] = useState(false);

  const botName = serverBotState?.config?.botName || 'YASHI HALLS';
  const ownerName = serverBotState?.config?.ownerName?.trim() || botName;
  const prefix = serverBotState?.config?.prefix || '.';
  const isOnline = serverBotState?.isOnline ?? false;
  const uptimeMinutes = Math.floor((serverBotState?.uptimeSeconds || 0) / 60);

  const formatLine = (cmd: string) =>
    cmd.replace(/(^|\s)\.(?=[a-z0-9])/gi, `$1${prefix}`);

  const categories = [
    {
      id: 1,
      title: '1. AI & VOICE ASSISTANT',
      buttonTitle: '🤖 AI & VOICE',
      subtitle: 'AI Chat • Girl/Boy Voice • Translate • Code',
      icon: Brain,
      commands: [
        '.ai / .gemini / .ask',
        '.saygirl / .voicegirl / .vg',
        '.sayboy / .voiceboy / .vb',
        '.tts / .say',
        '.transcribe / .vtext',
        '.voicetrans / .vtranslate',
        '.cv / .resume',
        '.math / .solve',
        '.food / .calorie',
        '.dubvideo',
        '.translate / .tr (PRO)',
        '.summarize (PRO)',
        '.write (PRO)',
        '.code (PRO)',
        '.imagine (PRO)',
        '.ocr (PRO)',
      ],
    },
    {
      id: 2,
      title: '2. DOWNLOADS & SOCIAL MEDIA',
      buttonTitle: '📥 DOWNLOADS',
      subtitle: 'Song • Video • TikTok • FB • IG • APK • Shazam',
      icon: Download,
      commands: [
        '.song / .ytmp3 / .mp3',
        '.video / .yt / .ytmp4 / .mp4',
        '.play (PRO)',
        '.audio (PRO)',
        '.ytsearch / .yts (PRO)',
        '.lyrics (PRO)',
        '.tiktok / .tt',
        '.fb / .facebook',
        '.ig / .instagram',
        '.twitter / .tw / .x',
        '.mediafire / .mf',
        '.apk / .app',
        '.img / .image',
        '.shazam',
      ],
    },
    {
      id: 3,
      title: '3. MOVIES & SUBTITLES',
      buttonTitle: '🎬 MOVIES & SUBS',
      subtitle: 'Film • FilmDub • Cineru • Cinesubz • SinhalaSub',
      icon: Film,
      commands: [
        '.film / .movie / .mv',
        '.filmdub / .dub',
        '.cineru',
        '.cinesubz',
        '.sinhalasub',
        '.sub / .subtitle / .srt',
      ],
    },
    {
      id: 4,
      title: '4. STICKERS & MEDIA EDITING',
      buttonTitle: '🎨 STICKERS & FX',
      subtitle: 'Sticker • SoundSticker • RemoveBG • HD • Slowed',
      icon: Sparkles,
      commands: [
        '.s / .sticker',
        '.ss / .soundsticker',
        '.aisticker',
        '.take / .wm',
        '.toimg',
        '.tovideo / .tomp4',
        '.emojimix',
        '.ttp / .attp',
        '.removebg / .nobg',
        '.hd / .enhance / .remini',
        '.fullpp',
        '.tomp3',
        '.slowed / .reverb',
        '.nightcore / .reverse',
        '.vocalremover / .karaoke',
        '.meme (PRO)',
      ],
    },
    {
      id: 5,
      title: '5. STATUS & PRIVACY TOOLS',
      buttonTitle: '👁️ STATUS & PRIVACY',
      subtitle: 'Save Status • ViewOnce • AntiDelete • AntiEdit',
      icon: Eye,
      commands: [
        '.save / .statussave',
        '.vv / .vo / .viewonce',
        '.antidelete on/off',
        '.antiedit on/off',
        '.statusview on/off',
        '.statusreact on/off',
        '.getdp (OWNER)',
        '.getstatus (OWNER)',
      ],
    },
    {
      id: 6,
      title: '6. GROUP MANAGEMENT & SECURITY',
      buttonTitle: '👥 GROUP TOOLS',
      subtitle: 'TagAll • Kick • Promote • Mute • AntiLink • Poll',
      icon: Users,
      commands: [
        '.groupinfo',
        '.admins',
        '.tagall / .everyone',
        '.hidetag (PRO)',
        '.kick / .add',
        '.promote / .demote',
        '.mute / .unmute (PRO)',
        '.link / .revoke',
        '.warn / .warns (PRO)',
        '.resetwarn (PRO)',
        '.antilink on/off (PRO)',
        '.antispam on/off',
        '.antibadword on/off',
        '.antifake on/off',
        '.poll',
      ],
    },
    {
      id: 7,
      title: '7. LOGO & GRAPHIC DESIGN',
      buttonTitle: '🖌️ LOGO DESIGN',
      subtitle: 'Naruto • Marvel • Blackpink • Neon • Gold • Glitch',
      icon: Palette,
      commands: [
        '.naruto / .dragonball',
        '.onepiece / .3dcomic',
        '.marvel / .deadpool',
        '.blackpink / .harrypotter',
        '.glitch / .rainbow',
        '.glass / .neonglass',
        '.gold / .silver / .diamond',
        '.water / .smoke / .ice',
        '.crystal / .modern',
        '.christmas / .halloween',
        '.graffiti / .sand',
        '.sky / .space',
      ],
    },
    {
      id: 8,
      title: '8. SRI LANKA DAILY & UTILITIES',
      buttonTitle: '🇱🇰 DAILY TOOLS',
      subtitle: 'News • Gold • Currency • Fuel • Train • Papers • QR',
      icon: Coins,
      commands: [
        '.news / .derana / .hiru',
        '.gold / .goldrate',
        '.currency / .crypto',
        '.fuel / .sltrain / .bus / .ceb',
        '.pastpapers / .alpapers / .olpapers',
        '.slholiday / .poya',
        '.weather',
        '.bill',
        '.remind / .schedule',
        '.toqr / .shorturl',
        '.ssweb / .tourl',
        '.tempmail / .passgen',
        '.ipinfo / .jid',
        '.calc / .bmi',
      ],
    },
    {
      id: 9,
      title: '9. GAMES & ENTERTAINMENT',
      buttonTitle: '🎮 GAMES',
      subtitle: 'Quiz • Guess • TicTacToe • Slot • Akinator • Lagna',
      icon: Gamepad2,
      commands: [
        '.quiz',
        '.guess',
        '.ttt / .tictactoe',
        '.slot',
        '.roll / .flip',
        '.truth / .dare / .tod',
        '.akinator',
        '.riddle / .joke',
        '.lovecalc / .lagna',
        '.leaderboard',
      ],
    },
    {
      id: 10,
      title: '10. TEXT & DEVELOPER TOOLS',
      buttonTitle: '🔤 TEXT & DEV',
      subtitle: 'Fancy • Upper/Lower • Binary • Base64 • Hex • JSON',
      icon: Code2,
      commands: [
        '.fancy',
        '.upper / .lower',
        '.titlecase / .camelcase',
        '.kebabcase / .snakecase',
        '.reversechars',
        '.countwords / .countletters',
        '.binary / .frombinary',
        '.base64 / .frombase64',
        '.hex / .morse / .rot13',
        '.jsonformat / .urlencode',
      ],
    },
    {
      id: 11,
      title: '11. BOT SETTINGS & OWNER PANEL',
      buttonTitle: '⚙️ OWNER & SETTINGS',
      subtitle: 'Alive • Info • Pair • Mode • AutoChat • Business',
      icon: Settings,
      commands: [
        '.menu / .help',
        '.ping / .alive / .runtime',
        '.info / .status / .owner',
        '.pair / .qr',
        '.public / .private (OWNER)',
        '.anticall (OWNER)',
        '.autochat on/off (OWNER)',
        '.voicereply on/off (OWNER)',
        '.channelreact on/off (OWNER)',
        '.botname / .botlogo (OWNER)',
        '.setdp / .setprefix (OWNER)',
        '.alwaysonline on/off (OWNER)',
        '.ghost on/off (OWNER)',
        '.autotyping on/off (OWNER)',
        '.autoreadmsg on/off (OWNER)',
        '.shop / .catalog / .invoice (BUSINESS)',
      ],
    },
  ];

  const handleCategoryClick = (cat: (typeof categories)[0]) => {
    soundFX.playClick();
    setSelectedCategory(selectedCategory === cat.id ? null : cat.id);
  };

  const handleCopy = (text: string, type: 'menu' | 'ping') => {
    soundFX.playClick();
    navigator.clipboard.writeText(text);
    if (type === 'menu') {
      setCopiedMenu(true);
      setTimeout(() => setCopiedMenu(false), 2000);
    } else {
      setCopiedPing(true);
      setTimeout(() => setCopiedPing(false), 2000);
    }
    addToast(`Copied "${text}" to clipboard!`, 'success');
  };

  const activeCategoryData = categories.find((c) => c.id === selectedCategory);
  const totalCommands = categories.reduce((sum, c) => sum + c.commands.length, 0);

  return (
    <div className="w-full space-y-4">
      {/* View Switcher Bar */}
      <div className="flex items-center justify-between gap-2 p-1.5 rounded-2xl bg-[#0e041d] border border-purple-500/30">
        <div className="flex items-center gap-1 flex-wrap">
          <button
            type="button"
            onClick={() => setActiveTab('whatsapp')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'whatsapp'
                ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-[0_0_15px_rgba(16,185,129,0.4)]'
                : 'text-purple-300 hover:text-white hover:bg-purple-950/40'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Button Menu View (Default)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('menu')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'menu'
                ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.4)]'
                : 'text-purple-300 hover:text-white hover:bg-purple-950/40'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>11 Categories Directory</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('poster')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'poster'
                ? 'bg-gradient-to-r from-pink-600 to-purple-600 text-white shadow-[0_0_15px_rgba(236,72,153,0.4)]'
                : 'text-purple-300 hover:text-white hover:bg-purple-950/40'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5" />
            <span>Original Poster Art</span>
          </button>
        </div>

        <span className="text-[10px] font-mono text-purple-400 hidden sm:inline-block pr-2">
          {isOnline ? '🟢 24/7 ONLINE' : 'READY TO PAIR'}
        </span>
      </div>

      {/* ========================================================
          TAB 1: WHATSAPP BUTTON MENU VIEW (Default for New Connections)
          ======================================================== */}
      {activeTab === 'whatsapp' && (
        <div
          data-preserve-dark="true"
          className="p-4 sm:p-5 rounded-3xl bg-[#0b141a] border border-[#202c33] shadow-2xl space-y-3.5"
        >
          <div className="flex items-center justify-between pb-2 border-b border-[#202c33]">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-emerald-400" />
              <h4 className="text-xs font-bold text-white">
                WhatsApp Button Menu Preview (Default)
              </h4>
            </div>
            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-2 py-0.5 rounded-full">
              11 CATEGORIES
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
            {/* Master Menu Bubble */}
            <div className="bg-[#1f2c34] rounded-2xl overflow-hidden shadow-lg border border-[#2a3942]">
              <div className="w-full aspect-[16/9] overflow-hidden bg-black relative">
                <img
                  src="/assets/bot_header_banner.png"
                  alt="Message Header Logo"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/data/bot_logo.png';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1f2c34] via-transparent to-transparent" />
              </div>

              <div className="p-4 space-y-2 text-[11px] font-mono text-slate-200">
                <div className="text-purple-300 font-bold">
                  ┌───〔 {botName.toUpperCase()} 〕───➤
                </div>
                <div className="pl-2 space-y-0.5 text-slate-300">
                  <div>│❍ 👑 Owner : {ownerName}</div>
                  <div>│❍ ⚙️ Mode : PUBLIC</div>
                  <div>│❍ 🔣 Prefix : {prefix}</div>
                  <div>│❍ 📂 Categories : 11</div>
                  <div>│❍ 📚 Commands : {totalCommands}+</div>
                </div>
                <div className="text-purple-300 font-bold">└────────────────────➤</div>

                <div className="text-purple-300 font-bold pt-1">
                  ┌───〔 SYSTEM STATS 〕───➤
                </div>
                <div className="pl-2 space-y-0.5 text-slate-300">
                  <div>│❍ ⏱️ Uptime : {uptimeMinutes}m</div>
                  <div>│❍ 🚀 Latency : {serverBotState?.lastPingMs || 15}ms</div>
                  <div>│❍ 💻 Platform : Linux</div>
                  <div>│❍ 🤖 Version : 1.0.2</div>
                </div>
                <div className="text-purple-300 font-bold">└────────────────────➤</div>

                <div className="text-pink-400 font-bold pt-1">
                  🔻 TAP A CATEGORY BUTTON BELOW OR REPLY 1–11
                </div>
              </div>

              {/* Interactive Select Button Drawer + Quick Buttons */}
              <div className="p-2.5 bg-[#18232a] border-t border-[#26353d] space-y-1.5">
                <div className="grid grid-cols-2 gap-1.5">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`py-2 px-2.5 rounded-xl border text-[11px] font-semibold flex items-center justify-center transition-colors cursor-pointer ${
                        selectedCategory === cat.id
                          ? 'bg-purple-700/60 border-purple-400 text-white'
                          : 'bg-[#222e35] hover:bg-purple-900/40 border-purple-500/35 text-purple-200'
                      }`}
                    >
                      <span className="truncate">{cat.buttonTitle}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Selected Category Vertical Submenu Preview */}
            <div className="bg-[#1f2c34] rounded-2xl overflow-hidden shadow-lg border border-[#2a3942]">
              <div className="px-4 py-2.5 bg-[#18232a] border-b border-[#26353d] flex items-center justify-between">
                <span className="text-xs font-bold text-purple-200">
                  {activeCategoryData ? activeCategoryData.buttonTitle : '⚙️ OWNER & SETTINGS'} Submenu Output
                </span>
                <span className="text-[10px] font-mono text-emerald-400">PURE ENGLISH LIST</span>
              </div>

              <div className="p-4 text-[11.5px] font-mono text-slate-200 space-y-0.5 max-h-[440px] overflow-y-auto">
                {(() => {
                  const previewCat = activeCategoryData || categories[10];
                  return (
                    <>
                      <div className="text-purple-300 font-bold">
                        ┌───〔 {previewCat.title} 〕───➤
                      </div>
                      <div className="text-slate-300">│ 📂 Category : {previewCat.title.replace(/^\d+\.\s*/, '')}</div>
                      <div className="text-slate-300">│ 📊 Commands : {previewCat.commands.length}</div>
                      <div className="text-purple-300 font-bold pb-2">└────────────────────➤</div>
                      {previewCat.commands.map((cmd, i) => (
                        <div key={i} className="text-emerald-200/95 leading-relaxed">
                          ▪️ {formatLine(cmd)}
                        </div>
                      ))}
                      <div className="pt-2 text-slate-400">━━━━━━━━━━━━━━━━━━━━</div>
                      <div className="text-purple-300">© {botName.toUpperCase()}</div>
                    </>
                  );
                })()}
              </div>

              <div className="p-2.5 bg-[#18232a] border-t border-[#26353d] grid grid-cols-3 gap-1.5">
                <button
                  type="button"
                  onClick={() => handleCopy(`${prefix}menu`, 'menu')}
                  className="py-2 px-2 rounded-xl bg-[#222e35] hover:bg-purple-900/40 border border-purple-500/35 text-purple-200 text-[11px] font-semibold cursor-pointer"
                >
                  ⬅️ MAIN MENU
                </button>
                <button
                  type="button"
                  onClick={() => handleCopy(`${prefix}alive`, 'menu')}
                  className="py-2 px-2 rounded-xl bg-[#222e35] hover:bg-purple-900/40 border border-purple-500/35 text-emerald-300 text-[11px] font-semibold cursor-pointer"
                >
                  🟢 .ALIVE
                </button>
                <button
                  type="button"
                  onClick={() => handleCopy(`${prefix}ping`, 'ping')}
                  className="py-2 px-2 rounded-xl bg-[#222e35] hover:bg-purple-900/40 border border-purple-500/35 text-amber-300 text-[11px] font-semibold cursor-pointer"
                >
                  ⚡ .PING
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          TAB 2: INTERACTIVE 11-CATEGORY DIRECTORY
          ======================================================== */}
      {activeTab === 'menu' && (
        <div
          data-preserve-dark="true"
          className="w-full rounded-3xl overflow-hidden border-2 border-purple-500/50 shadow-[0_0_40px_rgba(168,85,247,0.3)] bg-[#090214] space-y-0"
        >
          <div className="px-3 py-3 text-center bg-gradient-to-r from-purple-950/80 via-[#180730] to-purple-950/80 border-b border-purple-500/40 space-y-0.5">
            <div className="text-[10px] sm:text-xs font-mono font-bold text-purple-300 uppercase tracking-widest flex items-center justify-center gap-1.5">
              <span>👑</span>
              <span>{botName.toUpperCase()}</span>
              <span>•</span>
              <span>11 CATEGORIES</span>
            </div>
            <h2 className="text-lg sm:text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-100 via-pink-200 to-purple-300 tracking-tight">
              ALL BOT COMMANDS ({totalCommands})
            </h2>
            <p className="text-[10px] sm:text-xs text-purple-200/80">
              Select any category below to view or copy its commands.
            </p>
          </div>

          <div className="p-2.5 sm:p-4 space-y-3 bg-[#0a0218]">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
              {categories.map((cat) => {
                const Icon = cat.icon;
                const isSelected = selectedCategory === cat.id;

                return (
                  <motion.button
                    key={cat.id}
                    type="button"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => handleCategoryClick(cat)}
                    className={`p-2.5 sm:p-3 rounded-2xl border transition-all text-left flex items-center justify-between gap-2 shadow-lg cursor-pointer ${
                      isSelected
                        ? 'bg-gradient-to-r from-purple-900 via-[#310f5e] to-purple-950 border-purple-300 ring-1 ring-purple-400'
                        : 'bg-gradient-to-r from-[#14052a] via-[#1d083b] to-[#14052a] border-purple-500/50 hover:border-purple-300'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-9 h-9 rounded-xl bg-purple-500/25 border border-purple-400/60 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-purple-200" />
                      </div>
                      <div className="min-w-0">
                        <div className="font-black text-xs text-white tracking-wide truncate uppercase">
                          {cat.title}
                        </div>
                        <div className="text-[10px] text-purple-300/80 truncate">
                          {cat.subtitle}
                        </div>
                      </div>
                    </div>

                    <div className="shrink-0 flex items-center gap-1.5">
                      <span className="text-[10px] font-mono text-purple-300/70">
                        {cat.commands.length}
                      </span>
                      <div
                        className={`w-6 h-6 rounded-xl flex items-center justify-center border transition-all ${
                          isSelected
                            ? 'bg-purple-400 text-slate-950 border-purple-300 rotate-90'
                            : 'bg-purple-950/60 text-purple-400 border-purple-500/40'
                        }`}
                      >
                        <ChevronRight className="w-4 h-4" />
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            <AnimatePresence>
              {activeCategoryData && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.18 }}
                  className="rounded-3xl bg-[#0f0422] border-2 border-purple-400/60 p-3.5 sm:p-4 space-y-3 shadow-[0_0_35px_rgba(168,85,247,0.35)]"
                >
                  <div className="text-center space-y-1">
                    <div className="text-sm sm:text-base font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-pink-200 to-purple-300 uppercase">
                      {activeCategoryData.title}
                    </div>
                    <div className="text-[11px] font-mono text-purple-300">
                      Click any command row to copy
                    </div>
                  </div>

                  <div className="space-y-1.5 max-h-80 overflow-y-auto pr-1 font-mono">
                    {activeCategoryData.commands.map((cmd, idx) => {
                      const formatted = formatLine(cmd);
                      const copyToken = formatted.split('/')[0].replace(/\s*\((?:PRO|OWNER|BUSINESS)\)$/i, '').trim();
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            soundFX.playClick();
                            navigator.clipboard.writeText(copyToken);
                            addToast(`Copied ${copyToken}!`, 'success');
                          }}
                          className="w-full px-3 py-2 rounded-xl bg-[#180933] hover:bg-[#26104d] border border-purple-500/35 hover:border-purple-300 flex items-center justify-between text-left text-xs text-purple-100 transition-all cursor-pointer"
                        >
                          <span>▪️ {formatted}</span>
                          <Copy className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Quick Actions */}
            <div className="grid grid-cols-3 gap-2 pt-1">
              <button
                type="button"
                onClick={() => handleCopy(`${prefix}ping`, 'ping')}
                className="p-2.5 rounded-2xl bg-purple-950/80 border border-purple-500/40 hover:border-purple-300 text-center cursor-pointer"
              >
                <div className="flex items-center justify-center gap-1 text-purple-200 font-black text-xs">
                  <Zap className="w-3.5 h-3.5 text-purple-400" />
                  <span>{copiedPing ? 'COPIED' : 'PING'}</span>
                </div>
                <div className="text-[10px] font-mono text-purple-300/70">{prefix}ping</div>
              </button>

              <button
                type="button"
                onClick={() => handleCopy(`${prefix}alive`, 'menu')}
                className="p-2.5 rounded-2xl bg-purple-950/80 border border-purple-500/40 hover:border-purple-300 text-center cursor-pointer"
              >
                <div className="flex items-center justify-center gap-1 text-emerald-300 font-black text-xs">
                  <span>{copiedMenu ? <Check className="w-3.5 h-3.5" /> : '🟢'} ALIVE</span>
                </div>
                <div className="text-[10px] font-mono text-purple-300/70">{prefix}alive</div>
              </button>

              <button
                type="button"
                onClick={() => handleCopy(`${prefix}owner`, 'menu')}
                className="p-2.5 rounded-2xl bg-purple-950/80 border border-purple-500/40 hover:border-purple-300 text-center cursor-pointer"
              >
                <div className="flex items-center justify-center gap-1 text-amber-300 font-black text-xs">
                  <Crown className="w-3.5 h-3.5 text-amber-400" />
                  <span>OWNER</span>
                </div>
                <div className="text-[10px] font-mono text-purple-300/70">{prefix}owner</div>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs">
              <a
                href="https://whatsapp.com/channel/0029Vb927N4GJP8MS1yurM2Z"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-2xl bg-[#090216] border border-purple-500/40 hover:border-purple-300 flex items-center justify-between text-purple-200"
              >
                <div className="flex items-center gap-2">
                  <Send className="w-4 h-4 text-purple-400" />
                  <div>
                    <div className="font-bold text-white text-xs">OFFICIAL CHANNEL</div>
                    <div className="text-[9.5px] text-purple-300/70">Join WhatsApp Channel</div>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-purple-400" />
              </a>

              <a
                href="https://wa.me/94740712934"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-2xl bg-[#090216] border border-purple-500/40 hover:border-purple-300 flex items-center justify-between text-purple-200"
              >
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-purple-400" />
                  <div>
                    <div className="font-bold text-white text-xs">SUPPORT HOTLINE</div>
                    <div className="text-[9.5px] text-purple-300/70 font-mono">0740712934</div>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-purple-400" />
              </a>
            </div>

            <div className="text-center py-2 border-t border-purple-900/30 text-[9.5px] font-mono text-purple-300/70">
              ⚡ {botName.toUpperCase()} • POWERED BY {ownerName.toUpperCase()} ⚡
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          TAB 3: FULL POSTER ARTWORK VIEW
          ======================================================== */}
      {activeTab === 'poster' && (
        <div
          data-preserve-dark="true"
          className="p-4 rounded-3xl bg-[#090214] border-2 border-purple-500/40 shadow-2xl space-y-3 text-center"
        >
          <div className="flex items-center justify-between pb-2 border-b border-purple-900/40">
            <div className="text-left">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-pink-400" />
                <span>Original Poster Artwork</span>
              </h3>
              <p className="text-[11px] text-purple-300/70">
                Complete graphics poster with neon UI branding
              </p>
            </div>

            <a
              href="/assets/aistudio/file_00000000a5988208ba0d8759a81525b4_ee7e1d49.png"
              download="yashi_halls_bot_menu_poster.png"
              className="px-3 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold flex items-center gap-1.5 transition-all shadow-md"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Poster</span>
            </a>
          </div>

          <div className="max-w-md mx-auto rounded-2xl overflow-hidden border border-purple-500/40 shadow-[0_0_30px_rgba(168,85,247,0.3)]">
            <img
              src="/assets/aistudio/file_00000000a5988208ba0d8759a81525b4_ee7e1d49.png"
              alt="Full Yashi Halls Bot Poster"
              className="w-full h-auto object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
};
