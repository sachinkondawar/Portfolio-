import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PERSONAL_INFO } from '../data/personal';
import { useSettings } from '../context/SettingsContext';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const { effectiveQuality } = useSettings();

  useEffect(() => {
    // Fast, purposeful preloader — no artificial long delays
    const duration = effectiveQuality === 'reduced' ? 350 : 950;
    const start = performance.now();
    let rafId = 0;

    const step = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      // Ease-out cubic progression
      const eased = 1 - Math.pow(1 - ratio, 3);
      const next = Math.round(eased * 100);
      setProgress(next);

      if (ratio < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setIsExiting(true);
        window.setTimeout(onComplete, effectiveQuality === 'reduced' ? 150 : 420);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete, effectiveQuality]);

  return (
    <AnimatePresence>
      {!isExiting ? (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#080808] px-6"
          role="status"
          aria-label="Loading portfolio"
        >
          {/* Ambient radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-72 w-72 rounded-full bg-gradient-to-tr from-[#FF6B35]/20 via-[#A855F7]/15 to-transparent blur-3xl"
          />

          <div className="relative flex w-full max-w-md flex-col items-center">
            {/* Brand Emblem */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.35 }}
              className="mb-8 flex h-20 w-20 items-center justify-center rounded-2xl border border-white/15 bg-[#111111] shadow-[0_0_50px_-12px_rgba(255,107,53,0.45)]"
            >
              <span className="font-display text-2xl font-bold tracking-wider text-white">
                {PERSONAL_INFO.initials}
                <span className="text-[#FF6B35]">.</span>
              </span>
            </motion.div>

            {/* Counter */}
            <div className="mb-3 flex w-full items-baseline justify-between font-mono text-xs tracking-[0.22em] text-[#A1A1AA]">
              <span>INITIALIZING PORTFOLIO...</span>
              <span className="text-sm font-semibold text-white">{String(progress).padStart(3, '0')}%</span>
            </div>

            {/* Progress Bar */}
            <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#FF6B35] to-[#A855F7] transition-[width] duration-75 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="mt-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
              <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-[#FF6B35]" />
              <span>{PERSONAL_INFO.name}</span>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};
