import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  FileText,
  Sparkles,
  Mail,
  MessageCircle,
  PhoneCall,
  Clock,
  BookOpen,
  CheckCircle2,
  Send,
  Globe,
  Cloud,
  Palette,
  LockKeyhole,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';
import { APP_CONFIG } from '../data/initialData';
import { SITE_PAGES_CONTENT, type PublicPageId } from '../data/sitePagesContent';
import { soundFX } from '../utils/sound';

const SLIDE_EASE = [0.22, 1, 0.36, 1] as const;

const BrandLogo: React.FC<{ sizeClass?: string }> = ({ sizeClass = 'w-8 h-8' }) => {
  const [failed, setFailed] = useState(false);
  return (
    <div
      className={`${sizeClass} rounded-full overflow-hidden border border-pink-200 bg-white shadow-sm shrink-0 flex items-center justify-center`}
    >
      {!failed ? (
        <img
          src={APP_CONFIG.logoUrl}
          alt="YASHI HALLS"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="text-xs font-bold text-[#d81b76]">YH</span>
      )}
    </div>
  );
};

interface PublicInfoPagesProps {
  page: PublicPageId;
  activeGuideSlug: string | null;
  onNavigatePage: (page: PublicPageId, guideSlug?: string | null) => void;
  onBackHome: () => void;
  onOpenAuth: (mode: 'signin' | 'signup') => void;
}

