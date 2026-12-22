export type PlanThemeId = 'mini' | 'pro' | 'business';

export interface PlanThemeTokens {
  id: PlanThemeId;
  label: string;
  // Root App Canvas & Ambient Glows
  appBg: string;
  selectionCls: string;
  orb1Bg: string;
  orb2Bg: string;
  orb3Bg: string;
  // Header
  headerBg: string;
  headerBorder: string;
  headerLaserLine: string;
  logoBorder: string;
  brandAccentText: string;
  subChipCls: string;
  subChipIconText: string;
  // Bottom Nav
  bottomNavBg: string;
  bottomNavBorder: string;
  bottomNavActiveText: string;
  bottomNavActiveBar: string;
  bottomNavActiveIconGlow: string;
  // Sidebar Drawer
  sidebarBg: string;
  sidebarBorder: string;
  sidebarActiveItem: string;
  sidebarActiveIcon: string;
  // Dashboard Hero & Surfaces
  heroBorderGradient: string;
  heroShadow: string;
  heroInnerBg: string;
  heroOrbTop: string;
  heroOrbBottom: string;
  heroBadgeCls: string;
  heroBadgeIcon: string;
  heroAccentWord: string;
  heroGradientWord: string;
  primaryCtaBtn: string;
  // Cards & Borders
  surfaceCardBg: string;
  surfaceCardBorder: string;
  surfaceCardHoverBorder: string;
  statusCardBg: string;
  statusCardBorder: string;
  iconBoxBg: string;
  iconBoxBorder: string;
  iconAccentText: string;
  // Progress Bars
  mediaBarGradient: string;
  aiBarGradient: string;
  // Accent Text / Links
  accentText: string;
  accentTextHover: string;
  accentOutlineBtn: string;
  accentSolidBtn: string;
  accentBg: string;
  accentFocusBorder: string;
  inputBg: string;
  dropdownBg: string;
  featuredCardBorder: string;
  featuredBadge: string;
  // Hologram SVG Palette
  hologramPrimary: string;
  hologramSecondary: string;
  hologramTertiary: string;
  hologramOnlineEye: string;
  hologramPedestalStroke: string;
  hologramVisorStroke: string;
  hologramShadow: string;
  hologramGlowBg: string;
  hologramGlowOnlineBg: string;
}

const MINI_THEME: PlanThemeTokens = {
  id: 'mini',
  label: 'MINI',
  // Dreamy blush-pink -> pearl white -> soft lavender matching Welcome Screen & screenshot
  appBg: 'bg-gradient-to-b from-[#fdebf3] via-[#f8effc] to-[#ebe6ff]',
  selectionCls: 'selection:bg-pink-200 selection:text-[#241428]',
  orb1Bg: 'bg-pink-300/20',
  orb2Bg: 'bg-violet-300/20',
  orb3Bg: 'bg-fuchsia-200/15',

  headerBg: 'bg-[#fff5f9]/88',
  headerBorder: 'border-pink-200/80',
  headerLaserLine: 'bg-transparent',
  logoBorder: 'border-pink-200',
  brandAccentText: 'text-[#d81b76] group-hover:text-[#b1145e]',
  subChipCls: 'border-pink-300/90 bg-white hover:bg-pink-50 text-[#c01868] shadow-xs',
  subChipIconText: 'text-[#d81b76]',

  bottomNavBg: 'bg-white/92',
  bottomNavBorder: 'border-pink-200/80',
  bottomNavActiveText: 'text-[#d81b76] font-semibold',
  bottomNavActiveBar: 'bg-gradient-to-r from-[#ec4899] via-[#c026d3] to-[#9333ea]',
  bottomNavActiveIconGlow: 'text-[#d81b76]',

  sidebarBg: 'bg-gradient-to-b from-[#fff7fb] to-[#f4efff]',
  sidebarBorder: 'border-pink-200/80',
  sidebarActiveItem: 'border border-pink-300 bg-gradient-to-r from-pink-50 to-purple-50 text-[#c01868] font-semibold',
  sidebarActiveIcon: 'text-[#d81b76]',

  heroBorderGradient: 'bg-gradient-to-r from-pink-300/70 via-fuchsia-300/60 to-violet-300/70',
  heroShadow: 'shadow-[0_12px_36px_rgba(192,38,211,0.09)]',
  heroInnerBg: 'bg-gradient-to-br from-white via-[#fff5fa] to-[#f4eeff]',
  heroOrbTop: 'bg-pink-200/40',
  heroOrbBottom: 'bg-violet-200/40',
  heroBadgeCls: 'bg-pink-50 border-pink-200 text-[#c01868]',
  heroBadgeIcon: 'text-[#d81b76]',
  heroAccentWord: 'text-[#d81b76]',
  heroGradientWord: 'from-[#ec4899] via-[#c026d3] to-[#7c3aed]',
  primaryCtaBtn: 'bg-gradient-to-r from-[#ec4899] via-[#c026d3] to-[#9333ea] hover:from-[#db2777] hover:to-[#7e22ce] text-white font-semibold shadow-[0_8px_20px_rgba(192,38,211,0.22)]',

  surfaceCardBg: 'bg-white/95',
  surfaceCardBorder: 'border-pink-200/75',
  surfaceCardHoverBorder: 'hover:border-pink-300',
  statusCardBg: 'bg-white/95',
  statusCardBorder: 'border-pink-200/80',
  iconBoxBg: 'bg-gradient-to-br from-pink-50 to-purple-50',
  iconBoxBorder: 'border-pink-200/80',
  iconAccentText: 'text-[#d81b76]',

  mediaBarGradient: 'bg-gradient-to-r from-[#ec4899] to-[#c026d3]',
  aiBarGradient: 'bg-gradient-to-r from-[#c026d3] to-[#7c3aed]',

  accentText: 'text-[#d81b76]',
  accentTextHover: 'hover:text-[#b1145e]',
  accentOutlineBtn: 'bg-pink-50 hover:bg-pink-100 border-pink-300 text-[#c01868]',
  accentSolidBtn: 'bg-gradient-to-r from-[#ec4899] to-[#a855f7] hover:from-[#db2777] hover:to-[#9333ea] text-white',
  accentBg: 'bg-gradient-to-r from-[#ec4899] to-[#a855f7]',
  accentFocusBorder: 'focus:border-[#d81b76]',
  inputBg: 'bg-[#fdf8fc]',
  dropdownBg: 'bg-white',
  featuredCardBorder: 'border-pink-300',
  featuredBadge: 'bg-pink-50 text-[#c01868]',

  hologramPrimary: '#ec4899',
  hologramSecondary: '#a855f7',
  hologramTertiary: '#f472b6',
  hologramOnlineEye: '#db2777',
  hologramPedestalStroke: '#c026d3',
  hologramVisorStroke: '#701a75',
  hologramShadow: '',
  hologramGlowBg: 'radial-gradient(circle, rgba(236,72,153,0.22) 0%, rgba(168,85,247,0.14) 50%, transparent 72%)',
  hologramGlowOnlineBg: 'radial-gradient(circle, rgba(219,39,119,0.26) 0%, rgba(168,85,247,0.16) 50%, transparent 72%)',
};

