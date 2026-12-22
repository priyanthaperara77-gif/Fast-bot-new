import React from 'react';
import {
  Home,
  Bot,
  CreditCard,
  Wallet,
  Settings,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { AppTab } from '../types';
import { soundFX } from '../utils/sound';
import { getPlanTheme } from '../utils/planTheme';

export const BottomNav: React.FC = () => {
  const { activeTab, setActiveTab, user } = useApp();
  const { t } = useLanguage();
  const pt = getPlanTheme(user.plan);

  const tabs: { id: AppTab; label: string; icon: React.ElementType }[] = [
    { id: 'dashboard', label: t.bottomDashboard, icon: Home },
    { id: 'deployments', label: t.bottomBots, icon: Bot },
    { id: 'subscription', label: t.bottomPlans, icon: CreditCard },
    { id: 'wallet', label: t.bottomWallet, icon: Wallet },
    { id: 'settings', label: t.bottomSettings, icon: Settings },
  ];

  const handleTabClick = (id: AppTab) => {
    soundFX.playClick();
    setActiveTab(id);
  };

  return (
    <nav
      className={`fixed bottom-0 left-0 right-0 z-40 ${pt.bottomNavBg} backdrop-blur-md border-t ${pt.bottomNavBorder} px-2 py-2 transition-colors duration-200`}
    >
      <div className="max-w-lg mx-auto flex items-center justify-around relative">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive =
            activeTab === tab.id ||
            (tab.id === 'deployments' && (activeTab === 'business-bot' || activeTab === 'autoreply-bot')) ||
            (tab.id === 'subscription' && (activeTab === 'billing' || activeTab === 'pricing'));

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleTabClick(tab.id)}
              className={`relative flex flex-col items-center justify-center py-1 px-2.5 min-w-[58px] transition-colors select-none whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? pt.bottomNavActiveText
                  : user.plan === 'mini'
                  ? 'text-[#7c6785] hover:text-[#d81b76]'
                  : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="active-tab-bar"
                  className={`absolute -top-2 w-7 h-[2px] rounded-full ${pt.bottomNavActiveBar}`}
                  transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                />
              )}

              <Icon className="w-4.5 h-4.5 mb-1" />
              <span className="text-[11px] leading-none">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
