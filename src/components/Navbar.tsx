import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Volume2, VolumeX, SlidersHorizontal, Check } from 'lucide-react';
import { PERSONAL_INFO } from '../data/personal';
import { NAV_SECTIONS, useActiveSection } from '../hooks/useActiveSection';
import { scrollToSection } from '../hooks/useLenis';
import { useAmbientAudio } from '../hooks/useAmbientAudio';
import { useSettings } from '../context/SettingsContext';
import type { AnimationQuality } from '../types/portfolio';

const QUALITY_OPTIONS: { value: AnimationQuality; label: string; hint: string }[] = [
  { value: 'high', label: 'High', hint: 'Full 3D, particles & custom cursor' },
  { value: 'balanced', label: 'Balanced', hint: 'Optimized density & smooth scroll' },
  { value: 'reduced', label: 'Reduced', hint: 'Minimal motion & battery friendly' },
];

export const Navbar: React.FC = () => {
  const activeSection = useActiveSection();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const { isPlaying, toggle: toggleAudio } = useAmbientAudio();
  const { quality, setQuality, prefersReducedMotion } = useSettings();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    scrollToSection(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Primary navigation"
          className={`relative flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 sm:px-6 ${
            scrolled
              ? 'glass-panel shadow-[0_12px_40px_-15px_rgba(0,0,0,0.85)]'
              : 'border border-white/5 bg-[#080808]/40 backdrop-blur-md'
          }`}
        >
          {/* Logo / Monogram */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="group flex items-center gap-2.5 focus:outline-none"
            aria-label="Sachin Kondawar Home"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-[#111111] font-display text-sm font-bold tracking-wider text-white transition-colors group-hover:border-[#FF6B35]/60">
              {PERSONAL_INFO.initials}
              <span className="text-[#FF6B35]">.</span>
            </span>
            <span className="hidden font-display text-sm font-semibold tracking-wide text-white sm:inline-block">
              Sachin Kondawar
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_SECTIONS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`relative rounded-xl px-3.5 py-2 text-xs font-medium tracking-wide transition-colors ${
                      isActive ? 'text-white' : 'text-[#A1A1AA] hover:text-white'
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-xl border border-white/10 bg-white/[0.07]"
                      />
                    ) : null}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right Controls: Music Toggle, Quality Settings, Mobile Menu */}
          <div className="flex items-center gap-2">
            {/* Ambient Music Toggle (disabled by default) */}
            <button
              type="button"
              onClick={toggleAudio}
              aria-label={isPlaying ? 'Mute ambient sound' : 'Play subtle ambient sound'}
              title={isPlaying ? 'Ambient audio: On' : 'Ambient audio: Off'}
              className={`flex h-9 items-center gap-2 rounded-xl border px-3 text-xs font-medium transition-all ${
                isPlaying
                  ? 'border-[#FF6B35]/50 bg-[#FF6B35]/15 text-white'
                  : 'border-white/10 bg-white/[0.03] text-[#A1A1AA] hover:border-white/25 hover:text-white'
              }`}
            >
              {isPlaying ? <Volume2 className="h-3.5 w-3.5 text-[#FF6B35]" /> : <VolumeX className="h-3.5 w-3.5" />}
              <span className="hidden font-mono text-[11px] uppercase tracking-wider xl:inline">
                {isPlaying ? 'Audio On' : 'Audio'}
              </span>
            </button>

            {/* Animation Quality Settings Toggle */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setSettingsOpen((prev) => !prev)}
                aria-expanded={settingsOpen}
                aria-label="Animation quality settings"
                title="Animation quality settings"
                className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-all ${
                  settingsOpen
                    ? 'border-[#A855F7]/60 bg-[#A855F7]/15 text-white'
                    : 'border-white/10 bg-white/[0.03] text-[#A1A1AA] hover:border-white/25 hover:text-white'
                }`}
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
              </button>

              <AnimatePresence>
                {settingsOpen ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    transition={{ duration: 0.18 }}
                    className="glass-panel absolute right-0 mt-3 w-64 rounded-2xl p-3 shadow-2xl"
                    role="dialog"
                    aria-label="Experience settings"
                  >
                    <div className="mb-2 flex items-center justify-between px-1">
                      <span className="font-mono text-[11px] uppercase tracking-widest text-[#A1A1AA]">
                        Motion Quality
                      </span>
                      {prefersReducedMotion ? (
                        <span className="rounded bg-[#FF6B35]/15 px-1.5 py-0.5 font-mono text-[10px] text-[#FF6B35]">
                          OS Reduced
                        </span>
                      ) : null}
                    </div>
                    <div className="space-y-1.5">
                      {QUALITY_OPTIONS.map((opt) => {
                        const selected = quality === opt.value;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() => {
                              setQuality(opt.value);
                              setSettingsOpen(false);
                            }}
                            className={`flex w-full items-start justify-between rounded-xl border px-3 py-2 text-left transition-colors ${
                              selected
                                ? 'border-[#FF6B35]/50 bg-[#FF6B35]/10 text-white'
                                : 'border-transparent bg-white/[0.02] text-[#A1A1AA] hover:bg-white/[0.06] hover:text-white'
                            }`}
                          >
                            <div>
                              <div className="text-xs font-semibold">{opt.label}</div>
                              <div className="text-[11px] text-[#A1A1AA]">{opt.hint}</div>
                            </div>
                            {selected ? <Check className="mt-0.5 h-3.5 w-3.5 text-[#FF6B35]" /> : null}
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-white transition-colors hover:border-white/25 lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen ? (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22 }}
              className="glass-panel mt-2 rounded-2xl p-4 lg:hidden"
            >
              <ul className="space-y-1">
                {NAV_SECTIONS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(item.id);
                        }}
                        className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-gradient-to-r from-[#FF6B35]/20 to-[#A855F7]/15 text-white'
                            : 'text-[#A1A1AA] hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive ? <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B35]" /> : null}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
};
