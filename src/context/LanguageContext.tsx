import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

export type AppLanguage = 'en' | 'si' | 'ta';

export const LANGUAGE_OPTIONS: { code: AppLanguage; label: string; short: string }[] = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'si', label: 'සිංහල', short: 'සිං' },
  { code: 'ta', label: 'தமிழ்', short: 'தமி' },
];

export interface Translations {
  // Navigation
  navFeatures: string;
  navHowItWorks: string;
  navPlans: string;
  navFaq: string;
  navSignIn: string;
  navGetStarted: string;
  // Hero
  heroKicker: string;
  heroTitle: string;
  heroSubtitle: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  heroImageAlt: string;
  heroCaption: string;
  languageLabel: string;
  // Fact strip
  fact1Value: string;
  fact1Label: string;
  fact2Value: string;
  fact2Label: string;
  fact3Value: string;
  fact3Label: string;
  fact4Value: string;
  fact4Label: string;
  // Capabilities
  featuresKicker: string;
  featuresTitle: string;
  featuresSubtitle: string;
  feat1Title: string;
  feat1Body: string;
  feat1Meta: string;
  feat2Title: string;
  feat2Body: string;
  feat2Meta: string;
  feat3Title: string;
  feat3Body: string;
  feat3Meta: string;
  feat4Title: string;
  feat4Body: string;
  feat4Meta: string;
  // How it works
  howKicker: string;
  howTitle: string;
  step1Title: string;
  step1Body: string;
  step2Title: string;
  step2Body: string;
  step3Title: string;
  step3Body: string;
  // Pricing
  pricingKicker: string;
  pricingTitle: string;
  pricingSubtitle: string;
  planFreeLabel: string;
  planPerMonth: string;
  planRecommended: string;
  planMiniAudience: string;
  planMiniCta: string;
  planProAudience: string;
  planProCta: string;
  planBizAudience: string;
  planBizCta: string;
  planRowSlots: string;
  planRowMedia: string;
  planRowAi: string;
  planRowAutoCall: string;
  planRowPrivacy: string;
  planRowBusiness: string;
  planValUnlimited: string;
  planValIncluded: string;
  planValBasic: string;
  // Auth
  authKicker: string;
  authTitle: string;
  authSubtitle: string;
  authGoogle: string;
  authConnecting: string;
  authDivider: string;
  authTabSignIn: string;
  authTabSignUp: string;
  authEmail: string;
  authPassword: string;
  authFullName: string;
  authPasswordHint: string;
  authSubmitSignIn: string;
  authSubmitSignUp: string;
  authSigningIn: string;
  authCreating: string;
  authBonusNote: string;
  authFooterNote: string;
  authSupportHeading: string;
  authSupportBody: string;
  authChannelBtn: string;
  authOwnerBtn: string;
  // FAQ
  faqKicker: string;
  faqTitle: string;
  faq1Q: string;
  faq1A: string;
  faq2Q: string;
  faq2A: string;
  faq3Q: string;
  faq3A: string;
  faq4Q: string;
  faq4A: string;
  // Footer
  footerTagline: string;
  footerRights: string;
  // App Shell (Header & BottomNav)
  bottomDashboard: string;
  bottomBots: string;
  bottomPlans: string;
  bottomWallet: string;
  bottomSettings: string;
  menuSettings: string;
  menuWallet: string;
  menuPlans: string;
  menuLightTheme: string;
  menuDarkTheme: string;
  menuSignOut: string;
  menuAdminPanel: string;
  menuLanguage: string;
  menuNotifications: string;
  menuMarkAllRead: string;
  menuNoNotifications: string;
  checkingSession: string;
}

