import type { AppLanguage } from '../context/LanguageContext';

export type PublicPageId = 'privacy' | 'terms' | 'about' | 'contact' | 'guides';

export interface PolicySection {
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface GuideArticle {
  slug: string;
  category: string;
  readTime: string;
  date: string;
  title: string;
  excerpt: string;
  sections: {
    heading: string;
    body: string[];
    tips?: string[];
  }[];
}

export interface SitePagesBundle {
  nav: {
    home: string;
    guides: string;
    about: string;
    privacy: string;
    terms: string;
    contact: string;
    back: string;
    signIn: string;
    allGuides: string;
    readArticle: string;
  };
  privacy: {
    kicker: string;
    title: string;
    updated: string;
    intro: string;
    sections: PolicySection[];
  };
  terms: {
    kicker: string;
    title: string;
    updated: string;
    intro: string;
    sections: PolicySection[];
  };
  about: {
    kicker: string;
    title: string;
    intro: string;
    missionTitle: string;
    missionBody: string;
    values: { title: string; body: string }[];
    highlightsTitle: string;
    highlights: { label: string; value: string }[];
    ctaTitle: string;
    ctaBody: string;
    ctaButton: string;
  };
  contact: {
    kicker: string;
    title: string;
    intro: string;
    whatsappTitle: string;
    whatsappDesc: string;
    whatsappBtn: string;
    channelTitle: string;
    channelDesc: string;
    channelBtn: string;
    hoursTitle: string;
    hoursBody: string;
    formTitle: string;
    formDesc: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    topicLabel: string;
    topics: string[];
    messageLabel: string;
    messagePlaceholder: string;
    sendBtn: string;
    sentNotice: string;
  };
  guides: {
    kicker: string;
    title: string;
    intro: string;
    allFilter: string;
    articles: GuideArticle[];
    ctaTitle: string;
    ctaBody: string;
    ctaBtn: string;
  };
}

export const SITE_PAGES_CONTENT: Record<AppLanguage, SitePagesBundle> = {
  en: {
    nav: {
      home: 'Home',
      guides: 'Guides',
      about: 'About',
      privacy: 'Privacy Policy',
      terms: 'Terms',
      contact: 'Contact',
      back: 'Back',
      signIn: 'Sign In',
      allGuides: 'All Guides',
      readArticle: 'Read guide',
    },
    privacy: {
      kicker: 'Legal & Data Protection',
      title: 'Privacy Policy',
      updated: 'Last updated: December 2026',
      intro:
        'At YASHI HALLS, we value your trust and privacy. This Privacy Policy explains what information we collect, how we use it to run your cloud WhatsApp bot safely, how cookies and advertising technologies work, and the choices you have over your data.',
      sections: [
        {
          title: '1. Information We Collect',
          paragraphs: [
            'When you create an account on YASHI HALLS, we collect basic account details provided through Google Sign-In or email registration, such as your display name, email address, and profile identifier.',
            'When you pair a WhatsApp device, encrypted session credentials are generated specifically for your account container so your bot can stay connected in the cloud.',
          ],
          bullets: [
            'Account profile details (name, email, login method, and plan tier).',
            'Bot configuration preferences (bot name, logo URL, command prefix, language, theme, and call/privacy toggles).',
            'Browser preferences stored locally (selected language, cookie consent choice, and terms agreement status).',
          ],
        },
        {
          title: '2. How Your Data Is Used & Isolated',
          paragraphs: [
            'Your WhatsApp session files and bot settings are strictly isolated per user account. We do not sell, rent, or trade your personal information or pairing credentials to third parties.',
          ],
          bullets: [
            'Keeping your cloud bot online 24/7 with automatic reconnect handling.',
            'Delivering AI chat responses, media downloads, and auto-call greeting features that you explicitly enable.',
            'Saving your preferred language (English, Sinhala, or Tamil) and interface theme across visits.',
            'Providing technical support when you contact our official owner WhatsApp number.',
          ],
        },
        {
          title: '3. Cookies & Third-Party Advertising',
          paragraphs: [
            'YASHI HALLS uses essential cookies and browser local storage to remember your session state, language preference, theme settings, and cookie consent choice.',
            'If third-party advertising networks (such as Google AdSense or approved banner partners) are displayed on public or free-tier pages, those vendors may use cookies to serve ads based on a user’s prior visits to this website or other websites.',
            'Users may opt out of personalized advertising by visiting Google Ads Settings (https://adssettings.google.com) or by clearing/blocking cookies in their browser settings.',
          ],
        },
        {
          title: '4. AI Features & Media Requests',
          paragraphs: [
            'Messages sent to AI commands or media download requests are processed only to fulfill the specific command requested in your chat. We do not build public profiles from private WhatsApp conversations.',
          ],
        },
        {
          title: '5. Security & Your Control',
          paragraphs: [
            'You remain in full control of your linked device. You can pause, disconnect, or unlink your WhatsApp session directly from your dashboard or from Linked Devices inside the WhatsApp mobile app at any time.',
            'To request removal of your account data, contact us via our official Contact page.',
          ],
        },
        {
          title: '6. Changes to This Policy',
          paragraphs: [
            'We may update this Privacy Policy as new features, language options, or compliance requirements are introduced. Any updates will be posted on this page with a revised update date.',
          ],
        },
      ],
    },
    terms: {
      kicker: 'Platform Rules & Agreement',
      title: 'Terms of Service',
      updated: 'Last updated: December 2026',
      intro:
        'Welcome to YASHI HALLS. By accessing this website, creating an account, or pairing a WhatsApp bot, you agree to follow these Terms of Service and all applicable local and platform guidelines.',
      sections: [
        {
          title: '1. Account Eligibility & Responsibility',
          paragraphs: [
            'You are responsible for maintaining the security of your login credentials and for all activity conducted through your paired WhatsApp bot container.',
            'You must only pair phone numbers that you legally own or have explicit permission to automate.',
          ],
        },
        {
          title: '2. Responsible & Acceptable Use',
          paragraphs: [
            'YASHI HALLS is designed for personal productivity, helpful AI replies, media tools, group administration, and responsible automation. The following activities are strictly prohibited:',
          ],
          bullets: [
            'Sending unsolicited bulk messages, spam, phishing links, or scam promotions.',
            'Harassing, threatening, impersonating, or abusing other WhatsApp users.',
            'Attempting to bypass platform quotas, interfere with other users’ containers, or exploit server infrastructure.',
            'Distributing illegal, malicious, or copyright-infringing content.',
          ],
        },
        {
          title: '3. Third-Party Platform Compliance',
          paragraphs: [
            'WhatsApp is a trademark and service of Meta Platforms, Inc. YASHI HALLS is an independent automation platform and is not officially affiliated with or endorsed by WhatsApp or Meta.',
            'Users acknowledge that improper or excessive automation can violate WhatsApp’s own terms and result in temporary or permanent restrictions by WhatsApp. Always follow safe usage habits outlined in our Guides.',
          ],
        },
        {
          title: '4. Service Availability & Updates',
          paragraphs: [
            'We strive to maintain reliable 24/7 cloud uptime, automatic reconnection, and smooth feature updates. However, brief maintenance windows or upstream network disruptions may occasionally occur.',
          ],
        },
        {
          title: '5. Wallet, Coins & Optional Upgrades',
          paragraphs: [
            'Users may operate on free MINI features or optionally upgrade to higher tiers and coin packs for additional bot slots, quotas, and priority capabilities. Coins added to a wallet are tied to the account and follow the pricing shown on the Wallet page.',
          ],
        },
        {
          title: '6. Termination & Contact',
          paragraphs: [
            'We reserve the right to pause or suspend accounts that violate these Terms or pose security risks to the platform. For questions about these Terms, reach out via our Contact page.',
          ],
        },
      ],
    },
    about: {
      kicker: 'Our Story & Mission',
      title: 'About YASHI HALLS',
      intro:
        'YASHI HALLS is a modern cloud WhatsApp bot platform built to make smart automation, multilingual AI chat, full-screen auto call answers, and HD media tools simple and accessible for everyone in Sri Lanka and worldwide.',
      missionTitle: 'Built for Simplicity, Style & Reliability',
      missionBody:
        'Setting up a WhatsApp bot used to require complex servers, command lines, and constant phone battery drain. YASHI HALLS removes that technical barrier completely—giving you a clean, organized dashboard where you can pair your device in seconds, switch effortlessly between English, Sinhala, and Tamil, customize your bot logo and name, and keep everything running 24/7 in the cloud.',
      values: [
        {
          title: 'Privacy First',
          body: 'Every user gets an isolated session container. Your pairing credentials, bot settings, and chat tools remain strictly tied to your own account.',
        },
        {
          title: 'Multilingual Experience',
          body: 'Designed from day one for real local communities—supporting English, සිංහල, and தமிழ் across the website interface and smart bot replies.',
        },
        {
          title: 'Always-On Cloud Engine',
          body: 'Automatic reconnect protection keeps your bot responding around the clock even when your phone is locked or offline.',
        },
        {
          title: 'Organized Customization',
          body: 'Personalize your bot’s name, custom logo, prefix, menu design, auto-call video playback, and privacy shields from neatly grouped Settings categories.',
        },
      ],
      highlightsTitle: 'Platform Highlights',
      highlights: [
        { label: 'Core Languages', value: 'English · සිංහල · தமிழ்' },
        { label: 'Pairing Options', value: '8-Digit Code & QR Scan' },
        { label: 'Auto Call Video', value: 'Full-Screen 9:16 Support' },
        { label: 'Cloud Operation', value: '24/7 Managed Containers' },
      ],
      ctaTitle: 'Ready to Explore YASHI HALLS?',
      ctaBody:
        'Create your free account, read our step-by-step setup guides, or message our official support directly on WhatsApp.',
      ctaButton: 'Go to Home',
    },
    contact: {
      kicker: 'We Are Here to Help',
      title: 'Contact Us',
      intro:
        'Have a question about pairing your bot, customizing settings, advertising sponsorships, privacy requests, or account support? Reach out directly using the channels below.',
      whatsappTitle: 'Direct Owner WhatsApp',
      whatsappDesc: 'Fastest way to get help with bot pairing, custom setups, or partnership inquiries.',
      whatsappBtn: 'Chat on WhatsApp',
      channelTitle: 'Official WhatsApp Channel',
      channelDesc: 'Follow announcements, new bot feature releases, tips, and uptime updates.',
      channelBtn: 'Join Channel',
      hoursTitle: 'Support Availability',
      hoursBody: 'Daily support replies via WhatsApp: 8:00 AM – 10:00 PM (Sri Lanka Time, UTC+5:30).',
      formTitle: 'Send a Direct Message',
      formDesc: 'Fill in your details below and it will open a pre-filled WhatsApp message to our official support line.',
      nameLabel: 'Your Name',
      namePlaceholder: 'e.g. Nimal Perera',
      emailLabel: 'Email Address (optional)',
      emailPlaceholder: 'you@example.com',
      topicLabel: 'Topic',
      topics: [
        'Bot Pairing & Setup Help',
        'Account or Privacy Request',
        'Advertising / Sponsored Banner',
        'Feature Suggestion or Bug Report',
        'General Question',
      ],
      messageLabel: 'Your Message',
      messagePlaceholder: 'Write how we can help you...',
      sendBtn: 'Continue on WhatsApp',
      sentNotice: 'WhatsApp chat opened with your message ready to send. Thank you for reaching out!',
    },
    guides: {
      kicker: 'Knowledge Hub & Tutorials',
      title: 'Guides & Blog',
      intro:
        'Step-by-step tutorials, safety best practices, and practical tips to help you get the very best out of your YASHI HALLS cloud WhatsApp bot.',
      allFilter: 'All',
      ctaTitle: 'Still Have a Question?',
      ctaBody: 'Browse our official WhatsApp channel for updates or contact us directly for one-on-one help.',
      ctaBtn: 'Contact Support',
      articles: [
        {
          slug: 'pair-whatsapp-bot-8-digit-code',
          category: 'Setup',
          readTime: '3 min read',
          date: 'Dec 2026',
          title: 'How to Pair Your WhatsApp Bot Safely Using an 8-Digit Code',
          excerpt:
            'Learn how to link your WhatsApp account to the YASHI HALLS cloud in under a minute without scanning a camera QR code.',
          sections: [
            {
              heading: 'Before You Start',
              body: [
                'Make sure your WhatsApp app is updated to the latest version and that you have a stable internet connection on your phone.',
                'Choose the phone number you want to connect and enter it with your country code (for example, +94 followed by your mobile number without the leading zero).',
              ],
            },
            {
              heading: 'Step-by-Step Pairing Process',
              body: [
                '1. Open the Bots / Pairing page inside your YASHI HALLS dashboard and select the Pair Code option.',
                '2. Type your WhatsApp number carefully and click Generate Pairing Code.',
                '3. Wait a few seconds until the 8-character pairing code appears on screen.',
                '4. On your phone, open WhatsApp → Settings → Linked Devices → Link a Device → Link with phone number instead.',
                '5. Enter the 8-digit code shown on your dashboard and confirm.',
              ],
              tips: [
                'Pairing codes expire quickly—generate a fresh code if more than a minute passes.',
                'Once linked, you can lock your phone screen; your bot stays active in the cloud 24/7.',
              ],
            },
          ],
        },
        {
          slug: 'customize-bot-logo-name-settings',
          category: 'Customization',
          readTime: '4 min read',
          date: 'Dec 2026',
          title: 'How to Customize Your Bot Logo, Name, Prefix & Settings',
          excerpt:
            'Organize your bot identity cleanly—update your logo image, display name, command prefix, menu look, and privacy toggles from one hub.',
          sections: [
            {
              heading: 'Separate Bot Settings from Account Details',
              body: [
                'In YASHI HALLS, your Settings page is neatly grouped into Bot Settings (branding, interface, calls, privacy, and presence) and Account Details so you never lose track of an option.',
              ],
            },
            {
              heading: 'Personalizing Your Brand',
              body: [
                'Open the Branding category to rename your bot and upload or paste your preferred logo URL. Whenever your bot sends menus or status cards, it reflects your customized brand identity.',
                'In the Interface category, you can pick your preferred command prefix (such as ".", "!", or "#"), language, and visual menu style.',
              ],
              tips: [
                'Use a clear square image (1:1 aspect ratio) for the sharpest bot logo.',
                'Save changes after each update so your running cloud bot applies them right away.',
              ],
            },
          ],
        },
        {
          slug: 'whatsapp-account-safety-best-practices',
          category: 'Safety',
          readTime: '5 min read',
          date: 'Dec 2026',
          title: 'Keeping Your WhatsApp Account Safe: Anti-Ban Best Practices',
          excerpt:
            'Follow these simple, proven habits to protect your WhatsApp number while running automated replies, group tools, and media commands.',
          sections: [
            {
              heading: 'Why Responsible Usage Matters',
              body: [
                'WhatsApp actively monitors unusual mass-messaging patterns. Running helpful automation for your own chats and consenting groups is completely different from sending spam.',
              ],
            },
            {
              heading: 'Golden Rules for Long-Term Safety',
              body: [
                'Avoid sending identical broadcast messages to unknown numbers or large lists of people who did not save your contact.',
                'Enable cooldowns and reasonable reply speeds so your bot behaves naturally in busy group chats.',
                'Never share your pairing code or dashboard login password with strangers.',
              ],
              tips: [
                'Start with a secondary WhatsApp number when testing new automation workflows.',
                'Keep Anti-Link and moderation warnings polite and concise inside groups.',
              ],
            },
          ],
        },
        {
          slug: 'auto-call-answer-fullscreen-video',
          category: 'Features',
          readTime: '3 min read',
          date: 'Dec 2026',
          title: 'Setting Up Auto Voice & Video Call Answer with Full-Screen Playback',
          excerpt:
            'Give callers a polished full-screen 9:16 video greeting and custom audio response whenever an incoming WhatsApp call arrives.',
          sections: [
            {
              heading: 'How Auto Call Answer Works',
              body: [
                'When enabled inside the Calls section of Bot Settings, your bot detects incoming WhatsApp voice or video calls automatically.',
                'Instead of letting calls ring endlessly while you are busy, it can play a custom greeting audio track or vertical full-screen video experience and optionally send a polite follow-up chat message.',
              ],
            },
            {
              heading: 'Tips for Crisp Video Quality',
              body: [
                'Use a vertical portrait video (9:16 aspect ratio) so it fills mobile screens edge to edge without ugly black bars.',
                'Keep greeting clips short, clear, and well-lit for the fastest playback start.',
              ],
            },
          ],
        },
        {
          slug: 'privacy-shield-antidelete-viewonce',
          category: 'Privacy',
          readTime: '3 min read',
          date: 'Dec 2026',
          title: 'Understanding Anti-Delete, Anti-Edit & View-Once Privacy Controls',
          excerpt:
            'Learn how built-in chat shield options work and how to configure them thoughtfully inside your bot settings.',
          sections: [
            {
              heading: 'What Privacy Shield Includes',
              body: [
                'Anti-Delete helps keep a record when a message is removed in a chat you manage. Anti-Edit highlights when text is changed after sending, and View-Once tools help organize important media safely.',
                'Each toggle can be turned on or off individually from the Privacy category of Bot Settings, putting you in complete control.',
              ],
            },
            {
              heading: 'Respecting Others’ Privacy',
              body: [
                'Always use privacy and archiving features respectfully and in compliance with local laws and group rules. Clear communication builds stronger trust in every community.',
              ],
            },
          ],
        },
        {
          slug: 'multilingual-ai-chat-guide',
          category: 'AI Tips',
          readTime: '4 min read',
          date: 'Dec 2026',
          title: 'Using AI Chat & Voice Replies in Sinhala, Tamil & English',
          excerpt:
            'Get natural, accurate answers in your own language—learn simple prompt habits that make your bot’s AI assistant shine.',
          sections: [
            {
              heading: 'Natural Language Switching',
              body: [
                'You can chat with your bot using Sinhala script, Singlish, Tamil, or English. Adding a short context sentence helps the AI respond in the exact tone you want—friendly, formal, or concise.',
              ],
            },
            {
              heading: 'Making the Most of Daily AI',
              body: [
                'Ask for quick translations, message drafts, study summaries, product captions, or friendly customer replies right inside WhatsApp without switching apps.',
              ],
              tips: [
                'Be specific about the output format (e.g., "Reply in 3 short Sinhala bullet points").',
                'Switch the website language anytime from the top header or footer.',
              ],
            },
          ],
        },
      ],
    },
  },
  si: {
    nav: {
      home: 'මුල් පිටුව',
      guides: 'මාර්ගෝපදේශ',
      about: 'අප ගැන',
      privacy: 'පෞද්ගලිකත්වය',
      terms: 'කොන්දේසි',
      contact: 'සම්බන්ධ වන්න',
      back: 'ආපසු',
      signIn: 'ලොගින් වන්න',
      allGuides: 'සියලුම ලිපි',
      readArticle: 'කියවන්න',
    },
    privacy: {
      kicker: 'නීතිමය හා දත්ත ආරක්ෂාව',
      title: 'පෞද්ගලිකත්ව ප්‍රතිපත්තිය (Privacy Policy)',
      updated: 'අවසන් යාවත්කාලීනය: දෙසැම්බර් 2026',
      intro:
        'YASHI HALLS වෙබ් අඩවිය භාවිතා කරන ඔබේ පෞද්ගලිකත්වය සහ දත්ත ආරක්ෂාව අපට ඉතා වැදගත්. අපි රැස් කරන තොරතුරු, WhatsApp බොට් session ආරක්ෂාව, Cookies සහ දැන්වීම් (Ads) ක්‍රියා කරන ආකාරය මෙම පිටුවේ පැහැදිලිව දක්වා ඇත.',
      sections: [
        {
          title: '1. අපි රැස් කරන තොරතුරු',
          paragraphs: [
            'ඔබ Google හෝ Email මඟින් ගිණුමක් සාදන විට ඔබේ නම, Email ලිපිනය සහ ගිණුම් හැඳුනුම්පත වැනි මූලික තොරතුරු පමණක් අපි භාවිතා කරමු.',
            'ඔබ WhatsApp දුරකථනය සම්බන්ධ (Pair) කරන විට, බොට් එක පැය 24 පුරා Cloud එකේ ක්‍රියාත්මක කිරීමට ඔබේ ගිණුමටම වෙන් වූ session දත්ත සාදනු ලැබේ.',
          ],
          bullets: [
            'ගිණුම් තොරතුරු (නම, Email, ලොගින් ක්‍රමය සහ තෝරාගත් ප්ලෑන් එක).',
            'බොට් සෙටින්ග්ස් (බොට් නම, ලෝගෝ URL, Prefix, භාෂාව, Theme සහ Privacy සෙටින්ග්ස්).',
            'Browser local storage දත්ත (ඔබ තෝරාගත් භාෂාව, Cookie එකඟතාවය සහ කොන්දේසි එකඟතාවය).',
          ],
        },
        {
          title: '2. දත්ත භාවිතය සහ වෙන් වූ ආරක්ෂාව',
          paragraphs: [
            'සෑම පරිශීලකයෙකුගේම WhatsApp session එක වෙනමම ආරක්ෂිතව තබා ඇත. අපි ඔබේ පෞද්ගලික තොරතුරු කිසිදු තෙවන පාර්ශ්වයකට විකුණන්නේ නැත.',
          ],
          bullets: [
            'ඔබේ බොට් එක Cloud එකේ 24/7 නොකඩවා ක්‍රියාත්මක කිරීම.',
            'ඔබ ක්‍රියාත්මක කළ AI පිළිතුරු, Media ඩවුන්ලෝඩ් සහ Auto Call පහසුකම් ලබා දීම.',
            'ඔබ කැමති භාෂාව (සිංහල / English / தமிழ்) සහ Theme පෙනුම මතක තබා ගැනීම.',
          ],
        },
        {
          title: '3. Cookies සහ දැන්වීම් (Third-Party Ads)',
          paragraphs: [
            'ඔබේ භාෂාව, Theme එක, ලොගින් තත්ත්වය සහ Cookie එකඟතාවය සුරැකීමට අත්‍යවශ්‍ය Cookies භාවිතා වේ.',
            'ඉදිරියේදී Google AdSense හෝ අනුමත දැන්වීම් ජාල හරහා පොදු පිටු හෝ Free (MINI) කොටස්වල දැන්වීම් පෙන්වන්නේ නම්, එම දැන්වීම් ආයතන පරිශීලකයාගේ පෙර පිවිසුම් මත පදනම්ව Cookies භාවිතා කළ හැක.',
            'ඔබට Google Ads Settings (https://adssettings.google.com) හරහා හෝ ඔබේ browser සෙටින්ග්ස් මඟින් ඕනෑම වේලාවක පුද්ගලාරෝපිත දැන්වීම් නතර කළ හැක.',
          ],
        },
        {
          title: '4. ඔබේ පාලනය සහ ඉවත් කිරීම',
          paragraphs: [
            'ඔබට ඕනෑම වේලාවක Dashboard එකෙන් හෝ WhatsApp ඇප් එකේ Linked Devices කොටසින් බොට් එක විසන්ධි කළ හැක. ගිණුම් දත්ත ඉවත් කරගැනීමට Contact පිටුව හරහා අපව සම්බන්ධ කරගන්න.',
          ],
        },
      ],
    },
    terms: {
      kicker: 'නීතිරීති සහ සේවා ගිවිසුම',
      title: 'සේවා කොන්දේසි (Terms of Service)',
      updated: 'අවසන් යාවත්කාලීනය: දෙසැම්බර් 2026',
      intro:
        'YASHI HALLS වෙබ් අඩවිය භාවිතා කිරීමෙන්, ගිණුමක් සෑදීමෙන් හෝ WhatsApp බොට් එකක් සම්බන්ධ කිරීමෙන් ඔබ පහත සේවා කොන්දේසිවලට එකඟ වේ.',
      sections: [
        {
          title: '1. ගිණුමේ වගකීම',
          paragraphs: [
            'ඔබේ ගිණුම් මුරපදය ආරක්ෂිතව තබා ගැනීම සහ ඔබට නීත්‍යානුකූලව අයිති WhatsApp අංක පමණක් සම්බන්ධ කිරීම ඔබේ වගකීමකි.',
          ],
        },
        {
          title: '2. වගකීම් සහගත භාවිතය',
          paragraphs: [
            'පහත ක්‍රියාකාරකම් සම්පූර්ණයෙන්ම තහනම් වේ:',
          ],
          bullets: [
            'Spam පණිවිඩ, වංචනික සබැඳි (Phishing) හෝ අනවසර Bulk messages යැවීම.',
            'වෙනත් පුද්ගලයින්ට හිරිහැර කිරීම හෝ ව්‍යාජ ලෙස පෙනී සිටීම.',
            'පද්ධතියේ ආරක්ෂාවට හෝ වෙනත් පරිශීලකයින්ගේ සේවාවන්ට බාධා කිරීම.',
          ],
        },
        {
          title: '3. WhatsApp සමඟ අනුකූලතාවය',
          paragraphs: [
            'YASHI HALLS යනු ස්වාධීන වේදිකාවක් වන අතර WhatsApp හෝ Meta ආයතනය සමඟ නිල වශයෙන් අනුබද්ධ නොවේ. අනිසි භාවිතය නිසා WhatsApp ආයතනය විසින් ගිණුම් සීමා කළ හැකි බැවින් අපගේ ආරක්ෂක උපදෙස් (Guides) අනුගමනය කරන්න.',
          ],
        },
        {
          title: '4. සේවා ලබා ගැනීමේ හැකියාව',
          paragraphs: [
            'පැය 24 පුරා සුමට සේවාවක් ලබා දීමට අපි උපරිමයෙන් කටයුතු කරමු. කෙටි නඩත්තු කාලයන් හෝ ජාල බාධා අතරතුර තාවකාලික ප්‍රමාදයන් සිදු විය හැක.',
          ],
        },
      ],
    },
    about: {
      kicker: 'අපේ කතාව සහ අරමුණ',
      title: 'YASHI HALLS ගැන (About Us)',
      intro:
        'YASHI HALLS යනු ශ්‍රී ලංකාවේ සහ ලොව පුරා සිටින පරිශීලකයින්ට පහසුවෙන් WhatsApp බොට් එකක් භාවිතා කිරීමට නිර්මාණය කළ නවීන Cloud වේදිකාවකි.',
      missionTitle: 'සරල, ලස්සන සහ විශ්වාසදායක සේවාවක්',
      missionBody:
        'සංකීර්ණ සර්වර් හෝ කෝඩ් නොදැන තත්පර කිහිපයකින් WhatsApp බොට් එකක් සම්බන්ධ කරගෙන, සිංහල, English සහ தமிழ் භාෂාවලින් AI චැට්, Auto Call Full-Screen වීඩියෝ සහ HD Media පහසුකම් ලබා ගැනීමට YASHI HALLS ඔබට උදව් කරයි.',
      values: [
        {
          title: 'පෞද්ගලිකත්වයට මුල් තැන',
          body: 'සෑම ගිණුමකටම වෙන් වූ ආරක්ෂිත session එකක් ලැබෙන නිසා ඔබේ සෙටින්ග්ස් සහ දත්ත ආරක්ෂිතයි.',
        },
        {
          title: 'බහු භාෂා සහාය',
          body: 'සිංහල, English සහ தமிழ் යන භාෂා 3න්ම වෙබ්සයිට් එක සහ බොට් පිළිතුරු පහසුවෙන් භාවිතා කරන්න.',
        },
        {
          title: 'පැය 24/7 Cloud බලය',
          body: 'ඔබේ දුරකථනය off කළත් බොට් එක Cloud එකේ ස්වයංක්‍රීයව නොකඩවා ක්‍රියාත්මක වේ.',
        },
        {
          title: 'පිළිවෙලට වෙන් කළ Settings',
          body: 'බොට්ගේ නම, ලෝගෝ එක, prefix, ඇමතුම් සහ ආරක්ෂක සෙටින්ග්ස් පහසුවෙන් වෙනස් කරන්න.',
        },
      ],
      highlightsTitle: 'ප්‍රධාන විශේෂාංග',
      highlights: [
        { label: 'භාෂා සහාය', value: 'English · සිංහල · தமிழ்' },
        { label: 'සම්බන්ධ කරන ක්‍රම', value: '8-Digit Code & QR' },
        { label: 'Auto Call වීඩියෝ', value: 'Full-Screen 9:16 සහාය' },
        { label: 'ක්‍රියාකාරීත්වය', value: '24/7 Cloud Hosting' },
      ],
      ctaTitle: 'YASHI HALLS සමඟ ආරම්භ කරන්න',
      ctaBody: 'නොමිලේ ගිණුමක් සාදා, අපගේ මාර්ගෝපදේශ කියවා හෝ WhatsApp හරහා සෘජුවම අපව අමතන්න.',
      ctaButton: 'මුල් පිටුවට යන්න',
    },
    contact: {
      kicker: 'අපි ඔබට උදව් කිරීමට සූදානම්',
      title: 'අපව සම්බන්ධ කරගන්න (Contact)',
      intro:
        'බොට් එක සම්බන්ධ කිරීම, සෙටින්ග්ස් වෙනස් කිරීම, දැන්වීම් (Sponsored Ads) හෝ පෞද්ගලිකත්ව විමසීම් සඳහා පහත ක්‍රම මඟින් අපව අමතන්න.',
      whatsappTitle: 'සෘජු WhatsApp සහාය',
      whatsappDesc: 'බොට් ගැටලු, සෙටප් උදව් හෝ දැන්වීම් විමසීම් සඳහා ඉක්මන්ම ක්‍රමය.',
      whatsappBtn: 'WhatsApp චැට් කරන්න',
      channelTitle: 'නිල WhatsApp චැනල් එක',
      channelDesc: 'අලුත් යාවත්කාලීන, නිවේදන සහ බොට් උපදෙස් ඉක්මනින් දැනගන්න.',
      channelBtn: 'චැනල් එකට එකතු වන්න',
      hoursTitle: 'සහාය ලබා ගත හැකි වේලාවන්',
      hoursBody: 'දිනපතා උදේ 8:00 – රාත්‍රී 10:00 දක්වා (ශ්‍රී ලංකා වේලාවෙන්).',
      formTitle: 'සෘජු පණිවිඩයක් යවන්න',
      formDesc: 'පහත විස්තර පුරවා බොත්තම එබූ විට අපගේ WhatsApp එකට පණිවිඩය සකස් වී විවෘත වේ.',
      nameLabel: 'ඔබේ නම',
      namePlaceholder: 'උදා: නිමල් පෙරේරා',
      emailLabel: 'Email ලිපිනය (අත්‍යවශ්‍ය නොවේ)',
      emailPlaceholder: 'you@example.com',
      topicLabel: 'මාතෘකාව',
      topics: [
        'බොට් Pairing සහ Setup උදව්',
        'ගිණුම් හෝ පෞද්ගලිකත්ව විමසීමක්',
        'දැන්වීම් / Sponsored Banner',
        'අලුත් අදහසක් හෝ දෝෂ වාර්තාවක්',
        'සාමාන්‍ය ප්‍රශ්නයක්',
      ],
      messageLabel: 'ඔබේ පණිවිඩය',
      messagePlaceholder: 'ඔබට අවශ්‍ය උදව්ව මෙහි ලියන්න...',
      sendBtn: 'WhatsApp හරහා යවන්න',
      sentNotice: 'ඔබේ පණිවිඩය සමඟ WhatsApp විවෘත විය. ස්තූතියි!',
    },
    guides: {
      kicker: 'දැනුම සහ උපදෙස්',
      title: 'මාර්ගෝපදේශ සහ ලිපි (Guides & Blog)',
      intro:
        'YASHI HALLS WhatsApp බොට් එක ආරක්ෂිතව හා නිවැරදිව භාවිතා කරන ආකාරය පිළිබඳ ප්‍රයෝජනවත් උපදෙස් සහ පියවරෙන් පියවර ලිපි මෙහි කියවන්න.',
      allFilter: 'සියල්ල',
      ctaTitle: 'තවත් ප්‍රශ්නයක් තියෙනවද?',
      ctaBody: 'නිල WhatsApp චැනල් එකට එකතු වන්න හෝ සෘජුවම අපට පණිවිඩයක් යවන්න.',
      ctaBtn: 'සහාය අමතන්න',
      articles: [
        {
          slug: 'pair-whatsapp-bot-8-digit-code',
          category: 'Setup',
          readTime: 'විනාඩි 3',
          date: 'දෙසැම්බර් 2026',
          title: '8-Digit Code එකෙන් WhatsApp බොට් එක ආරක්ෂිතව සම්බන්ධ කරන හැටි',
          excerpt: 'Camera QR ස්කෑන් නොකර තත්පර කිහිපයකින් ඔබේ WhatsApp ගිණුම Cloud බොට් එකට සම්බන්ධ කරගන්න.',
          sections: [
            {
              heading: 'ආරම්භ කිරීමට පෙර',
              body: [
                'ඔබේ WhatsApp ඇප් එක අලුත්ම සංස්කරණයට update කර අන්තර්ජාල සබඳතාවය හොඳින් තිබෙන බව තහවුරු කරගන්න.',
              ],
            },
            {
              heading: 'පියවරෙන් පියවර උපදෙස්',
              body: [
                '1. Dashboard එකේ Bots / Pairing පිටුවට ගොස් Pair Code තෝරන්න.',
                '2. +94 සමඟ ඔබේ අංකය ඇතුළත් කර Generate Pairing Code ඔබන්න.',
                '3. WhatsApp ඇප් එකේ Settings → Linked Devices → Link with phone number වෙත යන්න.',
                '4. තිරයේ පෙන්වන අංක 8 කේතය ඇතුළත් කර තහවුරු කරන්න.',
              ],
              tips: ['කේතය විනාඩියකින් කල් ඉකුත් විය හැක — අවශ්‍ය නම් අලුත් කේතයක් ලබා ගන්න.'],
            },
          ],
        },
        {
          slug: 'customize-bot-logo-name-settings',
          category: 'Customization',
          readTime: 'විනාඩි 4',
          date: 'දෙසැම්බර් 2026',
          title: 'බොට්ගේ ලෝගෝ, නම, Prefix සහ සෙටින්ග්ස් වෙනස් කරන හැටි',
          excerpt: 'පිළිවෙලට වෙන් කළ Settings කොටසින් ඔබේ බොට් එකටම ආවේණික පෙනුමක් ලබා දෙන්න.',
          sections: [
            {
              heading: 'Branding සහ Interface වෙනස්කම්',
              body: [
                'Bot Settings යටතේ ඇති Branding කොටසින් බොට්ගේ නම සහ ලෝගෝ URL එක පහසුවෙන් වෙනස් කළ හැක. Interface කොටසින් Prefix, භාෂාව සහ මෙනු විලාසය තෝරන්න.',
              ],
              tips: ['හොඳම පැහැදිලි පෙනුම සඳහා 1:1 (Square) ලෝගෝ පින්තූරයක් භාවිතා කරන්න.'],
            },
          ],
        },
        {
          slug: 'whatsapp-account-safety-best-practices',
          category: 'Safety',
          readTime: 'විනාඩි 5',
          date: 'දෙසැම්බර් 2026',
          title: 'WhatsApp ගිණුම Ban වීමෙන් ආරක්ෂා කරගන්නේ කොහොමද?',
          excerpt: 'බොට් එක දිගු කාලයක් ආරක්ෂිතව පවත්වාගෙන යන්න අනුගමනය කළ යුතු වැදගත් නීති.',
          sections: [
            {
              heading: 'ආරක්ෂිත පුරුදු',
              body: [
                'නොදන්නා අංකවලට එකම පණිවිඩය තොග වශයෙන් (Spam) යැවීමෙන් වළකින්න. ඔබේ Pairing code හෝ Password කිසිවෙකුට ලබා නොදෙන්න.',
              ],
              tips: ['අලුත් සෙටින්ග්ස් පරීක්ෂා කිරීමේදී වෙනම WhatsApp අංකයක් භාවිතා කිරීම වඩාත් ආරක්ෂිතයි.'],
            },
          ],
        },
        {
          slug: 'auto-call-answer-fullscreen-video',
          category: 'Features',
          readTime: 'විනාඩි 3',
          date: 'දෙසැම්බර් 2026',
          title: 'Auto Call සහ Full-Screen 9:16 වීඩියෝ පිළිතුරු සැකසීම',
          excerpt: 'එන WhatsApp ඇමතුම්වලට ලස්සන Full-Screen වීඩියෝ සහ හඬ පණිවිඩ වාදනය වන ලෙස සකසන්න.',
          sections: [
            {
              heading: 'ක්‍රියා කරන ආකාරය',
              body: [
                'Bot Settings → Calls කොටසින් Auto Call සක්‍රීය කළ විට එන Voice හා Video ඇමතුම්වලට ඔබ කැමති වීඩියෝ හෝ හඬ පණිවිඩය ස්වයංක්‍රීයව වාදනය වේ.',
              ],
              tips: ['දුරකථන තිරය පුරාම පෙන්වන්න 9:16 Portrait වීඩියෝ භාවිතා කරන්න.'],
            },
          ],
        },
        {
          slug: 'privacy-shield-antidelete-viewonce',
          category: 'Privacy',
          readTime: 'විනාඩි 3',
          date: 'දෙසැම්බර් 2026',
          title: 'Anti-Delete, Anti-Edit සහ View-Once ආරක්ෂාව ගැන දැනගන්න',
          excerpt: 'චැට් ආරක්ෂක පහසුකම් නිවැරදිව සහ වගකීමෙන් භාවිතා කරන ආකාරය.',
          sections: [
            {
              heading: 'සම්පූර්ණ පාලනය ඔබ අතේ',
              body: [
                'Bot Settings → Privacy කොටසින් Anti-Delete, Anti-Edit සහ View-Once විකල්ප වෙන වෙනම on/off කරගන්න පුළුවන්.',
              ],
            },
          ],
        },
        {
          slug: 'multilingual-ai-chat-guide',
          category: 'AI Tips',
          readTime: 'විනාඩි 4',
          date: 'දෙසැම්බර් 2026',
          title: 'සිංහල, தமிழ் සහ English භාෂාවලින් AI චැට් භාවිතා කරන හැටි',
          excerpt: 'ඔබේ භාෂාවෙන්ම ඉක්මන් හා නිවැරදි AI පිළිතුරු ලබා ගැනීමේ සරල උපක්‍රම.',
          sections: [
            {
              heading: 'හොඳම පිළිතුරු ලබාගන්න',
              body: [
                'සිංහල, Singlish, தமிழ் හෝ English වලින් කෙළින්ම ප්‍රශ්න අහන්න. අවශ්‍ය ආකෘතිය කෙටියෙන් සඳහන් කළ විට තවත් නිවැරදි පිළිතුරක් ලැබේ.',
              ],
            },
          ],
        },
      ],
    },
  },
  ta: {
    nav: {
      home: 'முகப்பு',
      guides: 'வழிகாட்டி',
      about: 'எங்களைப் பற்றி',
      privacy: 'தனியுரிமை',
      terms: 'விதிகள்',
      contact: 'தொடர்பு',
      back: 'பின்',
      signIn: 'உள்நுழை',
      allGuides: 'அனைத்து கட்டுரைகள்',
      readArticle: 'படிக்க',
    },
    privacy: {
      kicker: 'சட்ட & தரவு பாதுகாப்பு',
      title: 'தனியுரிமைக் கொள்கை (Privacy Policy)',
      updated: 'கடைசியாக புதுப்பிக்கப்பட்டது: டிசம்பர் 2026',
      intro:
        'YASHI HALLS உங்கள் தனியுரிமையை மதிக்கிறது. நாங்கள் சேகரிக்கும் தகவல்கள், WhatsApp செஷன் பாதுகாப்பு, குக்கீஸ் மற்றும் மூன்றாம் தரப்பு விளம்பரங்கள் பற்றிய விவரங்கள் இங்கே கொடுக்கப்பட்டுள்ளன.',
      sections: [
        {
          title: '1. நாங்கள் சேகரிக்கும் தகவல்கள்',
          paragraphs: [
            'கணக்கு உருவாக்கும்போது பெயர், மின்னஞ்சல் மற்றும் உள்நுழைவு முறை போன்ற அடிப்படை விவரங்களை மட்டுமே சேகரிக்கிறோம்.',
            'WhatsApp இணைப்பின்போது உங்கள் பாட் 24/7 இயங்க தனித்தனி பாதுகாப்பான செஷன் தரவு உருவாக்கப்படும்.',
          ],
        },
        {
          title: '2. குக்கீஸ் & மூன்றாம் தரப்பு விளம்பரங்கள்',
          paragraphs: [
            'மொழி, தீம் வண்ணம் மற்றும் ஒப்புதல் நிலையை சேமிக்க அவசியமான குக்கீஸ் பயன்படுகின்றன.',
            'Google AdSense அல்லது பிற விளம்பரங்கள் காட்டப்பட்டால், அவை பயனரின் முந்தைய வருகைகளை அடிப்படையாகக் கொண்டு குக்கீஸை பயன்படுத்தலாம். https://adssettings.google.com மூலம் விளம்பர விருப்பங்களை மாற்றலாம்.',
          ],
        },
        {
          title: '3. பாதுகாப்பு & உங்கள் கட்டுப்பாடு',
          paragraphs: [
            'எப்போது வேண்டுமானாலும் WhatsApp Linked Devices இல் இருந்து பாட்டை துண்டிக்கலாம். தரவு நீக்க Contact பக்கத்தில் தொடர்பு கொள்ளவும்.',
          ],
        },
      ],
    },
    terms: {
      kicker: 'தள விதிகள்',
      title: 'சேவை விதிமுறைகள் (Terms of Service)',
      updated: 'கடைசியாக புதுப்பிக்கப்பட்டது: டிசம்பர் 2026',
      intro: 'YASHI HALLS தளத்தைப் பயன்படுத்துவதன் மூலம் கீழே உள்ள விதிகளை ஏற்றுக்கொள்கிறீர்கள்.',
      sections: [
        {
          title: '1. பொறுப்பான பயன்பாடு',
          paragraphs: ['உங்கள் சொந்த WhatsApp எண்களை மட்டுமே இணைக்கவும். ஸ்பேம், தொல்லை அல்லது சட்டவிரோத செய்திகள் அனுப்புவது தடைசெய்யப்பட்டுள்ளது.'],
        },
        {
          title: '2. WhatsApp இணக்கம்',
          paragraphs: ['YASHI HALLS ஒரு சுயாதீன தளமாகும்; இது WhatsApp அல்லது Meta உடன் அதிகாரப்பூர்வமாக இணைக்கப்படவில்லை.'],
        },
        {
          title: '3. சேவை கிடைக்கும் தன்மை',
          paragraphs: ['24/7 சீரான இயக்கத்தை வழங்க முயற்சிக்கிறோம்; சிறிய பராமரிப்பு நேரங்கள் ஏற்படலாம்.'],
        },
      ],
    },
    about: {
      kicker: 'எங்கள் நோக்கம்',
      title: 'YASHI HALLS பற்றி',
      intro:
        'YASHI HALLS என்பது தமிழ், சிங்களம் மற்றும் ஆங்கிலத்தில் இயங்கும் நவீன கிளவுட் WhatsApp பாட் தளமாகும்.',
      missionTitle: 'எளிமை, அழகு & நம்பகத்தன்மை',
      missionBody:
        'சிக்கலான சர்வர்கள் இல்லாமல் நொடிகளில் WhatsApp பாட்டை இணைத்து AI பதில், ஆட்டோ கால் ஃபுல்-ஸ்கிரீன் வீடியோ மற்றும் HD மீடியா வசதிகளை 24/7 பயன்படுத்தலாம்.',
      values: [
        { title: 'தனியுரிமை பாதுகாப்பு', body: 'ஒவ்வொரு பயனருக்கும் தனித்தனி பாதுகாப்பான செஷன்.' },
        { title: 'பல மொழி ஆதரவு', body: 'தமிழ், சிங்களம், ஆங்கிலத்தில் எளிய பயன்பாடு.' },
        { title: '24/7 கிளவுட் இயக்கம்', body: 'போன் ஆஃப் ஆனாலும் பாட் தொடர்ந்து இயங்கும்.' },
        { title: 'முழு கட்டுப்பாடு', body: 'லோகோ, பெயர் மற்றும் அமைப்புகளை எளிதாக மாற்றலாம்.' },
      ],
      highlightsTitle: 'முக்கிய அம்சங்கள்',
      highlights: [
        { label: 'மொழிகள்', value: 'English · සිංහල · தமிழ்' },
        { label: 'இணைப்பு', value: '8-Digit Code & QR' },
        { label: 'ஆட்டோ கால்', value: 'Full-Screen 9:16' },
        { label: 'கிளவுட்', value: '24/7 Hosting' },
      ],
      ctaTitle: 'தொடங்கத் தயாரா?',
      ctaBody: 'முகப்புப் பக்கத்திற்கு சென்று உங்கள் இலவச கணக்கை உருவாக்குங்கள்.',
      ctaButton: 'முகப்புக்கு செல்ல',
    },
    contact: {
      kicker: 'உதவிக்கு தொடர்பு கொள்ள',
      title: 'தொடர்பு கொள்ள (Contact)',
      intro: 'பாட் இணைப்பு, விளம்பரம் அல்லது தனியுரிமை கேள்விகளுக்கு நேரடியாக எங்களை தொடர்பு கொள்ளுங்கள்.',
      whatsappTitle: 'நேரடி WhatsApp ஆதரவு',
      whatsappDesc: 'விரைவான உதவிக்கு எங்கள் WhatsApp எண்ணில் செய்தி அனுப்பவும்.',
      whatsappBtn: 'WhatsApp சாட்',
      channelTitle: 'அதிகாரப்பூர்வ WhatsApp சேனல்',
      channelDesc: 'புதிய அப்டேட்கள் மற்றும் தகவல்களை உடனடியாக அறியுங்கள்.',
      channelBtn: 'சேனலில் இணைய',
      hoursTitle: 'ஆதரவு நேரம்',
      hoursBody: 'தினமும் காலை 8:00 – இரவு 10:00 (இலங்கை நேரம்).',
      formTitle: 'நேரடி செய்தி அனுப்பவும்',
      formDesc: 'கீழே உள்ள விவரங்களை பூர்த்தி செய்தால் WhatsApp செய்தியாகத் திறக்கும்.',
      nameLabel: 'உங்கள் பெயர்',
      namePlaceholder: 'உங்கள் பெயர்',
      emailLabel: 'மின்னஞ்சல் (விருப்பத்திற்குரியது)',
      emailPlaceholder: 'you@example.com',
      topicLabel: 'தலைப்பு',
      topics: [
        'பாட் இணைப்பு உதவி',
        'தனியுரிமை / கணக்கு கேள்வி',
        'விளம்பரம் / Sponsorship',
        'பொதுவான கேள்வி',
      ],
      messageLabel: 'செய்தி',
      messagePlaceholder: 'உங்கள் கேள்வியை இங்கே எழுதவும்...',
      sendBtn: 'WhatsApp மூலம் அனுப்பு',
      sentNotice: 'WhatsApp செய்தி திறக்கப்பட்டது. நன்றி!',
    },
    guides: {
      kicker: 'அறிவு மையம்',
      title: 'வழிகாட்டி & கட்டுரைகள் (Guides & Blog)',
      intro: 'உங்கள் YASHI HALLS பாட்டை பாதுகாப்பாகவும் சிறப்பாகவும் பயன்படுத்த உதவும் வழிகாட்டிகள்.',
      allFilter: 'அனைத்தும்',
      ctaTitle: 'மேலும் உதவி வேண்டுமா?',
      ctaBody: 'எங்கள் WhatsApp சேனலில் இணைந்து அல்லது நேரடியாக தொடர்பு கொண்டு உதவி பெறுங்கள்.',
      ctaBtn: 'தொடர்பு கொள்ள',
      articles: [
        {
          slug: 'pair-whatsapp-bot-8-digit-code',
          category: 'Setup',
          readTime: '3 நிமிடம்',
          date: 'டிசம்பர் 2026',
          title: '8-Digit Code மூலம் WhatsApp பாட்டை இணைப்பது எப்படி?',
          excerpt: 'கேமரா QR இல்லாமல் சில நொடிகளில் உங்கள் WhatsApp பாட்டை இணைக்கலாம்.',
          sections: [
            {
              heading: 'வழிமுறை',
              body: ['Pairing பக்கத்தில் +94 உடன் உங்கள் எண்ணை உள்ளிட்டு 8-Digit Code பெற்று WhatsApp Linked Devices இல் உள்ளிடவும்.'],
            },
          ],
        },
        {
          slug: 'customize-bot-logo-name-settings',
          category: 'Customization',
          readTime: '4 நிமிடம்',
          date: 'டிசம்பர் 2026',
          title: 'பாட் லோகோ, பெயர் & அமைப்புகளை மாற்றுவது எப்படி?',
          excerpt: 'ஒழுங்கமைக்கப்பட்ட Settings பகுதியில் உங்கள் பாட்டை தனிப்பயனாக்குங்கள்.',
          sections: [
            {
              heading: 'Branding',
              body: ['Bot Settings → Branding இல் உங்கள் பாட் பெயர் மற்றும் லோகோ URL ஐ மாற்றலாம்.'],
            },
          ],
        },
        {
          slug: 'whatsapp-account-safety-best-practices',
          category: 'Safety',
          readTime: '5 நிமிடம்',
          date: 'டிசம்பர் 2026',
          title: 'WhatsApp கணக்கு பாதுகாப்பு குறிப்புகள்',
          excerpt: 'உங்கள் எண் பாதுகாப்பாக இயங்க பின்பற்ற வேண்டிய நல்ல பழக்கங்கள்.',
          sections: [
            {
              heading: 'பாதுகாப்பு விதிகள்',
              body: ['அறியாதவர்களுக்கு ஸ்பேம் செய்திகள் அனுப்ப வேண்டாம். Pairing code ஐ யாருடனும் பகிர வேண்டாம்.'],
            },
          ],
        },
        {
          slug: 'auto-call-answer-fullscreen-video',
          category: 'Features',
          readTime: '3 நிமிடம்',
          date: 'டிசம்பர் 2026',
          title: 'ஆட்டோ கால் & ஃபுல்-ஸ்கிரீன் 9:16 வீடியோ அமைப்பு',
          excerpt: 'வரும் அழைப்புகளுக்கு ஃபுல்-ஸ்கிரீன் வீடியோ மற்றும் ஆடியோ பதிலை அமைக்கவும்.',
          sections: [
            {
              heading: 'வீடியோ பரிந்துரை',
              body: ['மொபைல் திரையை முழுமையாக நிரப்ப 9:16 செங்குத்து வீடியோவை பயன்படுத்தவும்.'],
            },
          ],
        },
        {
          slug: 'privacy-shield-antidelete-viewonce',
          category: 'Privacy',
          readTime: '3 நிமிடம்',
          date: 'டிசம்பர் 2026',
          title: 'Anti-Delete, Anti-Edit & View-Once பாதுகாப்பு',
          excerpt: 'தனியுரிமை பாதுகாப்பு அமைப்புகளை உங்கள் விருப்பப்படி இயக்கவும்.',
          sections: [
            {
              heading: 'கட்டுப்பாடு',
              body: ['Bot Settings → Privacy இல் ஒவ்வொரு விருப்பத்தையும் தனித்தனியாக மாற்றலாம்.'],
            },
          ],
        },
        {
          slug: 'multilingual-ai-chat-guide',
          category: 'AI Tips',
          readTime: '4 நிமிடம்',
          date: 'டிசம்பர் 2026',
          title: 'தமிழ், சிங்களம் & ஆங்கிலத்தில் AI சாட் பயன்பாடு',
          excerpt: 'உங்கள் மொழியில் துல்லியமான AI பதில்களை பெறுவது எப்படி?',
          sections: [
            {
              heading: 'எளிய குறிப்பு',
              body: ['நீங்கள் விரும்பும் பதிலின் வடிவத்தை சுருக்கமாகக் குறிப்பிட்டால் இன்னும் சிறந்த பதில் கிடைக்கும்.'],
            },
          ],
        },
      ],
    },
  },
};
