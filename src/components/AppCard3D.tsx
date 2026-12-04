import { MouseEvent, useState } from 'react';
import { ArrowUpRight, Pencil } from 'lucide-react';
import { HubApp, Language } from '../types';
import { CATEGORY_LABELS, UI_COPY } from '../data/i18n';
import { AppEmblem } from './AppEmblem';

interface AppCard3DProps {
  app: HubApp;
  lang: Language;
  index: number;
  onEdit: (app: HubApp) => void;
}

function formatHost(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

export function AppCard3D({ app, lang, index, onEdit }: AppCard3DProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  const t = UI_COPY[lang];
  const categoryLabel = CATEGORY_LABELS[app.category]?.[lang] ?? app.category;
  const description = lang === 'km' ? app.descriptionKm : app.descriptionEn || app.descriptionKm;
  const host = formatHost(app.url);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const ry = (x - 0.5) * 10; // max +/- 5 deg
    const rx = (0.5 - y) * 10;
    setTilt({
      rx,
      ry,
      gx: x * 100,
      gy: y * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  return (
    <article
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: tilt.active
          ? `perspective(1000px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) translateY(-4px)`
          : 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)',
        transition: tilt.active
          ? 'transform 120ms cubic-bezier(0.16, 1, 0.3, 1)'
          : 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className="group relative flex flex-col justify-between rounded-2xl glass-card-surface border border-white/[0.1] hover:border-sky-400/35 p-6 sm:p-7 overflow-hidden will-change-transform"
    >
      {/* Interactive 3D specular glare layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={{
          opacity: tilt.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${tilt.gx}% ${tilt.gy}%, rgba(56, 189, 248, 0.14), rgba(245, 158, 11, 0.05) 45%, transparent 72%)`,
        }}
      />

      {/* Top edge highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
      />

      <div className="relative z-10 flex flex-col gap-5">
        {/* Card header: Emblem + Quick Edit button */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <AppEmblem emblemKey={app.emblemKey} category={app.category} />
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span className="font-mono-code tabular-nums text-slate-500">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span aria-hidden="true">·</span>
                <span className="text-sky-300/90 font-medium truncate">{categoryLabel}</span>
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white mt-0.5 truncate">
                {app.name}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onEdit(app)}
            title={t.editQuick}
            aria-label={`${t.editQuick} ${app.name}`}
            className="p-2.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.08] border border-transparent hover:border-white/[0.1] transition-colors shrink-0 cursor-pointer"
          >
            <Pencil className="w-4 h-4" />
          </button>
        </div>

        {/* Description */}
        <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed min-h-[3.25rem]">
          {description}
        </p>
      </div>

      {/* Bottom Action Row */}
      <div className="relative z-10 mt-6 pt-4 border-t border-white/[0.08] flex items-center justify-between gap-4">
        <span className="font-mono-code text-xs text-slate-400 truncate max-w-[190px]">
          {host}
        </span>

        <a
          href={app.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
        >
          <span>{t.launchApp}</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>
    </article>
  );
}
