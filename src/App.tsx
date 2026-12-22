/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AppProvider, useApp } from './context/AppContext';
import { LanguageProvider } from './context/LanguageContext';
import { AuthScreen } from './components/AuthScreen';
import { Header } from './components/Header';
import { SidebarDrawer } from './components/SidebarDrawer';
import { BottomNav } from './components/BottomNav';
import { WalletView } from './components/WalletView';
import { SettingsView } from './components/SettingsView';
import { DashboardView } from './components/DashboardView';
import { SubscriptionPurchaseView } from './components/SubscriptionPurchaseView';
import { getPlanTheme } from './utils/planTheme';
import { DeploymentsView } from './components/DeploymentsView';
import { BusinessBotView } from './components/BusinessBotView';
import { SingleReplyBotView } from './components/SingleReplyBotView';
import { TemplatesView } from './components/TemplatesView';
import { SuggestView } from './components/SuggestView';
import { AdminPanelView } from './components/AdminPanelView';

// Modals
import { DeployBotModal } from './components/DeployBotModal';
import { CoinPurchaseModal } from './components/CoinPurchaseModal';
import { TerminalLogsModal } from './components/TerminalLogsModal';
import { BillingModal } from './components/BillingModal';
import { PlanPurchaseModal } from './components/PlanPurchaseModal';
import { SupportModal } from './components/SupportModal';
import { InviteModal } from './components/InviteModal';
import { DeleteAccountModal } from './components/DeleteAccountModal';
import { EditBotModal } from './components/EditBotModal';
import { ToastContainer } from './components/ToastContainer';
import { ErrorBoundary } from './components/ErrorBoundary';
import { GuildConfigPortal } from './components/GuildConfigPortal';

const MainAppContent: React.FC = () => {
  const { isAuthenticated, activeTab, user } = useApp();

  // PUBLIC TOKEN-SCOPED CUSTOMER PORTAL (/guild-portal?order=YH-...&token=...)
  const portalParams = React.useMemo(() => {
    if (typeof window === 'undefined') return null;
    if (!window.location.pathname.startsWith('/guild-portal')) return null;
    const sp = new URLSearchParams(window.location.search);
    const order = (sp.get('order') || '').trim();
    const token = (sp.get('token') || '').trim();
    if (!order || !token) return null;
    return { order, token };
  }, []);

  if (portalParams) {
    return (
      <GuildConfigPortal
        orderId={portalParams.order}
        token={portalParams.token}
        onExitPreview={
          isAuthenticated
            ? () => {
                window.history.pushState({}, '', '/');
                window.location.reload();
              }
            : undefined
        }
      />
    );
  }

  // STRICT AUTHENTICATION GATE
  if (!isAuthenticated) {
    return (
      <>
        <AuthScreen />
        <ToastContainer />
      </>
    );
  }

  const pt = getPlanTheme(user.plan);

  return (
    <div
      data-plan-shell={user.plan}
      className={`min-h-screen ${pt.appBg} ${
        user.plan === 'mini' ? 'text-[#241428]' : 'text-slate-100'
      } flex flex-col font-sans transition-colors duration-300 ${pt.selectionCls} relative overflow-x-hidden`}
    >

      <Header />
      <SidebarDrawer />

      <main className="min-h-[calc(100vh-60px)] pb-20 relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeTab}-${user.plan}`}
            initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            {activeTab === 'dashboard' && <DashboardView />}
            {(activeTab === 'subscription' || activeTab === 'billing' || activeTab === 'pricing') && (
              <SubscriptionPurchaseView />
            )}
            {activeTab === 'deployments' && <DeploymentsView />}
            {activeTab === 'autoreply-bot' && <SingleReplyBotView />}
            {activeTab === 'business-bot' && <BusinessBotView />}
            {activeTab === 'templates' && <TemplatesView />}
            {activeTab === 'wallet' && <WalletView />}
            {activeTab === 'settings' && <SettingsView />}
            {activeTab === 'suggest' && <SuggestView />}
            {activeTab === 'admin' && <AdminPanelView />}
          </motion.div>
        </AnimatePresence>
      </main>

      {activeTab !== 'admin' && <BottomNav />}

      {/* Global Modals & Overlays */}
      <DeployBotModal />
      <CoinPurchaseModal />
      <TerminalLogsModal />
      <BillingModal />
      <PlanPurchaseModal />
      <SupportModal />
      <InviteModal />
      <DeleteAccountModal />
      <EditBotModal />
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <LanguageProvider>
        <AppProvider>
          <MainAppContent />
        </AppProvider>
      </LanguageProvider>
    </ErrorBoundary>
  );
}