export const PublicInfoPages: React.FC<PublicInfoPagesProps> = ({
  page,
  activeGuideSlug,
  onNavigatePage,
  onBackHome,
  onOpenAuth,
}) => {
  const { lang, t } = useLanguage();
  const content = SITE_PAGES_CONTENT[lang] || SITE_PAGES_CONTENT.en;

  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  // Contact form state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactTopic, setContactTopic] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const navItems: { id: PublicPageId; label: string }[] = [
    { id: 'guides', label: content.nav.guides },
    { id: 'about', label: content.nav.about },
    { id: 'privacy', label: content.nav.privacy },
    { id: 'terms', label: content.nav.terms },
    { id: 'contact', label: content.nav.contact },
  ];

  const categories = useMemo(() => {
    const unique = Array.from(new Set(content.guides.articles.map((a) => a.category)));
    return unique;
  }, [content.guides.articles]);

  const filteredArticles = useMemo(() => {
    if (selectedCategory === 'ALL') return content.guides.articles;
    return content.guides.articles.filter((a) => a.category === selectedCategory);
  }, [content.guides.articles, selectedCategory]);

  const activeArticle = useMemo(() => {
    if (!activeGuideSlug) return null;
    return content.guides.articles.find((a) => a.slug === activeGuideSlug) || null;
  }, [activeGuideSlug, content.guides.articles]);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundFX.playClick();
    const topicText = contactTopic || content.contact.topics[0] || 'General Question';
    const lines = [
      `Hello YASHI HALLS Support!`,
      `Name: ${contactName.trim()}`,
      contactEmail.trim() ? `Email: ${contactEmail.trim()}` : '',
      `Topic: ${topicText}`,
      `Message: ${contactMessage.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');

    const waUrl = `https://wa.me/${APP_CONFIG.ownerNumberFull}?text=${encodeURIComponent(lines)}`;
    setContactSubmitted(true);
    try {
      const a = document.createElement('a');
      a.href = waUrl;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.click();
    } catch {}
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-gradient-to-b from-[#fdebf3] via-[#f8effc] to-[#ebe6ff] text-[#241428] flex flex-col selection:bg-pink-200 selection:text-[#241428]">
      {/* Sticky Header */}
      <header className="sticky top-0 z-40 w-full bg-[#fff5f9]/85 backdrop-blur-md border-b border-pink-200/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-pink-50 border border-pink-200/90 text-xs sm:text-sm font-semibold text-[#5c4964] hover:text-[#d81b76] shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">{content.nav.home}</span>
            </button>
            <button
              type="button"
              onClick={onBackHome}
              className="flex items-center gap-2 text-base font-bold tracking-tight text-[#241428] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BrandLogo sizeClass="w-8 h-8" />
              <span className="hidden sm:inline">
                YASHI <span className="text-[#d81b76]">HALLS</span>
              </span>
            </button>
          </div>

          <nav className="hidden lg:flex items-center gap-5 text-sm font-medium text-[#5c4964]">
            {navItems.map((item) => {
              const active = page === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    soundFX.playClick();
                    onNavigatePage(item.id, null);
                  }}
                  className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active ? 'text-[#d81b76] font-bold' : 'hover:text-[#d81b76]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <LanguageSwitcher compact variant="light" />
            <button
              type="button"
              onClick={() => onOpenAuth('signin')}
              className="px-3.5 py-2 rounded-xl bg-white hover:bg-pink-50 border border-pink-300/90 text-[#c8186c] text-xs sm:text-sm font-semibold shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {content.nav.signIn}
            </button>
          </div>
        </div>

        {/* Mobile horizontal sub-nav */}
        <div className="lg:hidden border-t border-pink-100/80 px-4 py-2 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {navItems.map((item) => {
            const active = page === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  onNavigatePage(item.id, null);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-[#ec4899] to-[#a855f7] text-white shadow-xs'
                    : 'bg-white text-[#5c4964] border border-pink-200/70'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-10 sm:py-14">
        {/* PRIVACY POLICY & TERMS */}
        {(page === 'privacy' || page === 'terms') && (
          <motion.article
            key={page}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, ease: SLIDE_EASE }}
            className="space-y-6"
          >
            <div className="rounded-3xl bg-white/95 border border-pink-200/80 shadow-[0_12px_36px_rgba(192,38,211,0.08)] p-6 sm:p-10 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#d81b76]">
                {page === 'privacy' ? (
                  <ShieldCheck className="w-4 h-4" />
                ) : (
                  <FileText className="w-4 h-4" />
                )}
                <span>{content[page].kicker}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#241428]">
                {content[page].title}
              </h1>
              <p className="text-xs font-semibold text-[#8a7594]">{content[page].updated}</p>
              <p className="text-sm sm:text-base leading-relaxed text-[#5c4964] max-w-3xl">
                {content[page].intro}
              </p>
            </div>

            <div className="space-y-4">
              {content[page].sections.map((section, idx) => (
                <motion.section
                  key={section.title}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -32 : 32 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.45, ease: SLIDE_EASE }}
                  className="rounded-3xl bg-white/95 border border-pink-200/70 shadow-[0_8px_24px_rgba(216,27,118,0.05)] p-6 sm:p-8 space-y-3"
                >
                  <h2 className="text-lg sm:text-xl font-bold text-[#241428]">{section.title}</h2>
                  {section.paragraphs.map((p, i) => (
                    <p key={i} className="text-sm sm:text-[15px] leading-relaxed text-[#5c4964]">
                      {p}
                    </p>
                  ))}
                  {section.bullets && (
                    <ul className="space-y-2 pt-1">
                      {section.bullets.map((b, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm text-[#47354e]">
                          <CheckCircle2 className="w-4 h-4 text-[#d81b76] shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.section>
              ))}
            </div>

            <div className="rounded-2xl bg-[#fdf7fb] border border-pink-200/80 p-5 flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-[#5c4964]">
                {page === 'privacy' ? content.contact.intro : content.guides.ctaBody}
              </p>
              <button
                type="button"
                onClick={() => onNavigatePage('contact', null)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#ec4899] via-[#c026d3] to-[#9333ea] text-white text-sm font-semibold shadow-sm cursor-pointer"
              >
                <span>{content.nav.contact}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.article>
        )}

        {/* ABOUT US */}
        {page === 'about' && (
          <motion.div
            key="about"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, ease: SLIDE_EASE }}
            className="space-y-8"
          >
            <div className="rounded-3xl bg-white/95 border border-pink-200/80 shadow-[0_14px_40px_rgba(192,38,211,0.09)] p-6 sm:p-10 space-y-5">
              <div className="flex items-center gap-3">
                <BrandLogo sizeClass="w-12 h-12" />
                <div>
                  <p className="text-xs font-semibold text-[#d81b76]">{content.about.kicker}</p>
                  <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#241428]">
                    {content.about.title}
                  </h1>
                </div>
              </div>
              <p className="text-sm sm:text-base leading-relaxed text-[#5c4964] max-w-3xl">
                {content.about.intro}
              </p>
            </div>

            <motion.section
              initial={{ opacity: 0, x: 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, ease: SLIDE_EASE }}
              className="rounded-3xl bg-white/95 border border-pink-200/70 shadow-[0_8px_28px_rgba(216,27,118,0.06)] p-6 sm:p-9 space-y-3"
            >
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#c026d3]">
                <Sparkles className="w-4 h-4" />
                <span>{content.about.missionTitle}</span>
              </div>
              <p className="text-sm sm:text-base leading-relaxed text-[#5c4964]">
                {content.about.missionBody}
              </p>
            </motion.section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {content.about.values.map((val, idx) => (
                <motion.div
                  key={val.title}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -32 : 32 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.45, ease: SLIDE_EASE }}
                  className="rounded-3xl bg-white/95 border border-pink-200/70 shadow-[0_8px_24px_rgba(216,27,118,0.05)] p-6 space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#ec4899] via-[#c026d3] to-[#9333ea] text-white flex items-center justify-center shadow-sm">
                    {idx === 0 ? (
                      <LockKeyhole className="w-5 h-5" />
                    ) : idx === 1 ? (
                      <Globe className="w-5 h-5" />
                    ) : idx === 2 ? (
                      <Cloud className="w-5 h-5" />
                    ) : (
                      <Palette className="w-5 h-5" />
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-[#241428]">{val.title}</h3>
                  <p className="text-sm leading-relaxed text-[#5c4964]">{val.body}</p>
                </motion.div>
              ))}
            </div>

            <div className="rounded-3xl bg-white/95 border border-pink-200/70 shadow-[0_8px_28px_rgba(192,38,211,0.06)] p-6 sm:p-8 space-y-5">
              <h2 className="text-lg font-bold text-[#241428]">{content.about.highlightsTitle}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {content.about.highlights.map((h) => (
                  <div
                    key={h.label}
                    className="rounded-2xl bg-[#fdf7fb] border border-pink-200/70 p-4 space-y-1"
                  >
                    <p className="text-xs font-medium text-[#705b78]">{h.label}</p>
                    <p className="text-sm font-bold text-[#241428]">{h.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-gradient-to-r from-[#fff0f7] via-[#fcf4ff] to-[#f2ecff] border border-pink-200/80 p-7 sm:p-9 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
              <div className="space-y-1.5">
                <h2 className="text-xl font-bold text-[#241428]">{content.about.ctaTitle}</h2>
                <p className="text-sm text-[#5c4964]">{content.about.ctaBody}</p>
              </div>
              <button
                type="button"
                onClick={onBackHome}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#ec4899] via-[#c026d3] to-[#9333ea] text-white text-sm font-semibold shadow-[0_8px_20px_rgba(192,38,211,0.24)] whitespace-nowrap cursor-pointer"
              >
                {content.about.ctaButton}
              </button>
            </div>
          </motion.div>
        )}

        {/* CONTACT US */}
        {page === 'contact' && (
          <motion.div
            key="contact"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, ease: SLIDE_EASE }}
            className="space-y-8"
          >
            <div className="rounded-3xl bg-white/95 border border-pink-200/80 shadow-[0_12px_36px_rgba(192,38,211,0.08)] p-6 sm:p-10 space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#d81b76]">
                <Mail className="w-4 h-4" />
                <span>{content.contact.kicker}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#241428]">
                {content.contact.title}
              </h1>
              <p className="text-sm sm:text-base leading-relaxed text-[#5c4964] max-w-2xl">
                {content.contact.intro}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Direct channels */}
              <div className="lg:col-span-5 space-y-4">
                <div className="rounded-3xl bg-white/95 border border-pink-200/70 shadow-[0_8px_24px_rgba(216,27,118,0.05)] p-6 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#ec4899] to-[#a855f7] text-white flex items-center justify-center">
                    <PhoneCall className="w-5 h-5" />
                  </div>
                  <h2 className="text-lg font-bold text-[#241428]">{content.contact.whatsappTitle}</h2>
                  <p className="text-sm text-[#5c4964]">{content.contact.whatsappDesc}</p>
                  <p className="text-sm font-bold text-[#d81b76] tabular-nums">{APP_CONFIG.ownerNumber}</p>
                  <a
                    href={`https://wa.me/${APP_CONFIG.ownerNumberFull}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#ec4899] via-[#c026d3] to-[#9333ea] text-white text-xs sm:text-sm font-semibold shadow-sm"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{content.contact.whatsappBtn}</span>
                  </a>
                </div>

                <div className="rounded-3xl bg-white/95 border border-pink-200/70 shadow-[0_8px_24px_rgba(216,27,118,0.05)] p-6 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-pink-100 text-[#d81b76] flex items-center justify-center">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <h2 className="text-lg font-bold text-[#241428]">{content.contact.channelTitle}</h2>
                  <p className="text-sm text-[#5c4964]">{content.contact.channelDesc}</p>
                  <a
                    href={APP_CONFIG.whatsappChannelUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-pink-50 border border-pink-300/90 text-[#c8186c] text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <span>{content.contact.channelBtn}</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>

                <div className="rounded-3xl bg-[#fdf7fb] border border-pink-200/70 p-5 flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#c026d3] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-[#241428]">{content.contact.hoursTitle}</p>
                    <p className="text-xs sm:text-sm text-[#5c4964] mt-0.5">{content.contact.hoursBody}</p>
                  </div>
                </div>
              </div>

              {/* Direct message form */}
              <div className="lg:col-span-7">
                <form
                  onSubmit={handleContactSubmit}
                  className="rounded-3xl bg-white/95 border border-pink-200/80 shadow-[0_12px_36px_rgba(192,38,211,0.08)] p-6 sm:p-8 space-y-5"
                >
                  <div className="space-y-1">
                    <h2 className="text-xl font-bold text-[#241428]">{content.contact.formTitle}</h2>
                    <p className="text-sm text-[#5c4964]">{content.contact.formDesc}</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#47354e] mb-1.5">
                        {content.contact.nameLabel}
                      </label>
                      <input
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder={content.contact.namePlaceholder}
                        className="w-full bg-[#fdf9fc] border border-pink-200/80 rounded-xl px-3.5 py-2.5 text-sm text-[#241428] placeholder-[#9e89a6] focus:outline-none focus:border-[#d81b76] focus:ring-2 focus:ring-pink-200/60"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#47354e] mb-1.5">
                        {content.contact.emailLabel}
                      </label>
                      <input
                        type="email"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder={content.contact.emailPlaceholder}
                        className="w-full bg-[#fdf9fc] border border-pink-200/80 rounded-xl px-3.5 py-2.5 text-sm text-[#241428] placeholder-[#9e89a6] focus:outline-none focus:border-[#d81b76] focus:ring-2 focus:ring-pink-200/60"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#47354e] mb-1.5">
                      {content.contact.topicLabel}
                    </label>
                    <select
                      value={contactTopic || content.contact.topics[0]}
                      onChange={(e) => setContactTopic(e.target.value)}
                      className="w-full bg-[#fdf9fc] border border-pink-200/80 rounded-xl px-3.5 py-2.5 text-sm text-[#241428] focus:outline-none focus:border-[#d81b76] focus:ring-2 focus:ring-pink-200/60"
                    >
                      {content.contact.topics.map((topic) => (
                        <option key={topic} value={topic}>
                          {topic}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#47354e] mb-1.5">
                      {content.contact.messageLabel}
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder={content.contact.messagePlaceholder}
                      className="w-full bg-[#fdf9fc] border border-pink-200/80 rounded-xl px-3.5 py-2.5 text-sm text-[#241428] placeholder-[#9e89a6] focus:outline-none focus:border-[#d81b76] focus:ring-2 focus:ring-pink-200/60 resize-none"
                    />
                  </div>

                  {contactSubmitted && (
                    <div className="p-3.5 rounded-xl bg-fuchsia-50 border border-fuchsia-200 text-xs sm:text-sm font-medium text-[#9333ea] flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>{content.contact.sentNotice}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-[#ec4899] via-[#c026d3] to-[#9333ea] hover:from-[#db2777] hover:to-[#7e22ce] text-white font-semibold text-sm shadow-[0_8px_20px_rgba(192,38,211,0.24)] flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>{content.contact.sendBtn}</span>
                  </button>
                </form>
              </div>
            </div>
          </motion.div>
        )}

        {/* GUIDES & BLOG */}
        {page === 'guides' && !activeArticle && (
          <motion.div
            key="guides-list"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, ease: SLIDE_EASE }}
            className="space-y-8"
          >
            <div className="rounded-3xl bg-white/95 border border-pink-200/80 shadow-[0_12px_36px_rgba(192,38,211,0.08)] p-6 sm:p-10 space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#d81b76]">
                <BookOpen className="w-4 h-4" />
                <span>{content.guides.kicker}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#241428]">
                {content.guides.title}
              </h1>
              <p className="text-sm sm:text-base leading-relaxed text-[#5c4964] max-w-2xl">
                {content.guides.intro}
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => {
                    soundFX.playClick();
                    setSelectedCategory('ALL');
                  }}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    selectedCategory === 'ALL'
                      ? 'bg-gradient-to-r from-[#ec4899] to-[#a855f7] text-white shadow-xs'
                      : 'bg-[#fdf7fb] text-[#5c4964] border border-pink-200/80 hover:border-pink-300'
                  }`}
                >
                  {content.guides.allFilter}
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      soundFX.playClick();
                      setSelectedCategory(cat);
                    }}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-gradient-to-r from-[#ec4899] to-[#a855f7] text-white shadow-xs'
                        : 'bg-[#fdf7fb] text-[#5c4964] border border-pink-200/80 hover:border-pink-300'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredArticles.map((article, idx) => (
                <motion.article
                  key={article.slug}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -32 : 32 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.45, ease: SLIDE_EASE }}
                  className="rounded-3xl bg-white/95 border border-pink-200/70 shadow-[0_8px_26px_rgba(216,27,118,0.06)] p-6 sm:p-7 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#c026d3] bg-fuchsia-50 border border-fuchsia-200/80 px-2.5 py-0.5 rounded-full">
                        {article.category}
                      </span>
                      <span className="text-[#8a7594]">
                        {article.date} · {article.readTime}
                      </span>
                    </div>
                    <h2 className="text-lg sm:text-xl font-bold text-[#241428] leading-snug">
                      {article.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-[#5c4964]">{article.excerpt}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      soundFX.playClick();
                      onNavigatePage('guides', article.slug);
                    }}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#d81b76] hover:text-[#b1145e] w-fit cursor-pointer"
                  >
                    <span>{content.nav.readArticle}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.article>
              ))}
            </div>

            <div className="rounded-3xl bg-gradient-to-r from-[#fff0f7] via-[#fcf4ff] to-[#f2ecff] border border-pink-200/80 p-7 sm:p-9 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
              <div className="space-y-1.5">
                <h2 className="text-xl font-bold text-[#241428]">{content.guides.ctaTitle}</h2>
                <p className="text-sm text-[#5c4964]">{content.guides.ctaBody}</p>
              </div>
              <button
                type="button"
                onClick={() => onNavigatePage('contact', null)}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#ec4899] via-[#c026d3] to-[#9333ea] text-white text-sm font-semibold shadow-sm whitespace-nowrap cursor-pointer"
              >
                {content.guides.ctaBtn}
              </button>
            </div>
          </motion.div>
        )}

        {/* SINGLE GUIDE ARTICLE READER */}
        {page === 'guides' && activeArticle && (
          <motion.article
            key={activeArticle.slug}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, ease: SLIDE_EASE }}
            className="max-w-3xl mx-auto space-y-6"
          >
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                onNavigatePage('guides', null);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-pink-50 border border-pink-200 text-xs sm:text-sm font-semibold text-[#5c4964] hover:text-[#d81b76] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{content.nav.allGuides}</span>
            </button>

            <div className="rounded-3xl bg-white/95 border border-pink-200/80 shadow-[0_12px_36px_rgba(192,38,211,0.08)] p-6 sm:p-10 space-y-6">
              <div className="space-y-3 border-b border-pink-100 pb-6">
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="font-semibold text-[#c026d3] bg-fuchsia-50 border border-fuchsia-200/80 px-2.5 py-0.5 rounded-full">
                    {activeArticle.category}
                  </span>
                  <span className="text-[#8a7594]">
                    {activeArticle.date} · {activeArticle.readTime}
                  </span>
                </div>
                <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#241428] leading-tight">
                  {activeArticle.title}
                </h1>
                <p className="text-sm sm:text-base text-[#5c4964] leading-relaxed">
                  {activeArticle.excerpt}
                </p>
              </div>

              <div className="space-y-7">
                {activeArticle.sections.map((sec) => (
                  <section key={sec.heading} className="space-y-3">
                    <h2 className="text-lg sm:text-xl font-bold text-[#241428]">{sec.heading}</h2>
                    {sec.body.map((p, i) => (
                      <p key={i} className="text-sm sm:text-[15px] leading-relaxed text-[#47354e]">
                        {p}
                      </p>
                    ))}
                    {sec.tips && (
                      <div className="rounded-2xl bg-[#fdf7fb] border border-pink-200/70 p-4 space-y-2 mt-2">
                        {sec.tips.map((tip, i) => (
                          <div key={i} className="flex items-start gap-2.5 text-sm text-[#47354e]">
                            <CheckCircle2 className="w-4 h-4 text-[#d81b76] shrink-0 mt-0.5" />
                            <span>{tip}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </section>
                ))}
              </div>
            </div>
          </motion.article>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-pink-200/70 bg-white/80 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <button
            type="button"
            onClick={onBackHome}
            className="flex items-center gap-2 text-sm font-bold text-[#241428] cursor-pointer"
          >
            <BrandLogo sizeClass="w-7 h-7" />
            <span>
              YASHI <span className="text-[#d81b76]">HALLS</span>
            </span>
          </button>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#5c4964]">
            <button type="button" onClick={onBackHome} className="hover:text-[#d81b76] cursor-pointer">
              {content.nav.home}
            </button>
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigatePage(item.id, null)}
                className={`hover:text-[#d81b76] cursor-pointer ${
                  page === item.id ? 'text-[#d81b76] font-bold' : ''
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <p className="text-xs text-[#8a7594]">
            © {new Date().getFullYear()} YASHI HALLS. {t.footerRights}
          </p>
        </div>
      </footer>
    </div>
  );
};
