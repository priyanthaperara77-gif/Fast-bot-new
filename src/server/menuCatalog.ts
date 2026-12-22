export type MenuTheme = 'purple' | 'blue' | 'cyan' | 'gold' | 'red' | 'green' | 'pink';

export interface MenuCategoryDef {
  id: number;
  key:
    | 'ai'
    | 'downloads'
    | 'movies'
    | 'stickers'
    | 'status'
    | 'group'
    | 'logo'
    | 'daily'
    | 'games'
    | 'text'
    | 'owner';
  emoji: string;
  title: string;
  buttonLabel: string;
  shortLabel: string;
  summary: string;
  theme: MenuTheme;
  aliases: string[];
  commands: string[];
}

export const MENU_CATEGORIES_11: MenuCategoryDef[] = [
  {
    id: 1,
    key: 'ai',
    emoji: '🤖',
    title: 'AI & VOICE ASSISTANT',
    buttonLabel: '🤖 AI & VOICE',
    shortLabel: 'AI & Voice',
    summary: 'AI Chat, Girl/Boy Voice, Translate, Code',
    theme: 'cyan',
    aliases: ['1', 'ai', 'voice', 'assistant', 'gemini', 'aimenu', 'aiimage', 'cat1', 'cat_1', 'catmenu1', 'catmenu_1', 'menu_ai', 'cat_ai', 'menu_cat_1'],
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
    key: 'downloads',
    emoji: '📥',
    title: 'DOWNLOADS & SOCIAL MEDIA',
    buttonLabel: '📥 DOWNLOADS',
    shortLabel: 'Downloads',
    summary: 'Song, Video, TikTok, FB, IG, APK, Shazam',
    theme: 'purple',
    aliases: ['2', 'dl', 'down', 'download', 'downloads', 'music', 'songmenu', 'social', 'cat2', 'cat_2', 'catmenu2', 'catmenu_2', 'menu_download', 'cat_download', 'menu_cat_2'],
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
    key: 'movies',
    emoji: '🎬',
    title: 'MOVIES & SUBTITLES',
    buttonLabel: '🎬 MOVIES & SUBS',
    shortLabel: 'Movies',
    summary: 'Films, Sinhala Dubbed, Cineru, SinhalaSub',
    theme: 'gold',
    aliases: ['3', 'movie', 'movies', 'film', 'films', 'cinema', 'series', 'filmset', 'sub', 'subs', 'subtitle', 'cat3', 'cat_3', 'catmenu3', 'catmenu_3', 'menu_movie', 'menu_movies', 'cat_movies', 'menu_cat_3'],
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
    key: 'stickers',
    emoji: '🎨',
    title: 'STICKERS & MEDIA EDITING',
    buttonLabel: '🎨 STICKERS & FX',
    shortLabel: 'Stickers',
    summary: 'Stickers, SoundSticker, RemoveBG, HD, Audio FX',
    theme: 'pink',
    aliases: ['4', 'sticker', 'stickers', 'media', 'mediamenu', 'audiofx', 'edit', 'cat4', 'cat_4', 'catmenu4', 'catmenu_4', 'menu_media', 'cat_media', 'menu_cat_4'],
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
    key: 'status',
    emoji: '👁️',
    title: 'STATUS & PRIVACY TOOLS',
    buttonLabel: '👁️ STATUS & PRIVACY',
    shortLabel: 'Status & Privacy',
    summary: 'Save Status, View-Once, AntiDelete, AntiEdit',
    theme: 'blue',
    aliases: ['5', 'status', 'privacy', 'profile', 'statusmenu', 'privacymenu', 'menu_profile', 'cat_profile', 'cat5', 'cat_5', 'catmenu5', 'catmenu_5', 'menu_cat_5'],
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
    key: 'group',
    emoji: '👥',
    title: 'GROUP MANAGEMENT & SECURITY',
    buttonLabel: '👥 GROUP TOOLS',
    shortLabel: 'Group Tools',
    summary: 'TagAll, Kick, Promote, Mute, AntiLink, Poll',
    theme: 'blue',
    aliases: ['6', 'group', 'groups', 'groupmanage', 'groupadmin', 'admin', 'adminmenu', 'cat6', 'cat_6', 'catmenu6', 'catmenu_6', 'menu_group', 'menu_groups', 'cat_group', 'menu_cat_6'],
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
    key: 'logo',
    emoji: '🖌️',
    title: 'LOGO & GRAPHIC DESIGN',
    buttonLabel: '🖌️ LOGO DESIGN',
    shortLabel: 'Logo Design',
    summary: '3D Comic, Neon, Gold, Glitch, Marvel, Naruto',
    theme: 'pink',
    aliases: ['7', 'logo', 'logos', 'logomenu', 'graphic', 'design', 'cat7', 'cat_7', 'catmenu7', 'catmenu_7', 'menu_logo', 'cat_logo', 'menu_cat_7'],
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
    key: 'daily',
    emoji: '🇱🇰',
    title: 'SRI LANKA DAILY & UTILITIES',
    buttonLabel: '🇱🇰 DAILY TOOLS',
    shortLabel: 'Daily & SL',
    summary: 'News, Gold, Currency, Train, Papers, QR, Calc',
    theme: 'green',
    aliases: ['8', 'daily', 'sl', 'srilanka', 'util', 'utility', 'utilities', 'search', 'find', 'mathdev', 'cat8', 'cat_8', 'catmenu8', 'catmenu_8', 'cat_daily', 'menu_cat_8'],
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
    key: 'games',
    emoji: '🎮',
    title: 'GAMES & ENTERTAINMENT',
    buttonLabel: '🎮 GAMES',
    shortLabel: 'Games',
    summary: 'Quiz, Guess, TicTacToe, Slot, Akinator, Lagna',
    theme: 'green',
    aliases: ['9', 'game', 'games', 'fun', 'entertainment', 'cat9', 'cat_9', 'catmenu9', 'catmenu_9', 'menu_games', 'menu_game', 'cat_games', 'menu_cat_9'],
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
    key: 'text',
    emoji: '🔤',
    title: 'TEXT & DEVELOPER TOOLS',
    buttonLabel: '🔤 TEXT & DEV',
    shortLabel: 'Text & Dev',
    summary: 'Fancy, Case, Binary, Base64, Hex, JSON, URL',
    theme: 'purple',
    aliases: ['10', 'text', 'dev', 'texttools', 'tools', 'tooledits', 'other', 'othercmds', 'cat10', 'cat_10', 'catmenu10', 'catmenu_10', 'menu_tools', 'cat_tools', 'menu_cat_10'],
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
    key: 'owner',
    emoji: '⚙️',
    title: 'BOT SETTINGS & OWNER PANEL',
    buttonLabel: '⚙️ OWNER & SETTINGS',
    shortLabel: 'Owner & Settings',
    summary: 'Alive, Info, Pair, Mode, AutoChat, Business',
    theme: 'gold',
    aliases: ['11', 'owner', 'settings', 'setting', 'config', 'main', 'mainmenu', 'sys', 'system', 'bot', 'botsettings', 'panel', 'cat11', 'cat_11', 'catmenu11', 'catmenu_11', 'menu_settings', 'menu_setting', 'menu_owner', 'cat_settings', 'cat_owner', 'menu_cat_11'],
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

export function formatCommandLineWithPrefix(templateLine: string, prefix: string): string {
  const p = prefix || '.';
  return String(templateLine || '').replace(/(^|\s)\.(?=[a-z0-9])/gi, `$1${p}`);
}

export function extractPrimaryCommand(templateLine: string, prefix: string): string {
  const formatted = formatCommandLineWithPrefix(templateLine, prefix);
  const firstToken = formatted.split('/')[0].trim();
  return firstToken.replace(/\s+\((?:PRO|OWNER|BUSINESS)\)$/i, '').trim();
}

export function resolveMenuCategory11(rawQuery?: string): MenuCategoryDef | null {
  const clean = String(rawQuery || '').trim().toLowerCase();
  if (!clean) return null;

  // Exact match on id, key, or aliases first
  for (const cat of MENU_CATEGORIES_11) {
    if (String(cat.id) === clean || cat.key === clean || cat.aliases.includes(clean)) {
      return cat;
    }
  }

  // Fuzzy substring match on keywords
  if (clean.includes('owner') || clean.includes('setting') || clean.includes('main') || clean.includes('sys')) {
    return MENU_CATEGORIES_11[10];
  }
  if (clean.includes('ai') || clean.includes('voice') || clean.includes('gemini')) {
    return MENU_CATEGORIES_11[0];
  }
  if (clean.includes('down') || clean === 'dl' || clean.includes('social') || clean.includes('music')) {
    return MENU_CATEGORIES_11[1];
  }
  if (clean.includes('movie') || clean.includes('film') || clean.includes('cinema') || clean.includes('sub')) {
    return MENU_CATEGORIES_11[2];
  }
  if (clean.includes('sticker') || clean.includes('media') || clean.includes('edit')) {
    return MENU_CATEGORIES_11[3];
  }
  if (clean.includes('status') || clean.includes('privac') || clean.includes('profile')) {
    return MENU_CATEGORIES_11[4];
  }
  if (clean.includes('group') || clean.includes('admin') || clean.includes('secur')) {
    return MENU_CATEGORIES_11[5];
  }
  if (clean.includes('logo') || clean.includes('design') || clean.includes('graphic')) {
    return MENU_CATEGORIES_11[6];
  }
  if (clean.includes('daily') || clean.includes('lanka') || clean.includes('util') || clean.includes('search')) {
    return MENU_CATEGORIES_11[7];
  }
  if (clean.includes('game') || clean.includes('fun')) {
    return MENU_CATEGORIES_11[8];
  }
  if (clean.includes('text') || clean.includes('dev') || clean.includes('tool')) {
    return MENU_CATEGORIES_11[9];
  }
  return null;
}

export function buildVerticalCategoryText(
  cat: MenuCategoryDef,
  prefix: string,
  botName: string
): string {
  const cleanBotTitle = (botName || 'YASHI HALLS').toUpperCase();
  const formattedLines = cat.commands.map((line) => `▪️ ${formatCommandLineWithPrefix(line, prefix)}`);

  return `┌───〔 ${cat.emoji} ${cat.id}. ${cat.title} 〕───➤
│ 📂 Category : ${cat.title}
│ 📊 Commands : ${cat.commands.length}
└────────────────────➤

${formattedLines.join('\n')}

━━━━━━━━━━━━━━━━━━━━
© ${cleanBotTitle}`;
}

export function buildCategoryCardItems(
  cat: MenuCategoryDef,
  prefix: string
): Array<{ emoji: string; name: string; desc: string; capsule: string }> {
  return cat.commands.map((line) => {
    const fullLine = formatCommandLineWithPrefix(line, prefix);
    const badgeMatch = fullLine.match(/\((PRO|OWNER|BUSINESS)\)$/i);
    const tierTag = badgeMatch ? badgeMatch[1].toUpperCase() : 'FREE';
    const cmdOnly = fullLine.replace(/\s*\((?:PRO|OWNER|BUSINESS)\)$/i, '').trim();
    const firstToken = cmdOnly.split('/')[0].trim();
    const labelName = firstToken.replace(/^\W+/, '').toUpperCase() || cmdOnly.toUpperCase();
    return {
      emoji: cat.emoji,
      name: labelName,
      desc: tierTag === 'FREE' ? cmdOnly : `${cmdOnly} • ${tierTag}`,
      capsule: fullLine,
    };
  });
}

export function buildInteractiveCategorySections(prefix: string): Array<{
  title: string;
  rows: Array<{ id: string; title: string; description: string }>;
}> {
  const p = prefix || '.';
  return [
    {
      title: '📂 CATEGORIES (1 – 6)',
      rows: MENU_CATEGORIES_11.slice(0, 6).map((cat) => ({
        id: `${p}menu ${cat.id}`,
        title: `${cat.id}. ${cat.buttonLabel}`.slice(0, 24),
        description: cat.summary.slice(0, 72),
      })),
    },
    {
      title: '📂 CATEGORIES (7 – 11)',
      rows: MENU_CATEGORIES_11.slice(6, 11).map((cat) => ({
        id: `${p}menu ${cat.id}`,
        title: `${cat.id}. ${cat.buttonLabel}`.slice(0, 24),
        description: cat.summary.slice(0, 72),
      })),
    },
  ];
}