const EN: Translations = {
  navFeatures: 'Features',
  navHowItWorks: 'How It Works',
  navPlans: 'Plans',
  navFaq: 'FAQ',
  navSignIn: 'Sign In',
  navGetStarted: 'Get Started Free',

  heroKicker: 'WhatsApp Automation Platform · Sri Lanka',
  heroTitle: 'Run your WhatsApp bot 24/7 with full-screen auto calls and fast AI.',
  heroSubtitle:
    'Manage personal chats, groups, privacy recovery, Sri Lankan daily utilities, media downloads, and business orders from one clean cloud workspace.',
  heroPrimaryCta: 'Create Free Account',
  heroSecondaryCta: 'View Plans',
  heroImageAlt: 'Smartphone showing YASHI HALLS messaging interface on dark slate',
  heroCaption: 'Cloud hosted · Pair with your number in seconds',
  languageLabel: 'Language',

  fact1Value: '24/7',
  fact1Label: 'Continuous cloud uptime',
  fact2Value: '9:16',
  fact2Label: 'Full-screen portrait auto call',
  fact3Value: '1,000+',
  fact3Label: 'Ready-to-use commands',
  fact4Value: '3',
  fact4Label: 'Languages supported',

  featuresKicker: 'Capabilities',
  featuresTitle: 'Everything your WhatsApp account needs in one place.',
  featuresSubtitle: 'Built for everyday users, active communities, and growing Sri Lankan businesses.',

  feat1Title: '01. Full-Screen Auto Call System',
  feat1Body:
    'Answer voice and video calls automatically with your own uploaded audio or full-screen 9:16 portrait video, complete with flexible scheduling and contact rules.',
  feat1Meta: 'Voice & Video · 9:16 Portrait · Custom rules',

  feat2Title: '02. Privacy & Message Recovery',
  feat2Body:
    'Keep deleted messages and view-once media safe for review, block unwanted group links automatically, and browse privately with Ghost Mode.',
  feat2Meta: 'Anti-Delete · View-Once · Anti-Link',

  feat3Title: '03. Fast AI & Sri Lanka Utilities',
  feat3Body:
    'Chat naturally in Sinhala, English, or Tamil. Check breaking news, railway schedules, fuel prices, Poya holidays, currency rates, and lyrics instantly.',
  feat3Meta: 'Multilingual AI · Live News · Daily Tools',

  feat4Title: '04. HD Media Downloads & Business Orders',
  feat4Body:
    'Download songs, videos, TikTok, Instagram, and Facebook media quickly. Upgrade to Business to automate orders, receipts, and payment verification.',
  feat4Meta: 'Songs & Video · Stickers & Logos · Auto-Order',

  howKicker: 'How It Works',
  howTitle: 'Online in three simple steps.',
  step1Title: '01. Create your account',
  step1Body: 'Sign in with Google or email in seconds. Every new account starts on the free MINI plan with 5 starter coins.',
  step2Title: '02. Pair your WhatsApp number',
  step2Body: 'Enter your number to receive a pairing code directly in WhatsApp—no terminal or server setup needed.',
  step3Title: '03. Customize and run 24/7',
  step3Body: 'Pick your auto-call video, privacy toggles, language, and bot mode from the dashboard anytime.',

  pricingKicker: 'Plans & Pricing',
  pricingTitle: 'Simple monthly plans with transparent limits.',
  pricingSubtitle: 'Start free with MINI and upgrade anytime for higher quotas, auto-call tools, and business automation.',

  planFreeLabel: 'Free',
  planPerMonth: '/ month',
  planRecommended: 'Most Popular',
  planMiniAudience: 'For personal daily chats',
  planMiniCta: 'Start Free',
  planProAudience: 'For creators & active groups',
  planProCta: 'Choose Pro',
  planBizAudience: 'For stores & automated teams',
  planBizCta: 'Choose Business',
  planRowSlots: 'Bot slots',
  planRowMedia: 'Daily media quota',
  planRowAi: 'Daily AI quota',
  planRowAutoCall: 'Auto call system',
  planRowPrivacy: 'Privacy & Anti-Delete',
  planRowBusiness: 'Auto-Order & Pay Verify',
  planValUnlimited: 'Unlimited',
  planValIncluded: 'Included',
  planValBasic: 'Basic',

  authKicker: 'Account Access',
  authTitle: 'Open your YASHI HALLS workspace.',
  authSubtitle: 'Sign in to manage your connected bots, auto-call media, privacy settings, and subscriptions.',
  authGoogle: 'Continue with Google',
  authConnecting: 'Connecting to Google...',
  authDivider: 'or continue with email',
  authTabSignIn: 'Sign In',
  authTabSignUp: 'Create Account',
  authEmail: 'Email Address',
  authPassword: 'Password',
  authFullName: 'Full Name',
  authPasswordHint: 'Password (minimum 6 characters)',
  authSubmitSignIn: 'Sign In',
  authSubmitSignUp: 'Create Account',
  authSigningIn: 'Signing in...',
  authCreating: 'Creating account...',
  authBonusNote: '5 free starter coins are added immediately on sign up.',
  authFooterNote: 'Secured with Google Firebase Authentication.',
  authSupportHeading: 'Need help getting started?',
  authSupportBody: 'Reach our support team directly on WhatsApp or follow the official channel for updates.',
  authChannelBtn: 'Join WhatsApp Channel',
  authOwnerBtn: 'Chat on WhatsApp (074 071 2934)',

  faqKicker: 'FAQ',
  faqTitle: 'Common questions.',
  faq1Q: 'Do I need to keep my phone online all day?',
  faq1A: 'No. Once paired, your bot runs continuously on our cloud servers even when your phone screen is off or offline.',
  faq2Q: 'Can I keep using my normal WhatsApp account?',
  faq2A: 'Yes. The bot connects as a linked device so you can keep messaging normally while automation handles commands and calls.',
  faq3Q: 'How does the auto video call answer work?',
  faq3A: 'Upload a short video or audio clip in Settings. When someone calls, the bot answers automatically and streams your clip in full-screen portrait format.',
  faq4Q: 'How do I pay for Pro or Business plans?',
  faq4A: 'Select a plan inside your dashboard after signing in. You can top up coins or submit a local bank transfer receipt for activation.',

  footerTagline: 'Cloud WhatsApp automation built for Sri Lanka.',
  footerRights: 'All rights reserved.',

  bottomDashboard: 'Dashboard',
  bottomBots: 'Bots',
  bottomPlans: 'Plans',
  bottomWallet: 'Wallet',
  bottomSettings: 'Settings',
  menuSettings: 'Settings',
  menuWallet: 'Wallet',
  menuPlans: 'Subscriptions & Plans',
  menuLightTheme: 'Light Theme',
  menuDarkTheme: 'Dark Theme',
  menuSignOut: 'Sign out',
  menuAdminPanel: 'Admin Panel',
  menuLanguage: 'Language',
  menuNotifications: 'Notifications',
  menuMarkAllRead: 'Mark all read',
  menuNoNotifications: 'No notifications yet.',
  checkingSession: 'Checking your security session...',
};

