/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Plus } from 'lucide-react';
import { AppCategory, CATEGORIES, DEFAULT_APPS, HubApp, Language } from './types';
import { CATEGORY_LABELS, UI_COPY } from './data/i18n';
import { PS1BootIntro } from './components/PS1BootIntro';
import { AppCard3D } from './components/AppCard3D';
import { ManageAppsModal } from './components/ManageAppsModal';
import { CreatorSection } from './components/CreatorSection';

const STORAGE_KEY = 'trypiseth_hub_apps_v1';
const LANG_STORAGE_KEY = 'trypiseth_hub_lang_v1';
const OFFICIAL_LOGO_PATH = '/assets/aistudio/Glossy_PisethHub_Tech_Logo_3fd91ad6.png';

function loadStoredApps(): HubApp[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_APPS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return DEFAULT_APPS;
  } catch {
    return DEFAULT_APPS;
  }
}

function loadStoredLang(): Language {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    return saved === 'en' ? 'en' : 'km';
  } catch {
    return 'km';
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>(loadStoredLang);
  const [apps, setApps] = useState<HubApp[]>(loadStoredApps);
  const [showBootIntro, setShowBootIntro] = useState(true);
  const [activeFilter, setActiveFilter] = useState<'ALL' | AppCategory>('ALL');
  const [isManageOpen, setIsManageOpen] = useState(false);
  const [editingApp, setEditingApp] = useState<HubApp | null>(null);
  const [logoError, setLogoError] = useState(false);

  const t = UI_COPY[lang];

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(apps));
    } catch {
      // Ignore storage quota issues
    }
  }, [apps]);

  useEffect(() => {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
      document.documentElement.lang = lang;
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    const currentUrl = window.location.origin + window.location.pathname;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = currentUrl;

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = currentUrl;
  }, []);

  const availableCategories = useMemo(() => {
    const set = new Set(apps.map((a) => a.category));
    return CATEGORIES.filter((c) => set.has(c));
  }, [apps]);

  const filteredApps = useMemo(() => {
    if (activeFilter === 'ALL') return apps;
    return apps.filter((app) => app.category === activeFilter);
  }, [apps, activeFilter]);

  const handleAddApp = (newApp: Omit<HubApp, 'id' | 'createdAt' | 'emblemKey'>) => {
    const item: HubApp = {
      ...newApp,
      id: `app-${Date.now()}`,
      emblemKey: 'custom',
      createdAt: Date.now(),
    };
    setApps((prev) => [...prev, item]);
    setActiveFilter('ALL');
  };

  const handleUpdateApp = (id: string, updates: Partial<HubApp>) => {
    setApps((prev) =>
      prev.map((app) => (app.id === id ? { ...app, ...updates } : app))
    );
  };

  const handleDeleteApp = (id: string) => {
    setApps((prev) => prev.filter((app) => app.id !== id));
  };

  const handleRestoreDefaults = () => {
    setApps(DEFAULT_APPS);
    setActiveFilter('ALL');
  };

  const openManageNew = () => {
    setEditingApp(null);
    setIsManageOpen(true);
  };

  const openManageForApp = (app: HubApp) => {
    setEditingApp(app);
    setIsManageOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#050B14] text-slate-100 flex flex-col">
      <AnimatePresence>
        {showBootIntro && (
          <PS1BootIntro
            lang={lang}
            onToggleLang={setLang}
            onComplete={() => setShowBootIntro(false)}
          />
        )}
      </AnimatePresence>

      <motion.div
        initial={false}
        animate={{ opacity: showBootIntro ? 0 : 1 }}
        transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
        className="flex flex-col flex-1"
      >

      {/* Top Navigation Bar — 3-Zone Contract */}
      <header className="sticky top-0 z-30 bg-[#050B14]/85 backdrop-blur-xl border-b border-white/[0.08]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#ecosystem"
            className="font-display text-lg sm:text-xl font-bold tracking-tight text-white whitespace-nowrap shrink-0 hover:text-sky-300 transition-colors"
          >
            TryPiseth Hub™
          </a>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300">
            <a
              href="#ecosystem"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {t.navEcosystem}
            </a>
            <a
              href="#apps"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {t.navApps}
            </a>
            <a
              href="#creator"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {t.navCreator}
            </a>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={openManageNew}
              className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
            >
              <span className="truncate max-w-[190px] sm:max-w-none">{t.manageBtn}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Ecosystem Section */}
        <section id="ecosystem" className="relative overflow-hidden border-b border-white/[0.06]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 75% 55% at 72% 28%, rgba(14, 165, 233, 0.14), rgba(245, 158, 11, 0.05) 45%, transparent 75%)',
            }}
          />

          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-18">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Column: Typographic Hierarchy & Controls */}
              <div className="lg:col-span-7 space-y-6">
                <p className="text-xs sm:text-sm font-medium text-sky-400 tracking-wide">
                  {t.heroKicker}
                </p>

                <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.16] text-balance">
                  {t.heroHeading}
                </h1>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                  {t.heroLead}
                </p>

                {/* Workspace Toolbar: Language Switcher + Replay Intro */}
                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <div
                    className="inline-flex items-center gap-1 p-1 rounded-lg bg-white/[0.04] border border-white/[0.1]"
                    role="group"
                    aria-label="Language switch"
                  >
                    <button
                      type="button"
                      onClick={() => setLang('km')}
                      className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        lang === 'km'
                          ? 'bg-sky-500 text-slate-950 font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      ភាសាខ្មែរ
                    </button>
                    <button
                      type="button"
                      onClick={() => setLang('en')}
                      className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        lang === 'en'
                          ? 'bg-sky-500 text-slate-950 font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      English
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Column: Official Glossy PisethHub Tech Logo Showcase */}
              <div className="lg:col-span-5 flex items-center justify-center">
                <div className="w-full rounded-2xl glass-card-surface border border-white/[0.1] p-6 sm:p-8 flex flex-col items-center justify-center min-h-[240px]">
                  {!logoError ? (
                    <img
                      src={OFFICIAL_LOGO_PATH}
                      alt="TryPiseth Hub Official Tech Logo"
                      referrerPolicy="no-referrer"
                      onError={() => setLogoError(true)}
                      className="w-full max-w-[360px] h-auto object-contain drop-shadow-[0_14px_30px_rgba(0,0,0,0.65)]"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-3 text-center py-8">
                      <div className="w-16 h-16 rotate-45 rounded-xl bg-gradient-to-br from-sky-400 to-amber-400 p-[2px]">
                        <div className="w-full h-full rounded-[10px] bg-[#050B14] flex items-center justify-center">
                          <span className="-rotate-45 font-display text-2xl font-bold text-white">
                            TP
                          </span>
                        </div>
                      </div>
                      <span className="font-display text-xl font-bold text-white">
                        TryPiseth Hub™
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Dynamic App Store Cards Section */}
        <section id="apps" className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span>TryPiseth.LLC</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-code tabular-nums text-sky-300">
                  {t.appsCountLabel(filteredApps.length)}
                </span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                {t.appsSectionTitle}
              </h2>
              <p className="text-sm text-slate-400 max-w-2xl">
                {t.appsSectionSub}
              </p>
            </div>

            {/* Category Filter Tabs */}
            <div
              className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-white/[0.04] border border-white/[0.08] self-start md:self-auto"
              role="tablist"
              aria-label="Filter applications by category"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeFilter === 'ALL'}
                onClick={() => setActiveFilter('ALL')}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeFilter === 'ALL'
                    ? 'bg-sky-500 text-slate-950 font-semibold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {t.filterAll}
              </button>
              {availableCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeFilter === cat
                      ? 'bg-sky-500 text-slate-950 font-semibold'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {CATEGORY_LABELS[cat][lang]}
                </button>
              ))}
            </div>
          </div>

          {filteredApps.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredApps.map((app, index) => (
                <AppCard3D
                  key={app.id}
                  app={app}
                  lang={lang}
                  index={index}
                  onEdit={openManageForApp}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl glass-card-surface border border-white/[0.08] p-12 text-center space-y-4">
              <p className="font-display text-lg font-semibold text-white">
                {t.emptyAppsTitle}
              </p>
              <p className="text-sm text-slate-400 max-w-md mx-auto">
                {t.emptyAppsSub}
              </p>
              <button
                type="button"
                onClick={openManageNew}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-semibold transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{t.tabAdd}</span>
              </button>
            </div>
          )}
        </section>
      </main>

      <CreatorSection lang={lang} />

      <ManageAppsModal
        isOpen={isManageOpen}
        lang={lang}
        apps={apps}
        initialEditApp={editingApp}
        onClose={() => {
          setIsManageOpen(false);
          setEditingApp(null);
        }}
        onAddApp={handleAddApp}
        onUpdateApp={handleUpdateApp}
        onDeleteApp={handleDeleteApp}
        onRestoreDefaults={handleRestoreDefaults}
      />
      </motion.div>
    </div>
  );
}
