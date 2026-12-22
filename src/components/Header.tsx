import React, { useState, useRef, useEffect } from 'react';
import {
  Menu,
  Bell,
  Settings,
  Wallet,
  CreditCard,
  LogOut,
  Moon,
  Sun,
  ShieldAlert,
  Globe,
  User,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { useLanguage, LANGUAGE_OPTIONS } from '../context/LanguageContext';
import { APP_CONFIG } from '../data/initialData';
import { soundFX } from '../utils/sound';
import { getPlanTheme } from '../utils/planTheme';

export const Header: React.FC = () => {
  const {
    user,
    coins,
    theme,
    setTheme,
    setActiveTab,
    setIsSidebarOpen,
    notifications,
    markAllNotificationsRead,
    subscriptionSummary,
    logout,
    isAdmin,
  } = useApp();
  const { lang, setLang, t } = useLanguage();

  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const userMenuRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;
  const pt = getPlanTheme(user.plan);
  const isMini = user.plan === 'mini';

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setIsUserMenuOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setIsNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleTheme = () => {
    soundFX.playClick();
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full ${pt.headerBg} backdrop-blur-md border-b ${pt.headerBorder} px-3 sm:px-5 h-15 flex items-center transition-colors duration-200`}
    >
      <div className="w-full max-w-6xl mx-auto flex items-center justify-between gap-3">
        {/* Left: Menu trigger & user logo wordmark */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              setIsSidebarOpen(true);
            }}
            aria-label="Open navigation menu"
            className={`p-2 rounded-lg transition-colors cursor-pointer shrink-0 ${
              isMini
                ? 'text-[#5c4964] hover:text-[#d81b76] hover:bg-pink-50'
                : 'text-neutral-300 hover:text-white hover:bg-white/[0.06]'
            }`}
          >
            <Menu className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              setActiveTab('dashboard');
            }}
            className="flex items-center gap-2.5 cursor-pointer select-none group whitespace-nowrap shrink-0"
          >
            <div
              className={`w-8 h-8 rounded-full overflow-hidden border ${pt.logoBorder} ${
                isMini ? 'bg-white' : 'bg-[#121916]'
              } shrink-0 flex items-center justify-center`}
            >
              {!logoError ? (
                <img
                  src={APP_CONFIG.logoUrl}
                  alt="YASHI HALLS"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                  onError={() => setLogoError(true)}
                />
              ) : (
                <span className={`text-xs font-bold ${pt.accentText}`}>YH</span>
              )}
            </div>
            <span className={`font-bold text-base tracking-tight ${isMini ? 'text-[#241428]' : 'text-white'}`}>
              YASHI <span className={pt.brandAccentText}>HALLS</span>
            </span>
          </button>
        </div>

        {/* Right: Plan shortcut, Coin balance, Notifications, Account menu */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              setActiveTab('subscription');
            }}
            className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border ${pt.subChipCls} text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors tabular-nums`}
          >
            <CreditCard className={`w-3.5 h-3.5 ${pt.subChipIconText} shrink-0`} />
            <span>
              {isAdmin
                ? `${user.plan.toUpperCase()} · ADMIN`
                : user.plan !== 'mini' && (subscriptionSummary?.daysRemaining ?? 0) > 0
                ? `${user.plan.toUpperCase()} · ${subscriptionSummary?.daysRemaining}d`
                : t.bottomPlans}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundFX.playCoin();
              setActiveTab('wallet');
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              isMini
                ? 'bg-white border-pink-200/90 hover:border-amber-400 text-[#241428]'
                : 'bg-white/[0.04] border-white/10 hover:border-amber-400/50 text-white'
            }`}
            title={t.menuWallet}
          >
            <span className="w-4 h-4 rounded-full bg-amber-400 text-[#181104] flex items-center justify-center font-bold text-[10px]">
              $
            </span>
            <span className="text-xs font-semibold tabular-nums">{coins}</span>
          </button>

          {/* Notifications */}
          <div className="relative" ref={notifRef}>
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                setIsNotifOpen(!isNotifOpen);
              }}
              aria-label={t.menuNotifications}
              className={`relative p-2 rounded-lg transition-colors cursor-pointer ${
                isMini
                  ? 'text-[#5c4964] hover:text-[#d81b76] hover:bg-pink-50'
                  : 'text-neutral-300 hover:text-white hover:bg-white/[0.06]'
              }`}
            >
              <Bell className="w-4.5 h-4.5" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500" />
              )}
            </button>

            <AnimatePresence>
              {isNotifOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.97 }}
                  transition={{ duration: 0.14 }}
                  className={`absolute right-0 mt-2 w-80 sm:w-96 rounded-xl ${pt.dropdownBg} border ${
                    isMini ? 'border-pink-200/80 shadow-[0_14px_38px_rgba(192,38,211,0.14)]' : 'border-white/12 shadow-2xl'
                  } p-4 z-50`}
                >
                  <div className={`flex items-center justify-between pb-3 mb-3 border-b ${isMini ? 'border-pink-100' : 'border-white/[0.08]'}`}>
                    <span className={`font-semibold text-xs ${isMini ? 'text-[#241428]' : 'text-white'}`}>
                      {t.menuNotifications}
                      {unreadCount > 0 ? ` · ${unreadCount}` : ''}
                    </span>
                    {unreadCount > 0 && (
                      <button
                        type="button"
                        onClick={markAllNotificationsRead}
                        className={`text-xs ${pt.accentText} ${pt.accentTextHover} font-medium cursor-pointer`}
                      >
                        {t.menuMarkAllRead}
                      </button>
                    )}
                  </div>

                  <div className="max-h-72 overflow-y-auto space-y-2 pr-1">
                    {notifications.length === 0 ? (
                      <div className={`text-center py-6 text-xs ${isMini ? 'text-[#7c6785]' : 'text-neutral-400'}`}>
                        {t.menuNoNotifications}
                      </div>
                    ) : (
                      notifications.map((n) => (
                        <div
                          key={n.id}
                          className={`p-3 rounded-lg text-xs transition-colors ${
                            isMini
                              ? n.read
                                ? 'bg-[#fdf7fb] text-[#705b78]'
                                : 'bg-pink-50/70 text-[#241428] border border-pink-200/80'
                              : n.read
                              ? 'bg-white/[0.02] text-neutral-400'
                              : 'bg-white/[0.05] text-neutral-200 border border-white/10'
                          }`}
                        >
                          <div className={`font-semibold mb-0.5 ${isMini ? 'text-[#241428]' : 'text-white'}`}>{n.title}</div>
                          <div className={`leading-relaxed ${isMini ? 'text-[#5c4964]' : 'text-neutral-400'}`}>{n.message}</div>
                          <div className={`text-[11px] mt-1 tabular-nums ${isMini ? 'text-[#8a7594]' : 'text-neutral-500'}`}>{n.time}</div>
                        </div>
                      ))
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Account Menu */}
          <div className="relative" ref={userMenuRef}>
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                setIsUserMenuOpen(!isUserMenuOpen);
              }}
              aria-label="User account menu"
              className={`w-8 h-8 rounded-full border ${pt.heroBadgeCls} font-semibold text-xs flex items-center justify-center transition-colors cursor-pointer`}
            >
              {user.username ? user.username.charAt(0).toUpperCase() : 'Y'}
            </button>

            <AnimatePresence>
              {isUserMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.97 }}
                  transition={{ duration: 0.14 }}
                  className={`absolute right-0 mt-2 w-64 rounded-xl ${pt.dropdownBg} border ${
                    isMini
                      ? 'border-pink-200/80 shadow-[0_14px_38px_rgba(192,38,211,0.14)] divide-pink-100'
                      : 'border-white/12 shadow-2xl divide-white/[0.08]'
                  } py-2 z-50 divide-y`}
                >
                  <div className="px-4 py-2.5">
                    <div className={`font-semibold text-sm truncate ${isMini ? 'text-[#241428]' : 'text-white'}`}>{user.username}</div>
                    <div className={`text-xs ${pt.accentText} mt-0.5 capitalize`}>
                      {user.plan} plan
                    </div>
                  </div>

                  {/* Language Selector inside account menu */}
                  <div className="px-4 py-2.5 space-y-2">
                    <div className={`flex items-center gap-1.5 text-xs ${isMini ? 'text-[#705b78]' : 'text-neutral-400'}`}>
                      <Globe className="w-3.5 h-3.5" />
                      <span>{t.menuLanguage}</span>
                    </div>
                    <div className={`grid grid-cols-3 gap-1 p-0.5 rounded-lg border ${isMini ? 'bg-[#fdf4f9] border-pink-200/70' : 'bg-white/[0.04] border-white/[0.08]'}`}>
                      {LANGUAGE_OPTIONS.map((opt) => (
                        <button
                          key={opt.code}
                          type="button"
                          onClick={() => {
                            soundFX.playClick();
                            setLang(opt.code);
                          }}
                          className={`py-1 px-1.5 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                            lang === opt.code
                              ? pt.accentSolidBtn
                              : isMini
                              ? 'text-[#5c4964] hover:text-[#241428]'
                              : 'text-neutral-300 hover:text-white'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="py-1.5">
                    {isAdmin && (
                      <button
                        type="button"
                        onClick={() => {
                          soundFX.playSuccess();
                          setActiveTab('admin');
                          setIsUserMenuOpen(false);
                        }}
                        className="w-full flex items-center justify-between px-4 py-2 text-xs sm:text-sm text-amber-300 hover:bg-amber-500/10 transition-colors text-left font-medium cursor-pointer"
                      >
                        <span className="flex items-center gap-2.5">
                          <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0" />
                          <span>{t.menuAdminPanel}</span>
                        </span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        soundFX.playClick();
                        try {
                          sessionStorage.setItem('yashi_settings_initial_tab', 'bot');
                          window.dispatchEvent(new Event('yashi-settings-tab'));
                        } catch {}
                        setActiveTab('settings');
                        setIsUserMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-2.5 px-4 py-2 text-xs sm:text-sm transition-colors text-left cursor-pointer ${
                        isMini ? 'text-[#4b3953] hover:text-[#d81b76] hover:bg-pink-50' : 'text-neutral-300 hover:text-white hover:bg-white/[0.05]'
                      }`}
                    >
                      <Settings className={`w-4 h-4 ${pt.accentText}`} />
                      <span>{lang === 'si' ? 'බොට් සැකසුම්' : lang === 'ta' ? 'போட் அமைப்புகள்' : 'Bot Settings'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        soundFX.playClick();
                        try {
                          sessionStorage.setItem('yashi_settings_initial_tab', 'account');
                          window.dispatchEvent(new Event('yashi-settings-tab'));
                        } catch {}
                        setActiveTab('settings');
                        setIsUserMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-2.5 px-4 py-2 text-xs sm:text-sm transition-colors text-left cursor-pointer ${
                        isMini ? 'text-[#4b3953] hover:text-[#d81b76] hover:bg-pink-50' : 'text-neutral-300 hover:text-white hover:bg-white/[0.05]'
                      }`}
                    >
                      <User className={`w-4 h-4 ${isMini ? 'text-[#8a7594]' : 'text-neutral-400'}`} />
                      <span>{lang === 'si' ? 'ගිණුමේ විස්තර' : lang === 'ta' ? 'கணக்கு விவரங்கள்' : 'Account Details'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        soundFX.playCoin();
                        setActiveTab('wallet');
                        setIsUserMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-2.5 px-4 py-2 text-xs sm:text-sm transition-colors text-left cursor-pointer ${
                        isMini ? 'text-[#4b3953] hover:text-[#d81b76] hover:bg-pink-50' : 'text-neutral-300 hover:text-white hover:bg-white/[0.05]'
                      }`}
                    >
                      <Wallet className={`w-4 h-4 ${pt.accentText}`} />
                      <span>{t.menuWallet}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        soundFX.playClick();
                        setActiveTab('subscription');
                        setIsUserMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-2.5 px-4 py-2 text-xs sm:text-sm transition-colors text-left cursor-pointer ${
                        isMini ? 'text-[#4b3953] hover:text-[#d81b76] hover:bg-pink-50' : 'text-neutral-300 hover:text-white hover:bg-white/[0.05]'
                      }`}
                    >
                      <CreditCard className={`w-4 h-4 ${isMini ? 'text-[#8a7594]' : 'text-neutral-400'}`} />
                      <span>{t.menuPlans}</span>
                    </button>

                    <button
                      type="button"
                      onClick={toggleTheme}
                      className={`w-full flex items-center gap-2.5 px-4 py-2 text-xs sm:text-sm transition-colors text-left cursor-pointer ${
                        isMini ? 'text-[#4b3953] hover:text-[#d81b76] hover:bg-pink-50' : 'text-neutral-300 hover:text-white hover:bg-white/[0.05]'
                      }`}
                    >
                      {theme === 'dark' ? (
                        <>
                          <Sun className="w-4 h-4 text-amber-500" />
                          <span>{t.menuLightTheme}</span>
                        </>
                      ) : (
                        <>
                          <Moon className={`w-4 h-4 ${isMini ? 'text-[#8a7594]' : 'text-neutral-300'}`} />
                          <span>{t.menuDarkTheme}</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="pt-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        soundFX.playClick();
                        setIsUserMenuOpen(false);
                        logout();
                      }}
                      className="w-full flex items-center gap-2.5 px-4 py-2 text-xs sm:text-sm text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 transition-colors text-left font-medium cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>{t.menuSignOut}</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
};
