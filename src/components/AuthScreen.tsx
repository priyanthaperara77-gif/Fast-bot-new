import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Mail,
  Lock,
  User,
  ArrowRight,
  ArrowLeft,
  RefreshCw,
  AlertCircle,
  Copy,
  ExternalLink,
  Check,
  ChevronDown,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  PhoneCall,
  Download,
  Cloud,
  Cookie,
  Palette,
  Users,
  LockKeyhole,
  Globe,
  Cpu,
  FileText,
  CheckCircle2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';
import { APP_CONFIG } from '../data/initialData';
import { soundFX } from '../utils/sound';
import { firebaseConfig } from '../firebase';
import { PublicInfoPages } from './PublicInfoPages';
import { SITE_PAGES_CONTENT, type PublicPageId } from '../data/sitePagesContent';

import heroImg from '../assets/images/hero_bot_showcase_1797872137801.jpg';
import autoCallImg from '../assets/images/feature_autocall_portrait_1797872139422.jpg';
import mediaImg from '../assets/images/feature_media_studio_1797872138557.jpg';

const HERO_IMG = heroImg;
const AUTOCALL_IMG = autoCallImg;
const MEDIA_IMG = mediaImg;

const TERMS_STORAGE_KEY = 'yashi_terms_accepted_v1';
const COOKIE_STORAGE_KEY = 'yashi_cookie_consent_v1';

const SLIDE_EASE = [0.22, 1, 0.36, 1] as const;

type DetailIconKey = 'cloud' | 'ai' | 'call' | 'media' | 'shield' | 'brand';

interface WelcomeExtras {
  navDetails: string;
  heroSecondaryDetails: string;
  detailsKicker: string;
  detailsTitle: string;
  detailsSubtitle: string;
  detailItems: {
    icon: DetailIconKey;
    title: string;
    body: string;
    tag: string;
  }[];
  highlights: { label: string; value: string }[];
  consentKicker: string;
  consentTitle: string;
  consentSubtitle: string;
  policyCards: { title: string; body: string }[];
  checkboxLabel: string;
  checkboxHint: string;
  checkboxAccepted: string;
  signupTermsRequired: string;
  signupTermsLabel: string;
  cookieTitle: string;
  cookieBody: string;
  cookieAccept: string;
  cookieDecline: string;
}

