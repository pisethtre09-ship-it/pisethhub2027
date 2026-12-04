import { FormEvent, useEffect, useState } from 'react';
import { X, Plus, Pencil, Trash2, RotateCcw, ExternalLink } from 'lucide-react';
import { AppCategory, CATEGORIES, HubApp, Language } from '../types';
import { CATEGORY_LABELS, UI_COPY } from '../data/i18n';

interface ManageAppsModalProps {
  isOpen: boolean;
  lang: Language;
  apps: HubApp[];
  initialEditApp: HubApp | null;
  onClose: () => void;
  onAddApp: (app: Omit<HubApp, 'id' | 'createdAt' | 'emblemKey'>) => void;
  onUpdateApp: (id: string, updates: Partial<HubApp>) => void;
  onDeleteApp: (id: string) => void;
  onRestoreDefaults: () => void;
}

export function ManageAppsModal({
  isOpen,
  lang,
  apps,
  initialEditApp,
  onClose,
  onAddApp,
  onUpdateApp,
  onDeleteApp,
  onRestoreDefaults,
}: ManageAppsModalProps) {
  const t = UI_COPY[lang];
  const [activeTab, setActiveTab] = useState<'form' | 'list'>('form');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<AppCategory>('AI');
  const [url, setUrl] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    if (initialEditApp) {
      setEditingId(initialEditApp.id);
      setName(initialEditApp.name);
      setDescription(lang === 'km' ? initialEditApp.descriptionKm : initialEditApp.descriptionEn);
      setCategory(initialEditApp.category);
      setUrl(initialEditApp.url);
      setActiveTab('form');
      setErrorMsg('');
    } else {
      resetForm();
      setActiveTab('form');
    }
  }, [isOpen, initialEditApp, lang]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const resetForm = () => {
    setEditingId(null);
    setName('');
    setDescription('');
    setCategory('AI');
    setUrl('');
    setErrorMsg('');
  };

  const startEditing = (app: HubApp) => {
    setEditingId(app.id);
    setName(app.name);
    setDescription(lang === 'km' ? app.descriptionKm : app.descriptionEn);
    setCategory(app.category);
    setUrl(app.url);
    setErrorMsg('');
    setActiveTab('form');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedDesc = description.trim();
    const trimmedUrl = url.trim();

    if (!trimmedName) {
      setErrorMsg(t.nameError);
      return;
    }

    let validUrl = trimmedUrl;
    if (validUrl && !/^https?:\/\//i.test(validUrl)) {
      validUrl = `https://${validUrl}`;
    }

    try {
      const parsed = new URL(validUrl);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        setErrorMsg(t.urlError);
        return;
      }
    } catch {
      setErrorMsg(t.urlError);
      return;
    }

    if (editingId) {
      onUpdateApp(editingId, {
        name: trimmedName,
        ...(lang === 'km'
          ? { descriptionKm: trimmedDesc || trimmedName }
          : { descriptionEn: trimmedDesc || trimmedName }),
        category,
        url: validUrl,
      });
      resetForm();
      setActiveTab('list');
    } else {
      onAddApp({
        name: trimmedName,
        descriptionKm: trimmedDesc || trimmedName,
        descriptionEn: trimmedDesc || trimmedName,
        category,
        url: validUrl,
      });
      resetForm();
      setActiveTab('list');
    }
  };

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="manage-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl bg-[#0A1322] border border-white/[0.12] shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-white/[0.08]">
          <div>
            <h2 id="manage-modal-title" className="font-display text-xl font-bold text-white">
              {t.manageModalTitle}
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              {t.manageModalSub}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeBtn}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Segmented Tab Controls */}
        <div className="px-6 pt-4 pb-2 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-white/[0.04] border border-white/[0.08]">
            <button
              type="button"
              onClick={() => setActiveTab('form')}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'form'
                  ? 'bg-sky-500 text-slate-950 font-semibold'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {editingId ? t.saveChanges : t.tabAdd}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('list')}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'list'
                  ? 'bg-sky-500 text-slate-950 font-semibold'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {t.tabList} ({apps.length})
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              onRestoreDefaults();
              resetForm();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-amber-300 hover:text-amber-200 hover:bg-amber-500/10 border border-amber-400/20 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t.restoreDefaults}</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {activeTab === 'form' ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMsg && (
                <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-400/30 text-xs sm:text-sm text-rose-200">
                  {errorMsg}
                </div>
              )}

              <div>
                <label htmlFor="app-name" className="block text-xs font-medium text-slate-300 mb-1.5">
                  {t.fieldName}
                </label>
                <input
                  id="app-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.fieldNamePlaceholder}
                  className="w-full px-4 py-2.5 rounded-lg bg-[#050B14] border border-white/[0.12] focus:border-sky-400 focus:outline-none text-sm text-white placeholder:text-slate-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="app-category" className="block text-xs font-medium text-slate-300 mb-1.5">
                    {t.fieldCategory}
                  </label>
                  <select
                    id="app-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as AppCategory)}
                    className="w-full px-4 py-2.5 rounded-lg bg-[#050B14] border border-white/[0.12] focus:border-sky-400 focus:outline-none text-sm text-white"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat} className="bg-[#0A1322] text-white">
                        {CATEGORY_LABELS[cat][lang]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="app-url" className="block text-xs font-medium text-slate-300 mb-1.5">
                    {t.fieldUrl}
                  </label>
                  <input
                    id="app-url"
                    type="text"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder={t.fieldUrlPlaceholder}
                    className="w-full px-4 py-2.5 rounded-lg bg-[#050B14] border border-white/[0.12] focus:border-sky-400 focus:outline-none text-sm font-mono-code text-white placeholder:text-slate-500"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="app-desc" className="block text-xs font-medium text-slate-300 mb-1.5">
                  {t.fieldDesc}
                </label>
                <textarea
                  id="app-desc"
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder={t.fieldDescPlaceholder}
                  className="w-full px-4 py-2.5 rounded-lg bg-[#050B14] border border-white/[0.12] focus:border-sky-400 focus:outline-none text-sm text-white placeholder:text-slate-500 resize-none"
                />
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-end gap-3">
                {editingId && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-4 py-2.5 rounded-lg border border-white/[0.12] text-xs sm:text-sm font-medium text-slate-300 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
                  >
                    {t.cancelEdit}
                  </button>
                )}
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Plus className="w-4 h-4" />
                  <span>{editingId ? t.saveChanges : t.addSubmit}</span>
                </button>
              </div>
            </form>
          ) : (
            <div className="divide-y divide-white/[0.08]">
              {apps.map((app) => (
                <div
                  key={app.id}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-display font-semibold text-sm text-white truncate">
                        {app.name}
                      </span>
                      <span aria-hidden="true" className="text-slate-600">·</span>
                      <span className="text-xs text-sky-300/90 whitespace-nowrap">
                        {CATEGORY_LABELS[app.category]?.[lang] ?? app.category}
                      </span>
                    </div>
                    <a
                      href={app.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono-code text-xs text-slate-400 hover:text-sky-300 truncate max-w-full mt-1"
                    >
                      <span className="truncate">{app.url}</span>
                      <ExternalLink className="w-3 h-3 shrink-0" />
                    </a>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => startEditing(app)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] text-xs font-medium text-slate-200 transition-colors cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      <span>{t.editBtn}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteApp(app.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 border border-rose-400/25 text-xs font-medium text-rose-200 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>{t.deleteBtn}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
