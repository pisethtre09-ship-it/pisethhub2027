import { useState } from 'react';
import { Phone, Copy, Check, ExternalLink } from 'lucide-react';
import { Language } from '../types';
import { UI_COPY } from '../data/i18n';

interface CreatorSectionProps {
  lang: Language;
}

const PHONES = [
  { display: '088 294 9316', tel: '+855882949316' },
  { display: '097 737 7377', tel: '+855977377377' },
];

const FACEBOOK_URL = 'https://www.facebook.com/mazerseth6769/';

export function CreatorSection({ lang }: CreatorSectionProps) {
  const [copiedNumber, setCopiedNumber] = useState<string | null>(null);
  const t = UI_COPY[lang];

  const handleCopy = async (display: string) => {
    try {
      await navigator.clipboard.writeText(display);
      setCopiedNumber(display);
      window.setTimeout(() => setCopiedNumber(null), 1800);
    } catch {
      // Fallback if clipboard blocked
    }
  };

  return (
    <footer id="creator" className="border-t border-white/[0.08] bg-[#040911]">
      <div className="max-w-6xl mx-auto px-6 py-16 sm:py-20">
        <div className="rounded-2xl glass-card-surface border border-white/[0.1] p-7 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Creator Info */}
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-medium tracking-wider text-amber-300/90">
                {t.creatorKicker}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance">
                {t.creatorTitle}
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                {t.creatorBio}
              </p>
            </div>

            {/* Direct Contact Buttons */}
            <div className="lg:col-span-5 space-y-3">
              <p className="text-xs font-medium text-slate-400">{t.phoneLabel}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                {PHONES.map((phone) => (
                  <div
                    key={phone.display}
                    className="flex items-center justify-between gap-2 p-1.5 rounded-xl bg-white/[0.04] border border-white/[0.1]"
                  >
                    <a
                      href={`tel:${phone.tel}`}
                      className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-mono-code font-medium text-white hover:text-sky-300 transition-colors flex-1 min-w-0"
                    >
                      <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                      <span className="tabular-nums truncate">{phone.display}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(phone.display)}
                      aria-label={`Copy ${phone.display}`}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-xs font-medium text-slate-300 hover:text-white transition-colors shrink-0 cursor-pointer"
                    >
                      {copiedNumber === phone.display ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-300">{t.copiedText}</span>
                        </>
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                ))}

                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl bg-[#1877F2]/15 hover:bg-[#1877F2]/25 border border-[#1877F2]/35 text-sm font-medium text-sky-100 transition-colors"
                >
                  <span className="flex items-center gap-2.5 truncate">
                    <svg className="w-4 h-4 text-[#3897F0] shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                    <span className="truncate">{t.facebookBtn}</span>
                  </span>
                  <ExternalLink className="w-4 h-4 text-sky-300 shrink-0" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Quiet Footer Bottom Row */}
        <div className="mt-10 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <span className="font-display font-semibold text-slate-200">TryPiseth Hub™</span>
          <span>{t.footerLegal}</span>
        </div>
      </div>
    </footer>
  );
}
