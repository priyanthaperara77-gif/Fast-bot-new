import React from 'react';
import { Globe } from 'lucide-react';
import { LANGUAGE_OPTIONS, useLanguage } from '../context/LanguageContext';
import { soundFX } from '../utils/sound';

interface LanguageSwitcherProps {
  compact?: boolean;
  className?: string;
  variant?: 'dark' | 'light';
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  compact = false,
  className = '',
  variant = 'dark',
}) => {
  const { lang, setLang, t } = useLanguage();
  const isLight = variant === 'light';

  return (
    <div
      role="group"
      aria-label={t.languageLabel}
      className={`inline-flex items-center gap-0.5 p-1 rounded-xl border ${
        isLight
          ? 'bg-white/95 border-pink-200/80 shadow-[0_2px_10px_rgba(216,27,118,0.06)]'
          : 'bg-white/[0.04] border-white/10'
      } ${className}`}
    >
      {!compact && (
        <span
          className={`inline-flex items-center gap-1.5 pl-2 pr-1.5 text-xs whitespace-nowrap shrink-0 ${
            isLight ? 'text-[#7c6785]' : 'text-neutral-400'
          }`}
        >
          <Globe className={`w-3.5 h-3.5 ${isLight ? 'text-[#d81b76]' : ''}`} />
          <span className="hidden sm:inline">{t.languageLabel}</span>
        </span>
      )}
      {LANGUAGE_OPTIONS.map((opt) => {
        const active = lang === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => {
              soundFX.playClick();
              setLang(opt.code);
            }}
            aria-pressed={active}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              active
                ? isLight
                  ? 'bg-gradient-to-r from-[#ec4899] to-[#a855f7] text-white shadow-sm'
                  : 'bg-emerald-500 text-[#04140d]'
                : isLight
                ? 'text-[#4d3b54] hover:text-[#241428] hover:bg-pink-50'
                : 'text-neutral-300 hover:text-white hover:bg-white/[0.06]'
            }`}
          >
            {compact ? opt.short : opt.label}
          </button>
        );
      })}
    </div>
  );
};