const WELCOME_EXTRAS: Record<'en' | 'si' | 'ta', WelcomeExtras> = {
  en: {
    navDetails: 'Details',
    heroSecondaryDetails: 'Explore all bot details',
    detailsKicker: 'Complete Platform Guide',
    detailsTitle: 'Everything Inside YASHI HALLS',
    detailsSubtitle:
      'A full overview of how your cloud WhatsApp bot works, stays online 24/7, protects your chats, and gives you total customization from one dashboard.',
    detailItems: [
      {
        icon: 'cloud',
        title: '24/7 Cloud Hosting',
        body: 'Your bot stays connected in the cloud around the clock with automatic reconnect protection—no need to keep your phone screen awake.',
        tag: 'Always Online',
      },
      {
        icon: 'ai',
        title: 'Smart AI Chat & Voice',
        body: 'Reply naturally in English, Sinhala, or Tamil with intelligent context memory, voice note handling, and instant command responses.',
        tag: 'Multilingual AI',
      },
      {
        icon: 'call',
        title: 'Auto Call & Full-Screen Video',
        body: 'Automatically answer incoming WhatsApp voice and video calls with crisp vertical full-screen video playback and customizable greeting audio.',
        tag: 'Full-Screen 9:16',
      },
      {
        icon: 'media',
        title: 'Fast HD Media Studio',
        body: 'Download songs, HD videos, reels, statuses, and create custom stickers directly inside WhatsApp chats in seconds.',
        tag: 'HD Downloads',
      },
      {
        icon: 'shield',
        title: 'Privacy Shield & Safety',
        body: 'Built-in Anti-Delete, Anti-Edit, and View-Once protection alongside isolated per-user session storage so your account stays strictly yours.',
        tag: 'Isolated Sessions',
      },
      {
        icon: 'brand',
        title: 'Custom Branding & Groups',
        body: 'Change your bot name, custom logo, prefix, menu style, and manage group moderation rules cleanly from organized Settings categories.',
        tag: 'Full Control',
      },
    ],
    highlights: [
      { label: 'Pairing Methods', value: '8-Digit Code & QR' },
      { label: 'Languages Supported', value: 'EN · සිංහල · தமிழ்' },
      { label: 'Session Storage', value: 'Private & Isolated' },
      { label: 'Bot Availability', value: '24/7 Cloud Uptime' },
    ],
    consentKicker: 'Transparency & Consent',
    consentTitle: 'Terms, Privacy & Cookie Notice',
    consentSubtitle:
      'Before creating an account and pairing your WhatsApp device, please review how YASHI HALLS handles your session, settings, and browser cookies.',
    policyCards: [
      {
        title: 'Terms of Service',
        body: 'Use your bot responsibly in line with WhatsApp guidelines. Do not send spam, harassment, or unauthorized bulk messages.',
      },
      {
        title: 'Session Privacy',
        body: 'Your pairing credentials and bot preferences are isolated per account. You can unlink or pause your bot at any time from the dashboard.',
      },
      {
        title: 'Cookie Usage',
        body: 'Essential cookies and local storage remember your selected language, theme appearance, consent status, and secure sign-in session.',
      },
    ],
    checkboxLabel:
      'I have read, understood, and agree to the Terms of Service, Privacy Policy, and Cookie Policy.',
    checkboxHint: 'Tick the box above to confirm you understand how the platform works before signing up.',
    checkboxAccepted: 'Thank you — your agreement has been saved for this browser.',
    signupTermsRequired:
      'Please tick the "I have read and agree" box to confirm the Terms & Privacy Policy before creating an account.',
    signupTermsLabel: 'I have read and agree to the Terms, Privacy & Cookie Policy.',
    cookieTitle: 'We use cookies',
    cookieBody:
      'We use essential cookies to save your language, theme style, and login session for a smooth experience.',
    cookieAccept: 'Accept Cookies',
    cookieDecline: 'Decline',
  },
  si: {
    navDetails: 'විස්තර',
    heroSecondaryDetails: 'බොට්ගේ සම්පූර්ණ විස්තර බලන්න',
    detailsKicker: 'සම්පූර්ණ වෙබ් අඩවි හා බොට් විස්තර',
    detailsTitle: 'YASHI HALLS තුළ ඇති සියලුම දේ',
    detailsSubtitle:
      'ඔබේ WhatsApp බොට් එක පැය 24 පුරා වැඩ කරන ආකාරය, චැට් ආරක්ෂාව, ඇමතුම් පහසුකම් සහ වෙබ්සයිට් සෙටින්ග්ස් පිළිබඳ සම්පූර්ණ විස්තර මෙහි දැක්වේ.',
    detailItems: [
      {
        icon: 'cloud',
        title: 'පැය 24/7 Cloud Hosting',
        body: 'ඔබේ දුරකථනය off කළත් බොට් එක Cloud එකේ නොකඩවා ක්‍රියාත්මක වේ. ස්වයංක්‍රීයව නැවත සම්බන්ධ වීමේ ආරක්ෂාවද ඇතුළත් වේ.',
        tag: 'Always Online',
      },
      {
        icon: 'ai',
        title: 'Smart AI චැට් සහ Voice',
        body: 'සිංහල, English සහ தமிழ் භාෂාවලින් ස්වභාවිකව පිළිතුරු දීම, Voice note තේරුම් ගැනීම සහ ඉක්මන් කමාන්ඩ් ප්‍රතිචාර.',
        tag: 'AI සහායකයා',
      },
      {
        icon: 'call',
        title: 'Auto Call & Full-Screen වීඩියෝ',
        body: 'එන WhatsApp Voice හා Video කෝල්වලට ස්වයංක්‍රීයව පිළිතුරු දෙමින් Full-Screen වීඩියෝ දර්ශනය සහ ඔබ කැමති හඬ පණිවිඩ වාදනය කරයි.',
        tag: 'Full-Screen 9:16',
      },
      {
        icon: 'media',
        title: 'වේගවත් HD Media ඩවුන්ලෝඩර්',
        body: 'සින්දු, HD වීඩියෝ, Reels, Status සහ ස්ටිකර් තත්පර කිහිපයකින් WhatsApp චැට් එක ඇතුළෙම ලබාගන්න.',
        tag: 'HD Downloads',
      },
      {
        icon: 'shield',
        title: 'පෞද්ගලිකත්ව ආරක්ෂාව',
        body: 'Anti-Delete, Anti-Edit, View-Once ආරක්ෂාව සමඟ ඔබේ WhatsApp session එක වෙනමම ආරක්ෂිතව ගබඩා වේ.',
        tag: 'ආරක්ෂිතයි',
      },
      {
        icon: 'brand',
        title: 'බොට් ලෝගෝ, නම සහ ගෲප් පාලනය',
        body: 'පිළිවෙලට වෙන් කළ Settings කොටසින් බොට්ගේ ලෝගෝ එක, නම, prefix, menu style සහ ගෲප් නීති පහසුවෙන් වෙනස් කරන්න.',
        tag: 'පූර්ණ පාලනය',
      },
    ],
    highlights: [
      { label: 'සම්බන්ධ කරන ක්‍රම', value: '8-Digit Code & QR' },
      { label: 'සහාය දක්වන භාෂා', value: 'EN · සිංහල · தமிழ்' },
      { label: 'Session ආරක්ෂාව', value: 'වෙනමම ආරක්ෂිතයි' },
      { label: 'බොට් ක්‍රියාකාරීත්වය', value: '24/7 Cloud Uptime' },
    ],
    consentKicker: 'නීතිරීති සහ එකඟතාවය',
    consentTitle: 'කොන්දේසි, පෞද්ගලිකත්වය සහ කුකීස්',
    consentSubtitle:
      'ගිණුමක් සාදා ඔබේ WhatsApp බොට් එක සම්බන්ධ කිරීමට පෙර පහත විස්තර කියවා ඔබ තේරුම් ගත් බව තහවුරු කරන්න.',
    policyCards: [
      {
        title: 'සේවා කොන්දේසි',
        body: 'WhatsApp නීතිවලට අනුකූලව වගකීමෙන් බොට් එක භාවිතා කරන්න. අනවසර Spam පණිවිඩ යැවීමෙන් වළකින්න.',
      },
      {
        title: 'Session පෞද්ගලිකත්වය',
        body: 'ඔබේ Pairing දත්ත සහ සෙටින්ග්ස් ඔබේ ගිණුමටම පමණක් සීමා වේ. ඕනෑම වේලාවක බොට් එක ඉවත් කිරීමේ හෝ නතර කිරීමේ හැකියාව ඇත.',
      },
      {
        title: 'කුකීස් භාවිතය',
        body: 'ඔබ තෝරාගත් භාෂාව, Theme වර්ණය, එකඟතාවය සහ ආරක්ෂිත පිවිසුම මතක තබා ගැනීමට අත්‍යවශ්‍ය Cookies භාවිතා වේ.',
      },
    ],
    checkboxLabel:
      'මම ඉහත සේවා කොන්දේසි, පෞද්ගලිකත්ව ප්‍රතිපත්තිය සහ කුකීස් ප්‍රතිපත්තිය කියවා තේරුම් ගත් අතර ඊට එකඟ වෙමි.',
    checkboxHint: 'ගිණුම සෑදීමට පෙර ඔබ විස්තර කියවා එකඟ වන බව තහවුරු කිරීමට ඉහත කොටුව සලකුණු කරන්න.',
    checkboxAccepted: 'ස්තූතියි — ඔබේ එකඟතාවය සාර්ථකව සුරැකුණා.',
    signupTermsRequired:
      'ගිණුම සෑදීමට පෙර කොන්දේසි හා පෞද්ගලිකත්ව ප්‍රතිපත්තියට එකඟ වන "I have read and agree" කොටුව සලකුණු කරන්න.',
    signupTermsLabel: 'සේවා කොන්දේසි, පෞද්ගලිකත්ව සහ කුකීස් ප්‍රතිපත්තිය කියවා එකඟ වෙමි.',
    cookieTitle: 'කුකීස් (Cookies) භාවිතය',
    cookieBody:
      'ඔබේ භාෂාව, Theme පෙනුම සහ ආරක්ෂිත පිවිසුම මතක තබා ගැනීමට අපි අත්‍යවශ්‍ය Cookies භාවිතා කරමු.',
    cookieAccept: 'Accept Cookies',
    cookieDecline: 'ප්‍රතික්ෂේප කරන්න',
  },
  ta: {
    navDetails: 'விவரங்கள்',
    heroSecondaryDetails: 'பாட் முழு விவரங்களை பார்க்க',
    detailsKicker: 'முழு தள வழிகாட்டி',
    detailsTitle: 'YASHI HALLS இல் உள்ள அனைத்தும்',
    detailsSubtitle:
      'உங்கள் WhatsApp பாட் 24/7 இயங்கும் விதம், பாதுகாப்பு, ஆட்டோ கால் மற்றும் அமைப்புகள் பற்றிய முழுமையான விவரங்கள்.',
    detailItems: [
      {
        icon: 'cloud',
        title: '24/7 கிளவுட் ஹோஸ்டிங்',
        body: 'உங்கள் போன் ஆஃப் ஆனாலும் பாட் கிளவுட்டில் தொடர்ந்து இயங்கும். தானியங்கி ரீ-கனெக்ட் பாதுகாப்புடன்.',
        tag: 'எப்போதும் ஆன்லைன்',
      },
      {
        icon: 'ai',
        title: 'ஸ்மார்ட் AI & வாய்ஸ்',
        body: 'தமிழ், சிங்களம், ஆங்கிலத்தில் இயற்கையான பதில்கள், வாய்ஸ் நோட் புரிதல் மற்றும் உடனடி கமாண்ட் வசதி.',
        tag: 'பல மொழி AI',
      },
      {
        icon: 'call',
        title: 'ஆட்டோ கால் & ஃபுல்-ஸ்கிரீன் வீடியோ',
        body: 'வரும் WhatsApp அழைப்புகளுக்கு தானாக பதிலளித்து ஃபுல்-ஸ்கிரீன் வீடியோ மற்றும் உங்கள் ஆடியோவை இயக்கும்.',
        tag: 'Full-Screen 9:16',
      },
      {
        icon: 'media',
        title: 'வேகமான HD மீடியா டவுன்லோடர்',
        body: 'பாடல்கள், HD வீடியோக்கள், ரீல்ஸ், ஸ்டேட்டஸ் மற்றும் ஸ்டிக்கர்களை நொடிகளில் சாட்டிலேயே பெறுங்கள்.',
        tag: 'HD Downloads',
      },
      {
        icon: 'shield',
        title: 'தனியுரிமை பாதுகாப்பு',
        body: 'Anti-Delete, Anti-Edit, View-Once பாதுகாப்புடன் ஒவ்வொரு பயனருக்கும் தனித்தனி பாதுகாப்பான செஷன்.',
        tag: 'பாதுகாப்பானது',
      },
      {
        icon: 'brand',
        title: 'பாட் லோகோ & குழு கட்டுப்பாடு',
        body: 'பாட் பெயர், லோகோ, prefix, menu style மற்றும் குழு விதிகளை ஒழுங்கமைக்கப்பட்ட Settings இல் மாற்றலாம்.',
        tag: 'முழு கட்டுப்பாடு',
      },
    ],
    highlights: [
      { label: 'இணைக்கும் முறை', value: '8-Digit Code & QR' },
      { label: 'மொழிகள்', value: 'EN · සිංහල · தமிழ்' },
      { label: 'செஷன் பாதுகாப்பு', value: 'தனித்தனி பாதுகாப்பு' },
      { label: 'இயக்க நேரம்', value: '24/7 Cloud Uptime' },
    ],
    consentKicker: 'ஒப்புதல் & விதிகள்',
    consentTitle: 'விதிமுறைகள், தனியுரிமை & குக்கீஸ்',
    consentSubtitle:
      'கணக்கு உருவாக்கி WhatsApp பாட்டை இணைப்பதற்கு முன் கீழே உள்ள தகவல்களைப் படித்து உறுதிப்படுத்தவும்.',
    policyCards: [
      {
        title: 'சேவை விதிமுறைகள்',
        body: 'WhatsApp விதிகளுக்கு உட்பட்டு பொறுப்புடன் பயன்படுத்தவும். ஸ்பேம் செய்திகள் அனுப்புவதை தவிர்க்கவும்.',
      },
      {
        title: 'செஷன் தனியுரிமை',
        body: 'உங்கள் Pairing தரவு மற்றும் அமைப்புகள் உங்கள் கணக்கிற்கு மட்டுமே சொந்தமானது. எப்போது வேண்டுமானாலும் துண்டிக்கலாம்.',
      },
      {
        title: 'குக்கீஸ் பயன்பாடு',
        body: 'மொழி, தீம் வண்ணம், ஒப்புதல் நிலை மற்றும் பாதுகாப்பான உள்நுழைவை சேமிக்க அவசியமான Cookies பயன்படுகின்றன.',
      },
    ],
    checkboxLabel:
      'நான் சேவை விதிமுறைகள், தனியுரிமைக் கொள்கை மற்றும் குக்கீஸ் கொள்கையைப் படித்து புரிந்துகொண்டு ஏற்றுக்கொள்கிறேன்.',
    checkboxHint: 'கணக்கு உருவாக்கும் முன் புரிந்துகொண்டதை உறுதிப்படுத்த மேலே உள்ள பெட்டியைத் தேர்ந்தெடுக்கவும்.',
    checkboxAccepted: 'நன்றி — உங்கள் ஒப்புதல் சேமிக்கப்பட்டது.',
    signupTermsRequired:
      'கணக்கு உருவாக்கும் முன் விதிமுறைகளுக்கு ஒப்புக்கொள்ளும் பெட்டியைத் தேர்ந்தெடுக்கவும்.',
    signupTermsLabel: 'விதிமுறைகள், தனியுரிமை மற்றும் குக்கீஸ் கொள்கையைப் படித்து ஏற்றுக்கொள்கிறேன்.',
    cookieTitle: 'குக்கீஸ் (Cookies) பயன்பாடு',
    cookieBody:
      'உங்கள் மொழி, தீம் மற்றும் உள்நுழைவு செஷனை சேமிக்க அவசியமான Cookies பயன்படுத்துகிறோம்.',
    cookieAccept: 'Accept Cookies',
    cookieDecline: 'நிராகரி',
  },
};