const SI: Translations = {
  navFeatures: 'විශේෂාංග',
  navHowItWorks: 'ක්‍රියා කරන හැටි',
  navPlans: 'පැකේජ',
  navFaq: 'ප්‍රශ්න',
  navSignIn: 'පිවිසෙන්න',
  navGetStarted: 'නොමිලේ අරඹන්න',

  heroKicker: 'WhatsApp ස්වයංක්‍රීය වේදිකාව · ශ්‍රී ලංකාව',
  heroTitle: 'ෆුල් ස්ක්‍රීන් ඔටෝ කෝල් සහ වේගවත් AI සමඟ ඔබේ WhatsApp බොට් 24/7 ක්‍රියාත්මක කරන්න.',
  heroSubtitle:
    'පුද්ගලික චැට්, ගෲප්, පෞද්ගලිකත්ව ආරක්ෂාව, ශ්‍රී ලංකාවේ දෛනික තොරතුරු, මීඩියා ඩවුන්ලෝඩ් සහ ව්‍යාපාරික ඇණවුම් එකම පිරිසිදු Cloud පැනල් එකකින් පාලනය කරන්න.',
  heroPrimaryCta: 'නොමිලේ ගිණුමක් සාදන්න',
  heroSecondaryCta: 'පැකේජ බලන්න',
  heroImageAlt: 'YASHI HALLS WhatsApp බොට් අතුරුමුහුණත පෙන්වන ස්මාර්ට්ෆෝන් එකක්',
  heroCaption: 'Cloud Hosting · තත්පර කිහිපයකින් ඔබේ අංකය සම්බන්ධ කරන්න',
  languageLabel: 'භාෂාව',

  fact1Value: '24/7',
  fact1Label: 'අඛණ්ඩ Cloud සේවාව',
  fact2Value: '9:16',
  fact2Label: 'ෆුල් ස්ක්‍රීන් වීඩියෝ කෝල්',
  fact3Value: '1,000+',
  fact3Label: 'සූදානම් කමන්ඩ්',
  fact4Value: '3',
  fact4Label: 'භාෂා සහාය',

  featuresKicker: 'විශේෂාංග',
  featuresTitle: 'ඔබේ WhatsApp ගිණුමට අවශ්‍ය සියල්ල එකම තැනකින්.',
  featuresSubtitle: 'සාමාන්‍ය පරිශීලකයින්ට, ක්‍රියාශීලී ගෲප් වලට සහ ව්‍යාපාරිකයින්ට විශේෂයෙන් නිර්මාණය කළා.',

  feat1Title: '01. ෆුල් ස්ක්‍රීන් ඔටෝ කෝල් සිස්ටම්',
  feat1Body:
    'ඔබ අප්ලෝඩ් කළ ඕඩියෝ හෝ 9:16 ෆුල් ස්ක්‍රීන් වීඩියෝවකින් හඬ සහ වීඩියෝ ඇමතුම් ස්වයංක්‍රීයව ආන්සර් කරන්න. කාලසටහන් සහ සම්බන්ධතා නීති ඔබට කැමති පරිදි සකසන්න.',
  feat1Meta: 'හඬ සහ වීඩියෝ · 9:16 Portrait · කස්ටම් නීති',

  feat2Title: '02. පෞද්ගලිකත්වය සහ මැසේජ් රිකවරි',
  feat2Body:
    'මකා දැමූ මැසේජ් සහ View-Once මීඩියා නැවත බලන්න, ගෲප් වල අනවශ්‍ය ලින්ක් ස්වයංක්‍රීයව අවහිර කරන්න, Ghost Mode සමඟ නිදහසේ සිටින්න.',
  feat2Meta: 'Anti-Delete · View-Once · Anti-Link',

  feat3Title: '03. වේගවත් AI සහ ශ්‍රී ලංකා සේවා',
  feat3Body:
    'සිංහල, ඉංග්‍රීසි හෝ දෙමළෙන් AI සමඟ කතා කරන්න. උණුසුම් පුවත්, දුම්රිය කාලසටහන්, ඉන්ධන මිල, පෝය නිවාඩු, මුදල් අනුපාත සහ ගීත පදමාලා ක්ෂණිකව ලබාගන්න.',
  feat3Meta: 'බහුභාෂා AI · සජීවී පුවත් · දෛනික තොරතුරු',

  feat4Title: '04. HD ඩවුන්ලෝඩ් සහ ව්‍යාපාරික ඇණවුම්',
  feat4Body:
    'ගීත, වීඩියෝ, TikTok, Instagram සහ Facebook මීඩියා වේගයෙන් ඩවුන්ලෝඩ් කරන්න. Business පැකේජයෙන් ඇණවුම්, රිසිට් සහ ගෙවීම් තහවුරු කිරීම ස්වයංක්‍රීය කරන්න.',
  feat4Meta: 'ගීත සහ වීඩියෝ · ස්ටිකර් සහ ලෝගෝ · ඔටෝ ඇණවුම්',

  howKicker: 'ක්‍රියා කරන හැටි',
  howTitle: 'සරල පියවර තුනකින් ඔබේ බොට් සක්‍රීයයි.',
  step1Title: '01. ගිණුමක් සාදන්න',
  step1Body: 'Google හෝ Email මඟින් තත්පර කිහිපයකින් ලොග් වන්න. සෑම නව ගිණුමකටම නොමිලේ MINI පැකේජය සහ කොයින් 5ක් ලැබේ.',
  step2Title: '02. WhatsApp අංකය සම්බන්ධ කරන්න',
  step2Body: 'ඔබේ අංකය ඇතුළත් කර Pairing Code එක ලබාගෙන WhatsApp තුළ සම්බන්ධ කරන්න — සංකීර්ණ සෙටින් අවශ්‍ය නැත.',
  step3Title: '03. 24/7 ස්වයංක්‍රීයව ධාවනය කරන්න',
  step3Body: 'ඔබේ ඔටෝ කෝල් වීඩියෝව, ආරක්ෂක සැකසුම්, භාෂාව සහ බොට් මාදිලිය ඩෑෂ්බෝඩ් එකෙන් ඕනෑම වෙලාවක වෙනස් කරන්න.',

  pricingKicker: 'පැකේජ සහ මිල ගණන්',
  pricingTitle: 'පැහැදිලි සීමාවන් සහිත සරල මාසික පැකේජ.',
  pricingSubtitle: 'MINI නොමිලේ ආරම්භ කර, වැඩි පහසුකම් සහ ව්‍යාපාරික ස්වයංක්‍රීයකරණය සඳහා ඕනෑම වෙලාවක Upgrade කරන්න.',

  planFreeLabel: 'නොමිලේ',
  planPerMonth: '/ මසකට',
  planRecommended: 'වඩාත් ජනප්‍රිය',
  planMiniAudience: 'දෛනික පුද්ගලික භාවිතයට',
  planMiniCta: 'නොමිලේ අරඹන්න',
  planProAudience: 'ක්‍රියේටර්ස් සහ ගෲප් සඳහා',
  planProCta: 'Pro තෝරන්න',
  planBizAudience: 'ව්‍යාපාර සහ කණ්ඩායම් සඳහා',
  planBizCta: 'Business තෝරන්න',
  planRowSlots: 'බොට් ස්ලොට්',
  planRowMedia: 'දෛනික මීඩියා',
  planRowAi: 'දෛනික AI',
  planRowAutoCall: 'ඔටෝ කෝල් සිස්ටම්',
  planRowPrivacy: 'පෞද්ගලිකත්වය & Anti-Delete',
  planRowBusiness: 'ඔටෝ ඇණවුම් & Pay Verify',
  planValUnlimited: 'අසීමිතයි',
  planValIncluded: 'ඇතුළත්',
  planValBasic: 'මූලික',

  authKicker: 'ගිණුමට පිවිසීම',
  authTitle: 'ඔබේ YASHI HALLS පැනල් එකට පිවිසෙන්න.',
  authSubtitle: 'ඔබේ සම්බන්ධ කළ බොට්, ඔටෝ කෝල් මීඩියා, ආරක්ෂක සැකසුම් සහ පැකේජ කළමනාකරණය කරන්න.',
  authGoogle: 'Google මඟින් පිවිසෙන්න',
  authConnecting: 'Google වෙත සම්බන්ධ වෙමින්...',
  authDivider: 'හෝ Email මඟින් පිවිසෙන්න',
  authTabSignIn: 'පිවිසෙන්න',
  authTabSignUp: 'නව ගිණුමක්',
  authEmail: 'Email ලිපිනය',
  authPassword: 'මුරපදය',
  authFullName: 'සම්පූර්ණ නම',
  authPasswordHint: 'මුරපදය (අවම අකුරු 6ක්)',
  authSubmitSignIn: 'පිවිසෙන්න',
  authSubmitSignUp: 'ගිණුම සාදන්න',
  authSigningIn: 'පිවිසෙමින්...',
  authCreating: 'ගිණුම සාදමින්...',
  authBonusNote: 'ලියාපදිංචි වූ වහාම නොමිලේ කොයින් 5ක් එකතු වේ.',
  authFooterNote: 'Google Firebase ආරක්ෂාව යටතේ සුරක්ෂිතයි.',
  authSupportHeading: 'ආරම්භ කිරීමට උදව් අවශ්‍යද?',
  authSupportBody: 'සහාය කණ්ඩායමට කෙලින්ම WhatsApp මැසේජ් එකක් දාන්න නැතිනම් නිල චැනල් එකට එක්වන්න.',
  authChannelBtn: 'WhatsApp චැනල් එකට එක්වන්න',
  authOwnerBtn: 'WhatsApp සහාය (074 071 2934)',

  faqKicker: 'නිතර අසන ප්‍රශ්න',
  faqTitle: 'සාමාන්‍ය ප්‍රශ්න.',
  faq1Q: 'මගේ ෆෝන් එක හැමවෙලේම ඔන්ලයින් තියන්න ඕනිද?',
  faq1A: 'නැහැ. වරක් Pair කළ පසු ඔබේ ෆෝන් එක ඕෆ් වුණත් අපේ Cloud සර්වර් එකේ බොට් 24/7 වැඩ කරනවා.',
  faq2Q: 'මගේ සාමාන්‍ය WhatsApp එක දිගටම පාවිච්චි කරන්න පුළුවන්ද?',
  faq2A: 'ඔව්. බොට් එක සම්බන්ධ වෙන්නේ Linked Device එකක් ලෙස නිසා ඔබට සුපුරුදු ලෙස මැසේජ් යවන්න පුළුවන්.',
  faq3Q: 'ඔටෝ වීඩියෝ කෝල් ආන්සර් එක වැඩ කරන්නේ කොහොමද?',
  faq3A: 'Settings වලින් ඔබේ වීඩියෝවක් හෝ ඕඩියෝවක් අප්ලෝඩ් කරන්න. කෝල් එකක් ආ විට බොට් ස්වයංක්‍රීයව ආන්සර් කර ෆුල් ස්ක්‍රීන් වීඩියෝව පෙන්වයි.',
  faq4Q: 'Pro හෝ Business පැකේජ ගෙවන්නේ කොහොමද?',
  faq4A: 'ලොග් වූ පසු ඩෑෂ්බෝඩ් එකේ Plans වෙත ගොස් කොයින් වලින් හෝ බැංකු ගෙවීම් රිසිට්පතක් මඟින් සක්‍රීය කරගත හැක.',

  footerTagline: 'ශ්‍රී ලංකාව සඳහා නිර්මාණය කළ Cloud WhatsApp ස්වයංක්‍රීය සේවාව.',
  footerRights: 'සියලුම හිමිකම් ඇවිරිණි.',

  bottomDashboard: 'මුල් පිටුව',
  bottomBots: 'බොට්',
  bottomPlans: 'පැකේජ',
  bottomWallet: 'වොලට්',
  bottomSettings: 'සැකසුම්',
  menuSettings: 'සැකසුම්',
  menuWallet: 'වොලට්',
  menuPlans: 'පැකේජ සහ දායකත්ව',
  menuLightTheme: 'ආලෝකමත් තේමාව',
  menuDarkTheme: 'අඳුරු තේමාව',
  menuSignOut: 'ඉවත් වන්න',
  menuAdminPanel: 'පරිපාලන පැනලය',
  menuLanguage: 'භාෂාව',
  menuNotifications: 'දැනුම්දීම්',
  menuMarkAllRead: 'සියල්ල කියවූ ලෙස',
  menuNoNotifications: 'තවම දැනුම්දීම් නොමැත.',
  checkingSession: 'ආරක්ෂක සැසිය පරීක්ෂා කරමින්...',
};