const PRO_THEME: PlanThemeTokens = {
  id: 'pro',
  label: 'PRO',
  appBg: 'bg-[#0b0a10]',
  selectionCls: 'selection:bg-indigo-500/30 selection:text-indigo-200',
  orb1Bg: 'bg-indigo-500/[0.05]',
  orb2Bg: 'bg-violet-600/[0.03]',
  orb3Bg: 'bg-transparent',

  headerBg: 'bg-[#0b0a10]/90',
  headerBorder: 'border-white/[0.08]',
  headerLaserLine: 'bg-transparent',
  logoBorder: 'border-indigo-400/40',
  brandAccentText: 'text-indigo-400 group-hover:text-indigo-300',
  subChipCls: 'border-indigo-400/30 bg-indigo-500/10 hover:border-indigo-400/60 text-indigo-200',
  subChipIconText: 'text-indigo-400',

  bottomNavBg: 'bg-[#0b0a10]/95',
  bottomNavBorder: 'border-white/[0.08]',
  bottomNavActiveText: 'text-indigo-300 font-semibold',
  bottomNavActiveBar: 'bg-indigo-400',
  bottomNavActiveIconGlow: 'text-indigo-300',

  sidebarBg: 'bg-[#100e18]',
  sidebarBorder: 'border-white/[0.08]',
  sidebarActiveItem: 'border border-indigo-400/40 bg-indigo-500/10 text-indigo-200 font-semibold',
  sidebarActiveIcon: 'text-indigo-400',

  heroBorderGradient: 'bg-indigo-400/20',
  heroShadow: 'shadow-none',
  heroInnerBg: 'bg-[#110f1a]',
  heroOrbTop: 'bg-indigo-500/[0.07]',
  heroOrbBottom: 'bg-transparent',
  heroBadgeCls: 'bg-indigo-500/10 border-indigo-400/30 text-indigo-200',
  heroBadgeIcon: 'text-indigo-300',
  heroAccentWord: 'text-indigo-300',
  heroGradientWord: 'from-indigo-300 via-violet-300 to-indigo-200',
  primaryCtaBtn: 'bg-indigo-500 hover:bg-indigo-400 text-white font-semibold',

  surfaceCardBg: 'bg-[#110f1a]',
  surfaceCardBorder: 'border-white/[0.08]',
  surfaceCardHoverBorder: 'hover:border-indigo-400/40',
  statusCardBg: 'bg-[#110f1a]',
  statusCardBorder: 'border-indigo-400/25',
  iconBoxBg: 'bg-white/[0.04]',
  iconBoxBorder: 'border-white/[0.08]',
  iconAccentText: 'text-indigo-300',

  mediaBarGradient: 'bg-indigo-400',
  aiBarGradient: 'bg-violet-400',

  accentText: 'text-indigo-300',
  accentTextHover: 'hover:text-indigo-200',
  accentOutlineBtn: 'bg-indigo-500/10 hover:bg-indigo-500/20 border-indigo-400/35 text-indigo-200',
  accentSolidBtn: 'bg-indigo-500 hover:bg-indigo-400 text-white',
  accentBg: 'bg-indigo-500',
  accentFocusBorder: 'focus:border-indigo-400',
  inputBg: 'bg-[#0b0a10]',
  dropdownBg: 'bg-[#110f1a]',
  featuredCardBorder: 'border-indigo-400/40',
  featuredBadge: 'bg-indigo-500/15 text-indigo-200',

  hologramPrimary: '#818cf8',
  hologramSecondary: '#6366f1',
  hologramTertiary: '#a78bfa',
  hologramOnlineEye: '#34d399',
  hologramPedestalStroke: '#4338ca',
  hologramVisorStroke: '#312e81',
  hologramShadow: '',
  hologramGlowBg: 'radial-gradient(circle, rgba(99,102,241,0.24) 0%, transparent 72%)',
  hologramGlowOnlineBg: 'radial-gradient(circle, rgba(52,211,153,0.22) 0%, transparent 72%)',
};

