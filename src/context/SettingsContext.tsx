import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { AnimationQuality } from '../types/portfolio';

interface SettingsContextValue {
  quality: AnimationQuality;
  setQuality: (q: AnimationQuality) => void;
  prefersReducedMotion: boolean;
  effectiveQuality: AnimationQuality;
  particlesEnabled: boolean;
  customCursorEnabled: boolean;
}

const SettingsContext = createContext<SettingsContextValue | null>(null);

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [quality, setQuality] = useState<AnimationQuality>(() => {
    if (typeof window === 'undefined') return 'high';
    const saved = window.localStorage.getItem('sk-animation-quality') as AnimationQuality | null;
    if (saved === 'high' || saved === 'balanced' || saved === 'reduced') return saved;
    return 'high';
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    window.localStorage.setItem('sk-animation-quality', quality);
  }, [quality]);

  const effectiveQuality: AnimationQuality = prefersReducedMotion ? 'reduced' : quality;

  const value = useMemo<SettingsContextValue>(
    () => ({
      quality,
      setQuality,
      prefersReducedMotion,
      effectiveQuality,
      particlesEnabled: effectiveQuality !== 'reduced',
      customCursorEnabled: effectiveQuality !== 'reduced',
    }),
    [quality, prefersReducedMotion, effectiveQuality],
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
};

export function useSettings(): SettingsContextValue {
  const ctx = useContext(SettingsContext);
  if (!ctx) {
    throw new Error('useSettings must be used inside SettingsProvider');
  }
  return ctx;
}