const renderDetailIcon = (icon: DetailIconKey) => {
  switch (icon) {
    case 'cloud':
      return <Cloud className="w-5 h-5" />;
    case 'ai':
      return <Cpu className="w-5 h-5" />;
    case 'call':
      return <PhoneCall className="w-5 h-5" />;
    case 'media':
      return <Download className="w-5 h-5" />;
    case 'shield':
      return <LockKeyhole className="w-5 h-5" />;
    case 'brand':
      return <Palette className="w-5 h-5" />;
  }
};

const BrandLogo: React.FC<{ sizeClass?: string }> = ({ sizeClass = 'w-8 h-8' }) => {
  const [imgFailed, setImgFailed] = useState(false);
  return (
    <div
      className={`${sizeClass} rounded-full overflow-hidden border border-pink-200 bg-white shadow-sm shrink-0 flex items-center justify-center`}
    >
      {!imgFailed ? (
        <img
          src={APP_CONFIG.logoUrl}
          alt="YASHI HALLS"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <span className="text-xs font-bold text-[#d81b76]">YH</span>
      )}
    </div>
  );
};

const ResilientPhoto: React.FC<{
  src: string;
  alt: string;
  fallbackIcon: React.ReactNode;
  className?: string;
}> = ({ src, alt, fallbackIcon, className = '' }) => {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-pink-100 via-white to-violet-100 ${className}`}
      >
        <div className="text-[#d81b76]/70">{fallbackIcon}</div>
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

export const AuthScreen: React.FC = () => {
  const { loginWithGoogle, loginWithEmail, signupWithEmail, isAuthLoading } = useApp();
  const { lang, t } = useLanguage();
  const extras = WELCOME_EXTRAS[lang] || WELCOME_EXTRAS.en;
  const pageLabels = (SITE_PAGES_CONTENT[lang] || SITE_PAGES_CONTENT.en).nav;

  const isPublicPageId = (val: string | null): val is PublicPageId =>
    val === 'privacy' || val === 'terms' || val === 'about' || val === 'contact' || val === 'guides';

  const readInitialRoute = (): {
    page: 'landing' | 'auth' | PublicPageId;
    mode: 'signin' | 'signup';
    guideSlug: string | null;
  } => {
    if (typeof window === 'undefined') return { page: 'landing', mode: 'signin', guideSlug: null };
    const sp = new URLSearchParams(window.location.search);
    const p = sp.get('page');
    if (isPublicPageId(p)) {
      return { page: p, mode: 'signin', guideSlug: sp.get('post') };
    }
    const v = sp.get('view');
    if (v === 'signup') return { page: 'auth', mode: 'signup', guideSlug: null };
    if (v === 'signin' || v === 'login') return { page: 'auth', mode: 'signin', guideSlug: null };
    return { page: 'landing', mode: 'signin', guideSlug: null };
  };

  const initialRoute = readInitialRoute();
  const [pageView, setPageView] = useState<'landing' | 'auth' | PublicPageId>(initialRoute.page);
  const [tab, setTab] = useState<'signin' | 'signup'>(initialRoute.mode);
  const [guideSlug, setGuideSlug] = useState<string | null>(initialRoute.guideSlug);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Sync browser Back / Forward buttons
  useEffect(() => {
    const onPopState = () => {
      const next = readInitialRoute();
      setPageView(next.page);
      setTab(next.mode);
      setGuideSlug(next.guideSlug);
      setAuthError(null);
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Sign In inputs
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Sign Up inputs
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [copiedDomain, setCopiedDomain] = useState(false);
  const currentHostname = typeof window !== 'undefined' ? window.location.hostname : '';

  // Persisted Terms ("I have read and agree") & Cookie Consent
  const [hasAcceptedTerms, setHasAcceptedTerms] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.localStorage.getItem(TERMS_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [cookieConsent, setCookieConsent] = useState<'accepted' | 'declined' | null>(() => {
    if (typeof window === 'undefined') return null;
    try {
      const saved = window.localStorage.getItem(COOKIE_STORAGE_KEY);
      if (saved === 'accepted' || saved === 'declined') return saved;
    } catch {}
    return null;
  });

  const handleToggleTerms = (checked: boolean) => {
    soundFX.playClick();
    setHasAcceptedTerms(checked);
    try {
      window.localStorage.setItem(TERMS_STORAGE_KEY, checked ? 'true' : 'false');
    } catch {}
    if (checked && authError === extras.signupTermsRequired) {
      setAuthError(null);
    }
  };

  const handleCookieChoice = (choice: 'accepted' | 'declined') => {
    soundFX.playClick();
    setCookieConsent(choice);
    try {
      window.localStorage.setItem(COOKIE_STORAGE_KEY, choice);
    } catch {}
  };

  const openAuthPage = (mode: 'signin' | 'signup') => {
    soundFX.playClick();
    setTab(mode);
    setAuthError(null);
    setGuideSlug(null);
    setPageView('auth');
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete('page');
      url.searchParams.delete('post');
      url.searchParams.set('view', mode);
      url.hash = '';
      window.history.pushState({ view: mode }, '', url.toString());
    } catch {}
    window.scrollTo({ top: 0 });
  };

  const openInfoPage = (page: PublicPageId, slug: string | null = null) => {
    soundFX.playClick();
    setAuthError(null);
    setGuideSlug(slug);
    setPageView(page);
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete('view');
      url.searchParams.set('page', page);
      if (page === 'guides' && slug) {
        url.searchParams.set('post', slug);
      } else {
        url.searchParams.delete('post');
      }
      url.hash = '';
      window.history.pushState({ page, post: slug }, '', url.toString());
    } catch {}
    window.scrollTo({ top: 0 });
  };

  const switchAuthTab = (mode: 'signin' | 'signup') => {
    soundFX.playClick();
    setTab(mode);
    setAuthError(null);
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('view', mode);
      window.history.replaceState({ view: mode }, '', url.toString());
    } catch {}
  };

  const backToHome = () => {
    soundFX.playClick();
    setAuthError(null);
    setGuideSlug(null);
    setPageView('landing');
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete('view');
      url.searchParams.delete('page');
      url.searchParams.delete('post');
      url.hash = '';
      window.history.pushState({ view: 'landing' }, '', url.toString());
    } catch {}
    window.scrollTo({ top: 0 });
  };

  const jumpToAuth = openAuthPage;

  const handleGoogleAuth = async () => {
    soundFX.playClick();
    setIsSubmitting(true);
    setAuthError(null);

    try {
      await loginWithGoogle();
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code || '';
      const msg = (err as { message?: string })?.message || '';

      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        setAuthError('Google Sign-In popup was closed before completing. Please try again or use Email Sign-In below.');
      } else if (code === 'auth/popup-blocked') {
        setAuthError('Google Sign-In popup was blocked by your browser. Please allow popups for this site or use Email Sign-In below.');
      } else if (code === 'auth/unauthorized-domain' || msg.includes('unauthorized-domain')) {
        setAuthError(`This preview domain (${currentHostname}) is not yet whitelisted in Firebase Authorized Domains. You can sign in using your Email & Password below, or add this domain in Firebase Console.`);
      } else {
        setAuthError(msg || 'Google Sign-In failed. Please try again or use your Email Address below.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    soundFX.playClick();
    setIsSubmitting(true);
    setAuthError(null);
    try {
      const emailToUse = loginEmail.trim();
      if (!emailToUse || !loginPassword) {
        setAuthError('Please enter your email address and password.');
        return;
      }
      const ok = await loginWithEmail(emailToUse, loginPassword);
      if (!ok) {
        setAuthError('Invalid email or password. Please try again or create a new account.');
      }
    } catch (err: unknown) {
      setAuthError((err as { message?: string })?.message || 'Sign-in failed. Please check your credentials.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    soundFX.playClick();
    if (!hasAcceptedTerms) {
      setAuthError(extras.signupTermsRequired);
      return;
    }
    setIsSubmitting(true);
    setAuthError(null);
    try {
      const ok = await signupWithEmail(signupName, signupEmail, signupPassword);
      if (!ok) {
        setAuthError('Registration failed. Please check your inputs.');
      }
    } catch (err: unknown) {
      setAuthError((err as { message?: string })?.message || 'Registration failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isAuthLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#fdebf3] via-[#f7eefc] to-[#ece7ff] text-[#241428] flex flex-col justify-center items-center px-4">
        <div className="flex flex-col items-center gap-4">
          <BrandLogo sizeClass="w-12 h-12" />
          <RefreshCw className="w-5 h-5 text-[#d81b76] animate-spin" />
          <p className="text-sm text-[#5c4964]">{t.checkingSession}</p>
        </div>
      </div>
    );
  }

  const faqItems = [
    { q: t.faq1Q, a: t.faq1A },
    { q: t.faq2Q, a: t.faq2A },
    { q: t.faq3Q, a: t.faq3A },
    { q: t.faq4Q, a: t.faq4A },
  ];

  if (
    pageView === 'privacy' ||
    pageView === 'terms' ||
    pageView === 'about' ||
    pageView === 'contact' ||
    pageView === 'guides'
  ) {
    return (
      <PublicInfoPages
        page={pageView}
        activeGuideSlug={guideSlug}
        onNavigatePage={openInfoPage}
        onBackHome={backToHome}
        onOpenAuth={openAuthPage}
      />
    );
  }

  if (pageView === 'auth') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#fdebf3] via-[#f8effc] to-[#ebe6ff] text-[#241428] flex flex-col selection:bg-pink-200 selection:text-[#241428]">
        {/* Top bar for dedicated Auth page */}
        <header className="sticky top-0 z-40 w-full bg-[#fff5f9]/85 backdrop-blur-md border-b border-pink-200/70">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={backToHome}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-pink-50 border border-pink-200/90 text-xs sm:text-sm font-semibold text-[#5c4964] hover:text-[#d81b76] shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back</span>
              </button>
              <button
                type="button"
                onClick={backToHome}
                className="flex items-center gap-2 text-base font-bold tracking-tight text-[#241428] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <BrandLogo sizeClass="w-8 h-8" />
                <span>
                  YASHI <span className="text-[#d81b76]">HALLS</span>
                </span>
              </button>
            </div>

            <LanguageSwitcher compact variant="light" />
          </div>
        </header>

        {/* Centered Dedicated Sign In / Create Account Page */}
        <main className="flex-1 flex flex-col items-center justify-center px-4 py-10 sm:py-14">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="w-full max-w-md space-y-6"
          >
            <div className="text-center space-y-2.5">
              <div className="flex justify-center">
                <BrandLogo sizeClass="w-14 h-14" />
              </div>
              <p className="text-xs font-semibold text-[#d81b76]">{t.authKicker}</p>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#241428]">
                {tab === 'signup' ? t.authTabSignUp : t.authTabSignIn}
              </h1>
              <p className="text-sm text-[#5c4964] leading-relaxed">{t.authSubtitle}</p>
            </div>

            <div className="rounded-3xl bg-white border border-pink-200/80 shadow-[0_18px_48px_rgba(192,38,211,0.12)] p-6 sm:p-8 space-y-5">
              {/* Google Login */}
              <button
                type="button"
                onClick={handleGoogleAuth}
                disabled={isSubmitting}
                className="w-full py-3 px-4 rounded-xl bg-[#fdf7fb] hover:bg-pink-50 border border-pink-200 text-[#241428] font-semibold text-sm flex items-center justify-center gap-3 transition-colors disabled:opacity-60 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <RefreshCw className="w-4 h-4 text-[#d81b76] animate-spin" />
                    <span>{t.authConnecting}</span>
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z" />
                      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z" />
                      <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z" />
                      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z" />
                    </svg>
                    <span>{t.authGoogle}</span>
                  </>
                )}
              </button>

              <div className="flex items-center gap-3 text-xs text-[#8a7594]">
                <span className="flex-1 h-px bg-pink-100" />
                <span>{t.authDivider}</span>
                <span className="flex-1 h-px bg-pink-100" />
              </div>

              {/* Tab Switcher */}
              <div className="grid grid-cols-2 gap-1 p-1 bg-[#f9eef7] rounded-xl border border-pink-200/60">
                <button
                  type="button"
                  onClick={() => switchAuthTab('signin')}
                  className={`py-2 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    tab === 'signin'
                      ? 'bg-gradient-to-r from-[#ec4899] to-[#a855f7] text-white shadow-sm'
                      : 'text-[#5c4964] hover:text-[#241428]'
                  }`}
                >
                  {t.authTabSignIn}
                </button>
                <button
                  type="button"
                  onClick={() => switchAuthTab('signup')}
                  className={`py-2 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    tab === 'signup'
                      ? 'bg-gradient-to-r from-[#ec4899] to-[#a855f7] text-white shadow-sm'
                      : 'text-[#5c4964] hover:text-[#241428]'
                  }`}
                >
                  {t.authTabSignUp}
                </button>
              </div>

              {/* Auth Error Banner */}
              {authError && (
                <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 space-y-3 text-xs text-rose-800">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
                    <div className="leading-relaxed">{authError}</div>
                  </div>

                  {authError.includes('Authorized Domains') && currentHostname && (
                    <div className="pt-2 border-t border-rose-200 space-y-2">
                      <div className="text-rose-900">
                        Add this domain under Firebase Console <b>Authorized domains</b>:
                      </div>
                      <div className="flex items-center gap-2 bg-white p-2 rounded-lg border border-rose-200">
                        <code className="text-[11px] font-mono text-[#c8186c] flex-1 truncate select-all">
                          {currentHostname}
                        </code>
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard.writeText(currentHostname);
                            setCopiedDomain(true);
                            setTimeout(() => setCopiedDomain(false), 2000);
                          }}
                          className="px-2.5 py-1 rounded bg-pink-50 hover:bg-pink-100 text-[#c8186c] text-[11px] font-medium flex items-center gap-1 cursor-pointer"
                        >
                          {copiedDomain ? (
                            <Check className="w-3 h-3 text-[#d81b76]" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                          <span>{copiedDomain ? 'Copied' : 'Copy'}</span>
                        </button>
                      </div>
                      <a
                        href={`https://console.firebase.google.com/project/${firebaseConfig.projectId}/authentication/settings`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[11px] text-[#d81b76] hover:text-[#b1145e] underline"
                      >
                        <span>Open Firebase Console Settings</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  )}
                </div>
              )}

              {/* Form */}
              <AnimatePresence mode="wait">
                {tab === 'signin' ? (
                  <motion.form
                    key="signin"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.16 }}
                    onSubmit={handleSignIn}
                    className="space-y-4"
                  >
                    <div>
                      <label className="block text-xs font-semibold text-[#47354e] mb-1.5">
                        {t.authEmail}
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-[#d81b76]/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="email"
                          value={loginEmail}
                          onChange={(e) => setLoginEmail(e.target.value)}
                          placeholder="you@example.com"
                          required
                          className="w-full bg-[#fdf9fc] border border-pink-200/80 rounded-xl pl-10 pr-3.5 py-2.5 text-sm text-[#241428] placeholder-[#9e89a6] focus:outline-none focus:border-[#d81b76] focus:ring-2 focus:ring-pink-200/60"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#47354e] mb-1.5">
                        {t.authPassword}
                      </label>
                      <div className="relative">
                        <Lock className="w-4 h-4 text-[#d81b76]/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="password"
                          value={loginPassword}
                          onChange={(e) => setLoginPassword(e.target.value)}
                          placeholder="••••••••"
                          required
                          className="w-full bg-[#fdf9fc] border border-pink-200/80 rounded-xl pl-10 pr-3.5 py-2.5 text-sm text-[#241428] placeholder-[#9e89a6] focus:outline-none focus:border-[#d81b76] focus:ring-2 focus:ring-pink-200/60"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-[#ec4899] via-[#c026d3] to-[#9333ea] hover:from-[#db2777] hover:to-[#7e22ce] text-white font-semibold text-sm shadow-[0_8px_20px_rgba(192,38,211,0.24)] transition-all flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          <span>{t.authSigningIn}</span>
                        </>
                      ) : (
                        <>
                          <span>{t.authSubmitSignIn}</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.form
                    key="signup"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.16 }}
                    onSubmit={handleSignUp}
                    className="space-y-4"
                  >
                    <div>
                      <label className="block text-xs font-semibold text-[#47354e] mb-1.5">
                        {t.authFullName}
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-[#d81b76]/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={signupName}
                          onChange={(e) => setSignupName(e.target.value)}
                          placeholder="Your full name"
                          required
                          className="w-full bg-[#fdf9fc] border border-pink-200/80 rounded-xl pl-10 pr-3.5 py-2.5 text-sm text-[#241428] placeholder-[#9e89a6] focus:outline-none focus:border-[#d81b76] focus:ring-2 focus:ring-pink-200/60"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#47354e] mb-1.5">
                        {t.authEmail}
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-[#d81b76]/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="email"
                          value={signupEmail}
                          onChange={(e) => setSignupEmail(e.target.value)}
                          placeholder="you@example.com"
                          required
                          className="w-full bg-[#fdf9fc] border border-pink-200/80 rounded-xl pl-10 pr-3.5 py-2.5 text-sm text-[#241428] placeholder-[#9e89a6] focus:outline-none focus:border-[#d81b76] focus:ring-2 focus:ring-pink-200/60"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#47354e] mb-1.5">
                        {t.authPasswordHint}
                      </label>
                      <div className="relative">
                        <Lock className="w-4 h-4 text-[#d81b76]/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="password"
                          value={signupPassword}
                          onChange={(e) => setSignupPassword(e.target.value)}
                          placeholder="••••••••"
                          required
                          minLength={6}
                          className="w-full bg-[#fdf9fc] border border-pink-200/80 rounded-xl pl-10 pr-3.5 py-2.5 text-sm text-[#241428] placeholder-[#9e89a6] focus:outline-none focus:border-[#d81b76] focus:ring-2 focus:ring-pink-200/60"
                        />
                      </div>
                    </div>

                    <p className="text-xs font-medium text-[#d81b76]">{t.authBonusNote}</p>

                    {/* I have read and agree checkbox */}
                    <label className="flex items-start gap-2.5 p-3 rounded-xl bg-[#fdf7fb] border border-pink-200/90 hover:border-pink-300 transition-colors cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={hasAcceptedTerms}
                        onChange={(e) => handleToggleTerms(e.target.checked)}
                        className="mt-0.5 w-4 h-4 rounded accent-[#d81b76] cursor-pointer shrink-0"
                      />
                      <span className="text-xs leading-relaxed text-[#47354e]">
                        {extras.signupTermsLabel}
                      </span>
                    </label>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-[#ec4899] via-[#c026d3] to-[#9333ea] hover:from-[#db2777] hover:to-[#7e22ce] text-white font-semibold text-sm shadow-[0_8px_20px_rgba(192,38,211,0.24)] transition-all flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          <span>{t.authCreating}</span>
                        </>
                      ) : (
                        <>
                          <span>{t.authSubmitSignUp}</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>

              <p className="text-xs text-[#7c6785] pt-3 border-t border-pink-100 text-center">
                {t.authFooterNote}
              </p>
            </div>

            {/* Support Links below card */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <a
                href={APP_CONFIG.whatsappChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/90 hover:bg-pink-50 border border-pink-200/80 text-xs font-medium text-[#5c4964] hover:text-[#d81b76] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#d81b76]" />
                <span>{t.authChannelBtn}</span>
              </a>
              <a
                href={`https://wa.me/${APP_CONFIG.ownerNumberFull}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/90 hover:bg-pink-50 border border-pink-200/80 text-xs font-medium text-[#5c4964] hover:text-[#9333ea] transition-colors"
              >
                <PhoneCall className="w-3.5 h-3.5 text-[#9333ea]" />
                <span>{t.authOwnerBtn}</span>
              </a>
            </div>
          </motion.div>
        </main>

        <footer className="py-5 px-4 flex flex-col items-center gap-2.5 text-center text-xs text-[#8a7594]">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[#5c4964]">
            <button type="button" onClick={() => openInfoPage('guides')} className="hover:text-[#d81b76] cursor-pointer">
              {pageLabels.guides}
            </button>
            <button type="button" onClick={() => openInfoPage('about')} className="hover:text-[#d81b76] cursor-pointer">
              {pageLabels.about}
            </button>
            <button type="button" onClick={() => openInfoPage('privacy')} className="hover:text-[#d81b76] cursor-pointer">
              {pageLabels.privacy}
            </button>
            <button type="button" onClick={() => openInfoPage('terms')} className="hover:text-[#d81b76] cursor-pointer">
              {pageLabels.terms}
            </button>
            <button type="button" onClick={() => openInfoPage('contact')} className="hover:text-[#d81b76] cursor-pointer">
              {pageLabels.contact}
            </button>
          </div>
          <p>© {new Date().getFullYear()} YASHI HALLS. {t.footerRights}</p>
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-gradient-to-b from-[#fdebf3] via-[#f8effc] to-[#ebe6ff] text-[#241428] flex flex-col selection:bg-pink-200 selection:text-[#241428]">
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 w-full bg-[#fff5f9]/85 backdrop-blur-md border-b border-pink-200/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand mark & single-line wordmark */}
          <a
            href="#top"
            className="flex items-center gap-2.5 text-base font-bold tracking-tight text-[#241428] whitespace-nowrap shrink-0"
          >
            <BrandLogo sizeClass="w-8 h-8" />
            <span>
              YASHI <span className="text-[#d81b76]">HALLS</span>
            </span>
          </a>

          {/* Zone 2: concise single-line nav links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#5c4964]">
            <a
              href="#features"
              className="hover:text-[#d81b76] transition-colors whitespace-nowrap shrink-0"
            >
              {t.navFeatures}
            </a>
            <a
              href="#details"
              className="hover:text-[#d81b76] transition-colors whitespace-nowrap shrink-0"
            >
              {extras.navDetails}
            </a>
            <button
              type="button"
              onClick={() => openInfoPage('guides')}
              className="hover:text-[#d81b76] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {pageLabels.guides}
            </button>
            <button
              type="button"
              onClick={() => openInfoPage('about')}
              className="hover:text-[#d81b76] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {pageLabels.about}
            </button>
            <button
              type="button"
              onClick={() => openInfoPage('contact')}
              className="hover:text-[#d81b76] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {pageLabels.contact}
            </button>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => jumpToAuth('signin')}
              className="px-4 py-2 rounded-xl bg-white hover:bg-pink-50 border border-pink-300/90 text-[#c8186c] text-sm font-semibold shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.navSignIn}
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero Section */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-10 sm:pt-16 sm:pb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Copy Column */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, ease: SLIDE_EASE }}
              className="lg:col-span-6 flex flex-col justify-center space-y-6"
            >
              <div className="space-y-4">
                <p className="text-xs sm:text-sm font-semibold text-[#d81b76]">
                  {t.heroKicker}
                </p>
                <h1 className="text-[clamp(2rem,4vw,3.4rem)] font-bold leading-[1.12] tracking-tight text-[#241428]">
                  {t.heroTitle}
                </h1>
                <p className="text-[15px] sm:text-base leading-relaxed text-[#5c4964] max-w-xl">
                  {t.heroSubtitle}
                </p>
              </div>

              {/* Language selector inside Hero */}
              <div className="pt-1">
                <LanguageSwitcher variant="light" />
              </div>

              {/* Single primary CTA + quiet text link */}
              <div className="flex flex-wrap items-center gap-5 pt-1">
                <button
                  type="button"
                  onClick={() => jumpToAuth('signup')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#ec4899] via-[#c026d3] to-[#9333ea] hover:from-[#db2777] hover:to-[#7e22ce] text-white text-sm font-semibold shadow-[0_8px_22px_rgba(192,38,211,0.28)] transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{t.heroPrimaryCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="#details"
                  className="text-sm font-semibold text-[#5c4964] hover:text-[#d81b76] underline underline-offset-4 decoration-pink-300 hover:decoration-[#d81b76] transition-colors whitespace-nowrap shrink-0"
                >
                  {extras.heroSecondaryDetails}
                </a>
              </div>
            </motion.div>

            {/* Right Visual Showcase Column */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: SLIDE_EASE }}
              className="lg:col-span-6"
            >
              <div className="relative h-full min-h-[260px] sm:min-h-[340px] lg:min-h-[420px] rounded-3xl overflow-hidden border border-pink-200/80 bg-white shadow-[0_14px_40px_rgba(192,38,211,0.12)]">
                <ResilientPhoto
                  src={HERO_IMG}
                  alt={t.heroImageAlt}
                  fallbackIcon={<MessageCircle className="w-16 h-16" />}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2a1026]/80 via-[#2a1026]/10 to-transparent pointer-events-none" />
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <BrandLogo sizeClass="w-9 h-9" />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-white truncate">YASHI HALLS</p>
                      <p className="text-xs text-pink-100 truncate">{t.heroCaption}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Full-width 4-Column Key Facts Strip */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: SLIDE_EASE }}
            className="mt-12 sm:mt-16 rounded-3xl bg-white/95 border border-pink-200/70 shadow-[0_8px_28px_rgba(216,27,118,0.06)] p-6 sm:p-8 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
          >
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-[#241428] tabular-nums">{t.fact1Value}</div>
              <div className="text-xs sm:text-sm text-[#705b78] mt-1">{t.fact1Label}</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-[#241428] tabular-nums">{t.fact2Value}</div>
              <div className="text-xs sm:text-sm text-[#705b78] mt-1">{t.fact2Label}</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-[#241428] tabular-nums">{t.fact3Value}</div>
              <div className="text-xs sm:text-sm text-[#705b78] mt-1">{t.fact3Label}</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-[#241428] tabular-nums">{t.fact4Value}</div>
              <div className="text-xs sm:text-sm text-[#705b78] mt-1">{t.fact4Label}</div>
            </div>
          </motion.div>
        </section>

        {/* Capabilities Bento Grid */}
        <section id="features" className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <motion.div
            initial={{ opacity: 0, x: -44 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.6, ease: SLIDE_EASE }}
            className="max-w-2xl space-y-3 mb-10 sm:mb-12"
          >
            <p className="text-xs font-semibold text-[#d81b76]">{t.featuresKicker}</p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#241428]">
              {t.featuresTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#5c4964]">{t.featuresSubtitle}</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Feature 1 (Wide with portrait auto-call photo) */}
            <motion.article
              initial={{ opacity: 0, x: -44 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.62, ease: SLIDE_EASE }}
              className="lg:col-span-2 rounded-3xl border border-pink-200/70 bg-white/95 shadow-[0_8px_28px_rgba(216,27,118,0.06)] overflow-hidden grid grid-cols-1 md:grid-cols-2"
            >
              <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <p className="text-xs font-medium text-[#d81b76]">{t.feat1Meta}</p>
                  <h3 className="text-xl font-bold text-[#241428]">{t.feat1Title}</h3>
                  <p className="text-sm leading-relaxed text-[#5c4964]">{t.feat1Body}</p>
                </div>
                <button
                  type="button"
                  onClick={() => jumpToAuth('signup')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#d81b76] hover:text-[#b1145e] w-fit cursor-pointer"
                >
                  <span>{t.heroPrimaryCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              <div className="min-h-[220px] md:min-h-full bg-pink-50">
                <ResilientPhoto
                  src={AUTOCALL_IMG}
                  alt={t.feat1Title}
                  fallbackIcon={<PhoneCall className="w-12 h-12" />}
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.article>

            {/* Feature 2 (Compact) */}
            <motion.article
              initial={{ opacity: 0, x: 44 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.62, delay: 0.06, ease: SLIDE_EASE }}
              className="rounded-3xl border border-pink-200/70 bg-white/95 shadow-[0_8px_28px_rgba(216,27,118,0.06)] p-6 sm:p-8 flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#ec4899] to-[#a855f7] text-white flex items-center justify-center shadow-sm">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <p className="text-xs font-medium text-[#8b5cf6]">{t.feat2Meta}</p>
                <h3 className="text-xl font-bold text-[#241428]">{t.feat2Title}</h3>
                <p className="text-sm leading-relaxed text-[#5c4964]">{t.feat2Body}</p>
              </div>
            </motion.article>

            {/* Feature 3 (Compact) */}
            <motion.article
              initial={{ opacity: 0, x: -44 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.62, ease: SLIDE_EASE }}
              className="rounded-3xl border border-pink-200/70 bg-white/95 shadow-[0_8px_28px_rgba(216,27,118,0.06)] p-6 sm:p-8 flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#f43f8e] to-[#c026d3] text-white flex items-center justify-center shadow-sm">
                  <Sparkles className="w-5 h-5" />
                </div>
                <p className="text-xs font-medium text-[#d81b76]">{t.feat3Meta}</p>
                <h3 className="text-xl font-bold text-[#241428]">{t.feat3Title}</h3>
                <p className="text-sm leading-relaxed text-[#5c4964]">{t.feat3Body}</p>
              </div>
            </motion.article>

            {/* Feature 4 (Wide with media studio photo) */}
            <motion.article
              initial={{ opacity: 0, x: 44 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.62, delay: 0.06, ease: SLIDE_EASE }}
              className="lg:col-span-2 rounded-3xl border border-pink-200/70 bg-white/95 shadow-[0_8px_28px_rgba(216,27,118,0.06)] overflow-hidden grid grid-cols-1 md:grid-cols-2"
            >
              <div className="min-h-[220px] md:min-h-full bg-violet-50 order-2 md:order-1">
                <ResilientPhoto
                  src={MEDIA_IMG}
                  alt={t.feat4Title}
                  fallbackIcon={<Download className="w-12 h-12" />}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-8 flex flex-col justify-between gap-6 order-1 md:order-2">
                <div className="space-y-3">
                  <p className="text-xs font-medium text-[#8b5cf6]">{t.feat4Meta}</p>
                  <h3 className="text-xl font-bold text-[#241428]">{t.feat4Title}</h3>
                  <p className="text-sm leading-relaxed text-[#5c4964]">{t.feat4Body}</p>
                </div>
                <a
                  href="#details"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#9333ea] hover:text-[#7e22ce] w-fit"
                >
                  <span>{extras.heroSecondaryDetails}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </motion.article>
          </div>
        </section>

        {/* Complete Website & Bot Details Section (replaces pricing packages) */}
        <section id="details" className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <motion.div
            initial={{ opacity: 0, x: 44 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.6, ease: SLIDE_EASE }}
            className="max-w-2xl space-y-3 mb-10 sm:mb-12"
          >
            <p className="text-xs font-semibold text-[#d81b76]">{extras.detailsKicker}</p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#241428]">
              {extras.detailsTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#5c4964]">{extras.detailsSubtitle}</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {extras.detailItems.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -44 : 44 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.58, delay: (idx % 3) * 0.05, ease: SLIDE_EASE }}
                className="rounded-3xl bg-white/95 border border-pink-200/70 shadow-[0_8px_28px_rgba(216,27,118,0.06)] p-6 sm:p-7 flex flex-col gap-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#ec4899] via-[#c026d3] to-[#9333ea] text-white flex items-center justify-center shadow-sm shrink-0">
                    {renderDetailIcon(item.icon)}
                  </div>
                  <span className="text-[11px] font-semibold text-[#c026d3] bg-fuchsia-50 border border-fuchsia-200/80 px-2.5 py-1 rounded-full">
                    {item.tag}
                  </span>
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-[#241428]">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-[#5c4964]">{item.body}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Highlights bar */}
          <motion.div
            initial={{ opacity: 0, x: -44 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.6, ease: SLIDE_EASE }}
            className="mt-8 rounded-3xl bg-white/95 border border-pink-200/70 shadow-[0_8px_28px_rgba(192,38,211,0.06)] p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {extras.highlights.map((h, i) => (
              <div key={h.label} className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-pink-50 border border-pink-200/80 text-[#d81b76] flex items-center justify-center shrink-0 mt-0.5">
                  {i === 0 ? (
                    <Users className="w-4 h-4" />
                  ) : i === 1 ? (
                    <Globe className="w-4 h-4" />
                  ) : i === 2 ? (
                    <ShieldCheck className="w-4 h-4" />
                  ) : (
                    <Cloud className="w-4 h-4" />
                  )}
                </div>
                <div>
                  <div className="text-xs font-medium text-[#705b78]">{h.label}</div>
                  <div className="text-sm sm:text-base font-bold text-[#241428] mt-0.5">{h.value}</div>
                </div>
              </div>
            ))}
          </motion.div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <motion.div
            initial={{ opacity: 0, x: -44 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.6, ease: SLIDE_EASE }}
            className="max-w-xl space-y-2 mb-8 sm:mb-10"
          >
            <p className="text-xs font-semibold text-[#d81b76]">{t.howKicker}</p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#241428]">{t.howTitle}</h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 44 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.62, ease: SLIDE_EASE }}
            className="rounded-3xl bg-white/95 border border-pink-200/70 shadow-[0_8px_28px_rgba(216,27,118,0.06)] p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-8 md:divide-x divide-pink-100"
          >
            <div className="space-y-2">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-pink-100 text-[#d81b76] text-sm font-bold tabular-nums">
                1
              </span>
              <h3 className="text-lg font-bold text-[#241428]">{t.step1Title}</h3>
              <p className="text-sm leading-relaxed text-[#5c4964]">{t.step1Body}</p>
            </div>
            <div className="space-y-2 md:pl-8">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-fuchsia-100 text-[#c026d3] text-sm font-bold tabular-nums">
                2
              </span>
              <h3 className="text-lg font-bold text-[#241428]">{t.step2Title}</h3>
              <p className="text-sm leading-relaxed text-[#5c4964]">{t.step2Body}</p>
            </div>
            <div className="space-y-2 md:pl-8">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-violet-100 text-[#7c3aed] text-sm font-bold tabular-nums">
                3
              </span>
              <h3 className="text-lg font-bold text-[#241428]">{t.step3Title}</h3>
              <p className="text-sm leading-relaxed text-[#5c4964]">{t.step3Body}</p>
            </div>
          </motion.div>
        </section>

        {/* Terms, Privacy, Cookies & "I have read and agree" Consent Section */}
        <section id="consent" className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <motion.div
            initial={{ opacity: 0, x: -44 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.62, ease: SLIDE_EASE }}
            className="rounded-3xl bg-white/95 border border-pink-200/80 shadow-[0_12px_36px_rgba(192,38,211,0.08)] p-6 sm:p-10 space-y-6"
          >
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#d81b76]">
                <FileText className="w-4 h-4" />
                <span>{extras.consentKicker}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#241428]">
                {extras.consentTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#5c4964] leading-relaxed">
                {extras.consentSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {extras.policyCards.map((card, idx) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -24 : 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.5, delay: idx * 0.06, ease: SLIDE_EASE }}
                  className="rounded-2xl bg-[#fdf7fb] border border-pink-200/70 p-5 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2">
                    <h3 className="text-sm font-bold text-[#241428]">{card.title}</h3>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#5c4964]">{card.body}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => openInfoPage(idx === 0 ? 'terms' : 'privacy')}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#d81b76] hover:text-[#b1145e] w-fit cursor-pointer"
                  >
                    <span>{idx === 0 ? pageLabels.terms : pageLabels.privacy}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </motion.div>
              ))}
            </div>

            <label className="flex items-start gap-3.5 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#fff0f7] via-[#fcf4ff] to-[#f4eeff] border border-pink-300/80 hover:border-[#d81b76] transition-colors cursor-pointer select-none">
              <input
                type="checkbox"
                checked={hasAcceptedTerms}
                onChange={(e) => handleToggleTerms(e.target.checked)}
                className="mt-0.5 w-5 h-5 rounded accent-[#d81b76] cursor-pointer shrink-0"
              />
              <div className="space-y-1">
                <span className="block text-sm font-semibold text-[#241428] leading-snug">
                  {extras.checkboxLabel}
                </span>
                {hasAcceptedTerms ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#c026d3]">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>{extras.checkboxAccepted}</span>
                  </span>
                ) : (
                  <span className="block text-xs text-[#705b78]">{extras.checkboxHint}</span>
                )}
              </div>
            </label>
          </motion.div>
        </section>

        {/* Final CTA & Official Support Strip (no embedded auth form) */}
        <section id="get-started" className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <motion.div
            initial={{ opacity: 0, x: 44 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.62, ease: SLIDE_EASE }}
            className="rounded-3xl bg-white/95 border border-pink-200/80 shadow-[0_14px_40px_rgba(192,38,211,0.09)] p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8"
          >
            <div className="space-y-3 max-w-xl">
              <div className="flex items-center gap-3">
                <BrandLogo sizeClass="w-10 h-10" />
                <p className="text-xs font-semibold text-[#d81b76]">{t.authKicker}</p>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#241428]">
                {t.authTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#5c4964] leading-relaxed">
                {t.authSupportBody}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full lg:w-auto shrink-0">
              <button
                type="button"
                onClick={() => openAuthPage('signup')}
                className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-gradient-to-r from-[#ec4899] via-[#c026d3] to-[#9333ea] hover:from-[#db2777] hover:to-[#7e22ce] text-white text-sm font-semibold shadow-[0_8px_22px_rgba(192,38,211,0.28)] transition-all whitespace-nowrap cursor-pointer"
              >
                <span>{t.heroPrimaryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => openAuthPage('signin')}
                className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-white hover:bg-pink-50 border border-pink-300/90 text-[#c8186c] text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>{t.navSignIn}</span>
              </button>
            </div>
          </motion.div>
        </section>

        {/* FAQ */}
        <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <motion.div
            initial={{ opacity: 0, x: -44 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.6, ease: SLIDE_EASE }}
            className="space-y-2 mb-8"
          >
            <p className="text-xs font-semibold text-[#d81b76]">{t.faqKicker}</p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#241428]">{t.faqTitle}</h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 44 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.62, ease: SLIDE_EASE }}
            className="rounded-3xl bg-white/95 border border-pink-200/70 shadow-[0_8px_26px_rgba(216,27,118,0.06)] divide-y divide-pink-100 px-6 sm:px-8"
          >
            {faqItems.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => {
                      soundFX.playClick();
                      setOpenFaq(isOpen ? null : idx);
                    }}
                    aria-expanded={isOpen}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <span className="text-sm sm:text-base font-semibold text-[#241428] group-hover:text-[#d81b76] transition-colors">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#8a7594] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#d81b76]' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.18 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 text-sm leading-relaxed text-[#5c4964] max-w-2xl">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </motion.div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-pink-200/70 bg-white/80 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5 text-sm font-bold text-[#241428]">
              <BrandLogo sizeClass="w-7 h-7" />
              <span>
                YASHI <span className="text-[#d81b76]">HALLS</span>
              </span>
            </div>
            <p className="text-xs text-[#705b78]">{t.footerTagline}</p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs font-medium text-[#5c4964]">
            <button
              type="button"
              onClick={() => openInfoPage('guides')}
              className="hover:text-[#d81b76] transition-colors cursor-pointer"
            >
              {pageLabels.guides}
            </button>
            <button
              type="button"
              onClick={() => openInfoPage('about')}
              className="hover:text-[#d81b76] transition-colors cursor-pointer"
            >
              {pageLabels.about}
            </button>
            <button
              type="button"
              onClick={() => openInfoPage('privacy')}
              className="hover:text-[#d81b76] transition-colors cursor-pointer"
            >
              {pageLabels.privacy}
            </button>
            <button
              type="button"
              onClick={() => openInfoPage('terms')}
              className="hover:text-[#d81b76] transition-colors cursor-pointer"
            >
              {pageLabels.terms}
            </button>
            <button
              type="button"
              onClick={() => openInfoPage('contact')}
              className="hover:text-[#d81b76] transition-colors cursor-pointer"
            >
              {pageLabels.contact}
            </button>
            <a
              href={APP_CONFIG.whatsappChannelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#d81b76] transition-colors"
            >
              WhatsApp Channel
            </a>
            <a
              href={`https://wa.me/${APP_CONFIG.ownerNumberFull}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#d81b76] transition-colors"
            >
              {APP_CONFIG.ownerNumber}
            </a>
          </div>

          <div className="flex flex-col items-start md:items-end gap-3">
            <LanguageSwitcher compact variant="light" />
            <p className="text-xs text-[#8a7594]">
              © {new Date().getFullYear()} YASHI HALLS. {t.footerRights}
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Cookie Consent Banner */}
      <AnimatePresence>
        {cookieConsent === null && (
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 28 }}
            transition={{ duration: 0.35, ease: SLIDE_EASE }}
            className="fixed bottom-4 left-4 right-4 z-50 flex justify-center pointer-events-none"
          >
            <div className="pointer-events-auto w-full max-w-2xl rounded-2xl bg-white/98 backdrop-blur-md border border-pink-200/90 shadow-[0_16px_46px_rgba(192,38,211,0.16)] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="flex items-start gap-3 flex-1 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#fde0ee] to-[#ede4ff] border border-pink-200/80 text-[#d81b76] flex items-center justify-center shrink-0">
                  <Cookie className="w-5 h-5" />
                </div>
                <div className="space-y-0.5 min-w-0">
                  <p className="text-sm font-bold text-[#241428]">{extras.cookieTitle}</p>
                  <p className="text-xs leading-relaxed text-[#5c4964]">{extras.cookieBody}</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => handleCookieChoice('declined')}
                  className="px-4 py-2 rounded-xl bg-pink-50 hover:bg-pink-100 border border-pink-200/80 text-xs font-semibold text-[#5c4964] transition-colors whitespace-nowrap cursor-pointer"
                >
                  {extras.cookieDecline}
                </button>
                <button
                  type="button"
                  onClick={() => handleCookieChoice('accepted')}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#ec4899] via-[#c026d3] to-[#9333ea] hover:from-[#db2777] hover:to-[#7e22ce] text-white text-xs font-semibold shadow-[0_6px_16px_rgba(192,38,211,0.24)] transition-all whitespace-nowrap cursor-pointer"
                >
                  {extras.cookieAccept}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