const BUSINESS_THEME: PlanThemeTokens = {
  id: 'business',
  label: 'BUSINESS',
  appBg: 'bg-[#0b0a08]',
  selectionCls: 'selection:bg-amber-500/30 selection:text-amber-200',
  orb1Bg: 'bg-amber-500/[0.04]',
  orb2Bg: 'bg-yellow-600/[0.03]',
  orb3Bg: 'bg-transparent',

  headerBg: 'bg-[#0b0a08]/92',
  headerBorder: 'border-white/[0.08]',
  headerLaserLine: 'bg-transparent',
  logoBorder: 'border-amber-400/45',
  brandAccentText: 'text-amber-400 group-hover:text-amber-300',
  subChipCls: 'border-amber-400/30 bg-amber-500/10 hover:border-amber-400/60 text-amber-200',
  subChipIconText: 'text-amber-400',

  bottomNavBg: 'bg-[#0b0a08]/95',
  bottomNavBorder: 'border-white/[0.08]',
  bottomNavActiveText: 'text-amber-300 font-semibold',
  bottomNavActiveBar: 'bg-amber-400',
  bottomNavActiveIconGlow: 'text-amber-300',

  sidebarBg: 'bg-[#12100b]',
  sidebarBorder: 'border-white/[0.08]',
  sidebarActiveItem: 'border border-amber-400/40 bg-amber-500/10 text-amber-200 font-semibold',
  sidebarActiveIcon: 'text-amber-400',

  heroBorderGradient: 'bg-amber-400/20',
  heroShadow: 'shadow-none',
  heroInnerBg: 'bg-[#12100b]',
  heroOrbTop: 'bg-amber-500/[0.06]',
  heroOrbBottom: 'bg-transparent',
  heroBadgeCls: 'bg-amber-500/10 border-amber-400/30 text-amber-200',
  heroBadgeIcon: 'text-amber-300',
  heroAccentWord: 'text-amber-300',
  heroGradientWord: 'from-amber-200 via-yellow-300 to-amber-400',
  primaryCtaBtn: 'bg-amber-400 hover:bg-amber-300 text-[#181104] font-semibold',

  surfaceCardBg: 'bg-[#12100b]',
  surfaceCardBorder: 'border-white/[0.08]',
  surfaceCardHoverBorder: 'hover:border-amber-400/40',
  statusCardBg: 'bg-[#12100b]',
  statusCardBorder: 'border-amber-400/25',
  iconBoxBg: 'bg-white/[0.04]',
  iconBoxBorder: 'border-white/[0.08]',
  iconAccentText: 'text-amber-300',

  mediaBarGradient: 'bg-amber-400',
  aiBarGradient: 'bg-yellow-400',

  accentText: 'text-amber-300',
  accentTextHover: 'hover:text-amber-200',
  accentOutlineBtn: 'bg-amber-500/10 hover:bg-amber-500/20 border-amber-400/35 text-amber-200',
  accentSolidBtn: 'bg-amber-400 hover:bg-amber-300 text-[#181104]',
  accentBg: 'bg-amber-400',
  accentFocusBorder: 'focus:border-amber-400',
  inputBg: 'bg-[#0b0a08]',
  dropdownBg: 'bg-[#12100b]',
  featuredCardBorder: 'border-amber-400/40',
  featuredBadge: 'bg-amber-500/15 text-amber-200',

  hologramPrimary: '#fbbf24',
  hologramSecondary: '#d97706',
  hologramTertiary: '#fde047',
  hologramOnlineEye: '#34d399',
  hologramPedestalStroke: '#b45309',
  hologramVisorStroke: '#78350f',
  hologramShadow: '',
  hologramGlowBg: 'radial-gradient(circle, rgba(251,191,36,0.22) 0%, transparent 72%)',
  hologramGlowOnlineBg: 'radial-gradient(circle, rgba(52,211,153,0.22) 0%, transparent 72%)',
};

export function getPlanTheme(plan?: string | null): PlanThemeTokens {
  if (plan === 'business') return BUSINESS_THEME;
  if (plan === 'pro') return PRO_THEME;
  return MINI_THEME;
}
