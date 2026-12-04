import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Volume2, VolumeX, ArrowRight } from 'lucide-react';
import { Language } from '../types';
import { UI_COPY } from '../data/i18n';

interface PS1BootIntroProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
  onComplete: () => void;
}

type BootStage = 'gate' | 'diamond' | 'title' | 'logo' | 'exit';

const OFFICIAL_LOGO_PATH = '/assets/aistudio/Glossy_PisethHub_Tech_Logo_3fd91ad6.png';
const PRIMARY_AUDIO_PATH = '/ps1-startup.mp3';
const FALLBACK_AUDIO_PATH = '/assets/aistudio/PS1_Startup-53860-mobiles24_f1ad1beb.mp3';

export function PS1BootIntro({ lang, onToggleLang, onComplete }: PS1BootIntroProps) {
  const [stage, setStage] = useState<BootStage>('gate');
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const timersRef = useRef<number[]>([]);
  const t = UI_COPY[lang];

  const clearAllTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => {
      clearAllTimers();
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const finishSequence = () => {
    clearAllTimers();
    setStage('exit');
    const id = window.setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      onComplete();
    }, 1200);
    timersRef.current.push(id);
  };

  const handleStartBoot = () => {
    const startAudioAndSync = (src: string, allowFallback: boolean) => {
      const audio = new Audio(src);
      audio.volume = 0.85;
      audio.muted = isMuted;
      audioRef.current = audio;

      let completed = false;
      const triggerFinishAfterAudio = () => {
        if (completed) return;
        completed = true;
        // Stay on the Official Logo for 4.5 seconds after the PS1 sound finishes
        const holdTimer = window.setTimeout(() => finishSequence(), 4500);
        timersRef.current.push(holdTimer);
      };

      audio.addEventListener('ended', triggerFinishAfterAudio, { once: true });

      audio.addEventListener(
        'error',
        () => {
          if (allowFallback) {
            audio.removeEventListener('ended', triggerFinishAfterAudio);
            startAudioAndSync(FALLBACK_AUDIO_PATH, false);
          } else {
            const silentTimer = window.setTimeout(() => triggerFinishAfterAudio(), 14000);
            timersRef.current.push(silentTimer);
          }
        },
        { once: true }
      );

      // Generous safety timer strictly bound to actual audio duration + 5s buffer
      audio.addEventListener(
        'loadedmetadata',
        () => {
          if (Number.isFinite(audio.duration) && audio.duration > 0) {
            const safetyMs = Math.ceil(audio.duration * 1000) + 5000;
            const safetyTimer = window.setTimeout(() => triggerFinishAfterAudio(), safetyMs);
            timersRef.current.push(safetyTimer);
          }
        },
        { once: true }
      );

      audio.play().catch(() => {
        if (allowFallback) {
          audio.removeEventListener('ended', triggerFinishAfterAudio);
          startAudioAndSync(FALLBACK_AUDIO_PATH, false);
        } else {
          const silentTimer = window.setTimeout(() => triggerFinishAfterAudio(), 14000);
          timersRef.current.push(silentTimer);
        }
      });
    };

    startAudioAndSync(PRIMARY_AUDIO_PATH, true);

    setStage('diamond');

    const t1 = window.setTimeout(() => setStage('title'), 4500);
    const t2 = window.setTimeout(() => setStage('logo'), 9200);
    timersRef.current.push(t1, t2);
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (audioRef.current) {
      audioRef.current.muted = nextMuted;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: stage === 'exit' ? 0 : 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.0, ease: [0.4, 0, 0.2, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050B14] text-slate-100 overflow-hidden select-none"
      role="dialog"
      aria-modal="true"
      aria-label="TryPiseth Hub Boot Intro"
    >
      {/* Subtle CRT scanline texture + deep radial depth */}
      <div className="pointer-events-none absolute inset-0 boot-scanlines opacity-60" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(14, 165, 233, 0.14) 0%, rgba(245, 158, 11, 0.05) 32%, rgba(5, 11, 20, 0.96) 72%)',
        }}
      />

      {/* Top utility controls */}
      <div className="absolute top-5 left-5 right-5 z-20 flex items-center justify-between gap-4 max-w-6xl mx-auto">
        <div className="flex items-center gap-1 p-1 rounded-lg bg-white/[0.04] border border-white/[0.08]">
          <button
            type="button"
            onClick={() => onToggleLang('km')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              lang === 'km' ? 'bg-sky-500 text-slate-950 font-semibold' : 'text-slate-300 hover:text-white'
            }`}
          >
            ភាសាខ្មែរ
          </button>
          <button
            type="button"
            onClick={() => onToggleLang('en')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              lang === 'en' ? 'bg-sky-500 text-slate-950 font-semibold' : 'text-slate-300 hover:text-white'
            }`}
          >
            English
          </button>
        </div>

        <div className="flex items-center gap-2">
          {stage !== 'gate' && (
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? 'Unmute boot audio' : 'Mute boot audio'}
              className="p-2.5 rounded-lg bg-white/[0.05] border border-white/[0.1] text-slate-300 hover:text-white hover:bg-white/[0.1] transition-colors cursor-pointer"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          )}
          <button
            type="button"
            onClick={finishSequence}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/[0.05] border border-white/[0.1] text-xs font-medium text-slate-300 hover:text-white hover:bg-white/[0.1] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{t.skipIntro}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Stage Content */}
      <div className="relative z-10 w-full max-w-3xl px-6 flex flex-col items-center justify-center text-center min-h-[400px]">
        <AnimatePresence mode="wait">
          {stage === 'gate' && (
            <motion.div
              key="gate"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.75, ease: [0.4, 0, 0.2, 1] }}
              className="flex flex-col items-center gap-7"
            >
              {/* Crisp static TP Diamond Mark preview */}
              <div className="relative w-24 h-24 flex items-center justify-center">
                <div className="w-16 h-16 rotate-45 rounded-xl bg-gradient-to-br from-amber-400 via-amber-500 to-sky-600 p-[2px] shadow-[0_0_40px_rgba(14,165,233,0.28)]">
                  <div className="w-full h-full rounded-[10px] bg-[#081222] flex items-center justify-center">
                    <span className="-rotate-45 font-display text-2xl font-extrabold tracking-tight bg-gradient-to-br from-sky-300 via-white to-amber-300 bg-clip-text text-transparent">
                      TP
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5 max-w-xl">
                <p className="text-xs font-medium tracking-wider text-sky-400/90">
                  {t.bootSubtitle}
                </p>
                <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white text-balance">
                  {t.bootTitle}
                </h1>
                <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-md mx-auto">
                  {t.bootHint}
                </p>
              </div>

              <button
                type="button"
                onClick={handleStartBoot}
                className="group relative inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl bg-gradient-to-r from-sky-500 to-amber-500 text-slate-950 font-semibold text-base shadow-[0_12px_40px_rgba(14,165,233,0.32)] hover:shadow-[0_16px_48px_rgba(245,158,11,0.35)] hover:brightness-110 active:scale-[0.98] transition-all duration-150 cursor-pointer whitespace-nowrap"
              >
                <span>{t.bootButton}</span>
              </button>
            </motion.div>
          )}

          {stage === 'diamond' && (
            <motion.div
              key="diamond"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.03 }}
              transition={{ duration: 1.15, ease: [0.4, 0, 0.2, 1] }}
              className="flex flex-col items-center justify-center gap-8"
            >
              <div className="relative flex items-center justify-center w-52 h-52">
                {/* Outer faceted PS1-style diamond halo */}
                <motion.div
                  initial={{ rotate: 45, opacity: 0 }}
                  animate={{ rotate: 45, opacity: 1 }}
                  transition={{ duration: 1.35, ease: [0.4, 0, 0.2, 1] }}
                  className="absolute w-36 h-36 rounded-2xl bg-gradient-to-tr from-amber-500/80 via-orange-400/60 to-sky-400/90 blur-[1px] shadow-[0_0_80px_rgba(245,158,11,0.38)]"
                />
                {/* Inner diamond prism */}
                <motion.div
                  initial={{ rotate: 45, opacity: 0 }}
                  animate={{ rotate: 45, opacity: 1 }}
                  transition={{ duration: 1.1, ease: [0.4, 0, 0.2, 1] }}
                  className="relative w-32 h-32 rounded-2xl bg-gradient-to-br from-[#0E1E38] via-[#091529] to-[#050B14] border-2 border-amber-400/70 flex items-center justify-center shadow-inner"
                >
                  {/* Split diagonal triangle accent inside diamond */}
                  <div className="absolute inset-2 rounded-xl overflow-hidden pointer-events-none">
                    <div className="w-full h-1/2 bg-gradient-to-b from-sky-400/20 to-transparent" />
                    <div className="w-full h-1/2 bg-gradient-to-t from-amber-500/20 to-transparent" />
                  </div>
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
                    className="-rotate-45 font-display text-5xl font-extrabold tracking-tight bg-gradient-to-br from-amber-300 via-white to-sky-300 bg-clip-text text-transparent"
                  >
                    TP
                  </motion.span>
                </motion.div>
              </div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.85, duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
                className="font-display text-sm tracking-[0.26em] uppercase text-amber-300/90"
              >
                TryPiseth.LLC
              </motion.p>
            </motion.div>
          )}

          {stage === 'title' && (
            <motion.div
              key="title"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.03 }}
              transition={{ duration: 1.1, ease: [0.4, 0, 0.2, 1] }}
              className="flex flex-col items-center gap-4"
            >
              <div className="w-12 h-12 rotate-45 rounded-lg bg-gradient-to-br from-sky-400 to-amber-400 p-[1.5px] mb-2">
                <div className="w-full h-full rounded-[6px] bg-[#050B14] flex items-center justify-center">
                  <span className="-rotate-45 font-display text-sm font-bold text-white">TP</span>
                </div>
              </div>
              <h2 className="font-display text-5xl sm:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-sky-300 via-white to-amber-300 bg-clip-text text-transparent">
                TryPiseth Hub™
              </h2>
              <p className="text-sm sm:text-base text-slate-300 tracking-wide">
                Official Ecosystem of TryPiseth.LLC • Cambodia
              </p>
            </motion.div>
          )}

          {stage === 'logo' && (
            <motion.div
              key="logo"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 1.15, ease: [0.4, 0, 0.2, 1] }}
              className="flex flex-col items-center gap-5"
            >
              <div className="relative p-6 rounded-3xl bg-white/[0.03] border border-white/[0.08] shadow-[0_0_90px_rgba(14,165,233,0.22)]">
                <img
                  src={OFFICIAL_LOGO_PATH}
                  alt="TryPiseth Hub Official Logo"
                  referrerPolicy="no-referrer"
                  className="w-72 sm:w-96 h-auto object-contain drop-shadow-[0_12px_28px_rgba(0,0,0,0.65)]"
                />
              </div>
              <p className="text-xs sm:text-sm font-medium text-sky-300/90 tracking-wide">
                {t.heroKicker}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