const TA: Translations = {
  navFeatures: 'அம்சங்கள்',
  navHowItWorks: 'செயல்முறை',
  navPlans: 'திட்டங்கள்',
  navFaq: 'கேள்விகள்',
  navSignIn: 'உள்நுழைக',
  navGetStarted: 'இலவசமாக தொடங்குக',

  heroKicker: 'WhatsApp தானியங்கி தளம் · இலங்கை',
  heroTitle: 'முழுத்திரை ஆட்டோ கால் மற்றும் வேகமான AI உடன் உங்கள் WhatsApp போட்டை 24/7 இயக்குங்கள்.',
  heroSubtitle:
    'தனிப்பட்ட அரட்டைகள், குழுக்கள், தனியுரிமைப் பாதுகாப்பு, இலங்கை அன்றாட சேவைகள், மீடியா பதிவிறக்கங்கள் மற்றும் வணிக ஆர்டர்களை ஒரே சுத்தமான கிளவுட் தளத்திலிருந்து நிர்வகிக்கவும்.',
  heroPrimaryCta: 'இலவச கணக்கை உருவாக்குக',
  heroSecondaryCta: 'திட்டங்களைப் பார்க்க',
  heroImageAlt: 'YASHI HALLS WhatsApp போட் இடைமுகத்தைக் காட்டும் ஸ்மார்ட்போன்',
  heroCaption: 'கிளவுட் ஹோஸ்டிங் · சில வினாடிகளில் உங்கள் எண்ணை இணைக்கவும்',
  languageLabel: 'மொழி',

  fact1Value: '24/7',
  fact1Label: 'தொடர்ச்சியான கிளவுட் சேவை',
  fact2Value: '9:16',
  fact2Label: 'முழுத்திரை வீடியோ கால்',
  fact3Value: '1,000+',
  fact3Label: 'தயார் கட்டளைகள்',
  fact4Value: '3',
  fact4Label: 'மொழி ஆதரவு',

  featuresKicker: 'அம்சங்கள்',
  featuresTitle: 'உங்கள் WhatsApp கணக்குக்குத் தேவையான அனைத்தும் ஒரே இடத்தில்.',
  featuresSubtitle: 'தனிப்பட்ட பயனர்கள், குழுக்கள் மற்றும் வளரும் இலங்கை வணிகங்களுக்காக உருவாக்கப்பட்டது.',

  feat1Title: '01. முழுத்திரை ஆட்டோ கால் அமைப்பு',
  feat1Body:
    'நீங்கள் பதிவேற்றிய ஆடியோ அல்லது 9:16 முழுத்திரை வீடியோவுடன் குரல் மற்றும் வீடியோ அழைப்புகளுக்குத் தானாகப் பதிலளிக்கவும். நேரம் மற்றும் தொடர்பு விதிகளை எளிதாக அமைக்கவும்.',
  feat1Meta: 'குரல் & வீடியோ · 9:16 Portrait · தனிப்பயன் விதிகள்',

  feat2Title: '02. தனியுரிமை மற்றும் செய்தி மீட்பு',
  feat2Body:
    'நீக்கப்பட்ட செய்திகள் மற்றும் View-Once மீடியாவை மீட்டெடுத்துப் பார்க்கவும், தேவையற்ற குழு இணைப்புகளைத் தடுக்கவும், Ghost Mode மூலம் பாதுகாப்பாக இருக்கவும்.',
  feat2Meta: 'Anti-Delete · View-Once · Anti-Link',

  feat3Title: '03. வேகமான AI & இலங்கை சேவைகள்',
  feat3Body:
    'தமிழ், சிங்களம் அல்லது ஆங்கிலத்தில் AI உடன் உரையாடுங்கள். செய்திகள், ரயில் நேரம், எரிபொருள் விலை, விடுமுறை நாட்கள், நாணய மாற்று மற்றும் பாடல் வரிகளை உடனடியாகப் பெறுங்கள்.',
  feat3Meta: 'பன்மொழி AI · நேரடி செய்திகள் · அன்றாட கருவிகள்',

  feat4Title: '04. HD பதிவிறக்கம் & வணிக ஆர்டர்கள்',
  feat4Body:
    'பாடல்கள், வீடியோக்கள், TikTok, Instagram, Facebook மீடியாவை வேகமாகப் பதிவிறக்கவும். Business திட்டத்தில் ஆர்டர்கள் மற்றும் கட்டணச் சரிபார்ப்பைத் தானியங்குபடுத்தவும்.',
  feat4Meta: 'பாடல் & வீடியோ · ஸ்டிக்கர்கள் · ஆட்டோ ஆர்டர்',

  howKicker: 'செயல்முறை',
  howTitle: 'மூன்று எளிய படிகளில் உங்கள் போட் தயார்.',
  step1Title: '01. கணக்கை உருவாக்குங்கள்',
  step1Body: 'Google அல்லது மின்னஞ்சல் மூலம் சில வினாடிகளில் உள்நுழையுங்கள். புதிய கணக்கிற்கு இலவச MINI திட்டமும் 5 நாணயங்களும் கிடைக்கும்.',
  step2Title: '02. WhatsApp எண்ணை இணைக்கவும்',
  step2Body: 'Pairing Code பெற்று WhatsApp-ல் நேரடியாக இணைக்கவும்—சிக்கலான அமைப்புகள் தேவையில்லை.',
  step3Title: '03. 24/7 தானாக இயக்கவும்',
  step3Body: 'ஆட்டோ கால் வீடியோ, தனியுரிமை விருப்பங்கள், மொழி மற்றும் போட் பயன்முறையை எப்போதும் மாற்றிக்கொள்ளலாம்.',

  pricingKicker: 'திட்டங்கள் & விலை',
  pricingTitle: 'தெளிவான வரம்புகளுடன் எளிய மாதாந்திர திட்டங்கள்.',
  pricingSubtitle: 'MINI திட்டத்தில் இலவசமாக தொடங்கி, அதிக வசதிகளுக்கு எப்போது வேண்டுமானாலும் மேம்படுத்தவும்.',

  planFreeLabel: 'இலவசம்',
  planPerMonth: '/ மாதம்',
  planRecommended: 'பிரபலமானது',
  planMiniAudience: 'தினசரி தனிப்பட்ட பயன்பாட்டிற்கு',
  planMiniCta: 'இலவசமாக தொடங்குக',
  planProAudience: 'படைப்பாளர்கள் & குழுக்களுக்கு',
  planProCta: 'Pro தேர்ந்தெடுக்கவும்',
  planBizAudience: 'வணிகங்கள் & அணிகளுக்கு',
  planBizCta: 'Business தேர்ந்தெடுக்கவும்',
  planRowSlots: 'போட் ஸ்லாட்கள்',
  planRowMedia: 'தினசரி மீடியா',
  planRowAi: 'தினசரி AI',
  planRowAutoCall: 'ஆட்டோ கால் அமைப்பு',
  planRowPrivacy: 'தனியுரிமை & Anti-Delete',
  planRowBusiness: 'ஆட்டோ ஆர்டர் & Pay Verify',
  planValUnlimited: 'வரம்பற்றது',
  planValIncluded: 'உள்ளது',
  planValBasic: 'அடிப்படை',

  authKicker: 'கணக்கு அணுகல்',
  authTitle: 'உங்கள் YASHI HALLS டாஷ்போர்டைத் திறக்கவும்.',
  authSubtitle: 'இணைக்கப்பட்ட போட்கள், ஆட்டோ கால் மீடியா, தனியுரிமை அமைப்புகள் மற்றும் திட்டங்களை நிர்வகிக்கவும்.',
  authGoogle: 'Google மூலம் தொடரவும்',
  authConnecting: 'Google உடன் இணைகிறது...',
  authDivider: 'அல்லது மின்னஞ்சல் மூலம் தொடரவும்',
  authTabSignIn: 'உள்நுழைக',
  authTabSignUp: 'புதிய கணக்கு',
  authEmail: 'மின்னஞ்சல் முகவரி',
  authPassword: 'கடவுச்சொல்',
  authFullName: 'முழுப் பெயர்',
  authPasswordHint: 'கடவுச்சொல் (குறைந்தது 6 எழுத்துகள்)',
  authSubmitSignIn: 'உள்நுழைக',
  authSubmitSignUp: 'கணக்கை உருவாக்குக',
  authSigningIn: 'உள்நுழைகிறது...',
  authCreating: 'கணக்கு உருவாக்கப்படுகிறது...',
  authBonusNote: 'பதிவு செய்தவுடன் 5 இலவச நாணயங்கள் உடனடியாகச் சேர்க்கப்படும்.',
  authFooterNote: 'Google Firebase பாதுகாப்புடன் பாதுகாக்கப்பட்டது.',
  authSupportHeading: 'உதவி தேவையா?',
  authSupportBody: 'எங்கள் ஆதரவு குழுவை WhatsApp-ல் நேரடியாகத் தொடர்புகொள்ளவும் அல்லது அதிகாரப்பூர்வ சேனலில் இணையவும்.',
  authChannelBtn: 'WhatsApp சேனலில் இணையவும்',
  authOwnerBtn: 'WhatsApp உதவி (074 071 2934)',

  faqKicker: 'அடிக்கடி கேட்கப்படும் கேள்விகள்',
  faqTitle: 'பொதுவான கேள்விகள்.',
  faq1Q: 'என் போன் எப்போதும் ஆன்லைனில் இருக்க வேண்டுமா?',
  faq1A: 'இல்லை. ஒருமுறை இணைத்த பிறகு உங்கள் போன் ஆஃப்லைனில் இருந்தாலும் போட் கிளவுட்டில் 24/7 இயங்கும்.',
  faq2Q: 'என் சாதாரண WhatsApp கணக்கைத் தொடர்ந்து பயன்படுத்தலாமா?',
  faq2A: 'ஆம். போட் Linked Device ஆக இணைவதால் நீங்கள் வழக்கம்போல் செய்திகளை அனுப்பலாம்.',
  faq3Q: 'ஆட்டோ வீடியோ கால் பதில் எப்படி இயங்குகிறது?',
  faq3A: 'Settings-ல் ஒரு வீடியோ அல்லது ஆடியோவைப் பதிவேற்றவும். அழைப்பு வரும்போது போட் தானாக முழுத்திரையில் இயக்கும்.',
  faq4Q: 'Pro அல்லது Business திட்டத்திற்கு எப்படி பணம் செலுத்துவது?',
  faq4A: 'உள்நுழைந்த பிறகு Plans பகுதியில் நாணயங்கள் அல்லது வங்கி ரசீது மூலம் செயல்படுத்தலாம்.',

  footerTagline: 'இலங்கைக்காக உருவாக்கப்பட்ட கிளவுட் WhatsApp தானியங்கி சேவை.',
  footerRights: 'அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',

  bottomDashboard: 'முகப்பு',
  bottomBots: 'போட்கள்',
  bottomPlans: 'திட்டங்கள்',
  bottomWallet: 'வாலட்',
  bottomSettings: 'அமைப்புகள்',
  menuSettings: 'அமைப்புகள்',
  menuWallet: 'வாலட்',
  menuPlans: 'திட்டங்கள்',
  menuLightTheme: 'ஒளி தீம்',
  menuDarkTheme: 'இருள் தீம்',
  menuSignOut: 'வெளியேறு',
  menuAdminPanel: 'நிர்வாக குழு',
  menuLanguage: 'மொழி',
  menuNotifications: 'அறிவிப்புகள்',
  menuMarkAllRead: 'அனைத்தும் படித்ததாக',
  menuNoNotifications: 'அறிவிப்புகள் எதுவும் இல்லை.',
  checkingSession: 'பாதுகாப்பு அமர்வு சரிபார்க்கப்படுகிறது...',
};

const DICTIONARIES: Record<AppLanguage, Translations> = { en: EN, si: SI, ta: TA };

interface LanguageContextValue {
  lang: AppLanguage;
  setLang: (lang: AppLanguage) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  setLang: () => {},
  t: EN,
});

const STORAGE_KEY = 'yashi_halls_lang';

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<AppLanguage>(() => {
    if (typeof window === 'undefined') return 'en';
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'si' || saved === 'ta') return saved;
    } catch {}
    return 'en';
  });

  const setLang = useCallback((next: AppLanguage) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {}
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
    }
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: DICTIONARIES[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage() {
  return useContext(LanguageContext);
}
