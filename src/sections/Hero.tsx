import React, { Suspense, lazy, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, Mail } from 'lucide-react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../data/personal';
import { scrollToSection } from '../hooks/useLenis';
import { MagneticButton } from '../components/MagneticButton';
import { SocialIconSvg } from '../components/SocialIcons';
import { useSettings } from '../context/SettingsContext';

const HeroScene = lazy(() => import('../three/HeroScene'));

export const Hero: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const { effectiveQuality } = useSettings();
  const heroSocials = SOCIAL_LINKS.filter((s) =>
    ['github', 'linkedin', 'leetcode'].includes(s.id),
  );

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PERSONAL_INFO.rotatingRoles.length);
    }, 2600);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#080808] pb-16 pt-28 sm:pt-32"
    >
      {/* Subtle Architectural Grid & Ambient Glows */}
      <div aria-hidden="true" className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/4 h-[420px] w-[420px] rounded-full bg-[#FF6B35]/12 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 bottom-1/4 h-[420px] w-[420px] rounded-full bg-[#A855F7]/12 blur-[130px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Content Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#FF6B35]" />
              <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#A1A1AA]">
                HELLO, I&apos;M
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="font-display text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-[4.25rem] lg:leading-[1.03]"
            >
              SACHIN{' '}
              <span className="text-gradient">KONDAWAR</span>
            </motion.h1>

            {/* Animated Professional Title */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-4 flex h-9 items-center gap-3 overflow-hidden"
            >
              <span className="h-[1px] w-8 bg-gradient-to-r from-[#FF6B35] to-[#A855F7]" />
              <AnimatePresence mode="wait">
                <motion.span
                  key={PERSONAL_INFO.rotatingRoles[roleIndex]}
                  initial={effectiveQuality === 'reduced' ? { opacity: 0 } : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={effectiveQuality === 'reduced' ? { opacity: 0 } : { opacity: 0, y: -14 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="font-mono text-sm font-medium uppercase tracking-[0.2em] text-[#FF6B35] sm:text-base"
                >
                  {PERSONAL_INFO.rotatingRoles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.22 }}
              className="mt-5 max-w-2xl font-display text-xl font-semibold leading-snug text-white/95 sm:text-2xl lg:text-[1.7rem]"
            >
              {PERSONAL_INFO.heroHeadline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.28 }}
              className="mt-4 max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg"
            >
              {PERSONAL_INFO.heroDescription}
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.34 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <MagneticButton
                type="button"
                onClick={() => scrollToSection('projects')}
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FF6B35] to-[#ff8152] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_-10px_rgba(255,107,53,0.6)] transition-all hover:brightness-110"
              >
                <span>Explore My Work</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </MagneticButton>

              <a
                href={PERSONAL_INFO.resumePath}
                download={PERSONAL_INFO.resumeFileName}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3.5 text-sm font-medium text-white transition-all hover:border-[#A855F7]/60 hover:bg-[#A855F7]/10"
              >
                <Download className="h-4 w-4 text-[#A855F7]" />
                <span>Download Resume</span>
              </a>

              <MagneticButton
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#111111] px-5 py-3.5 text-sm font-medium text-[#A1A1AA] transition-all hover:border-white/25 hover:text-white"
              >
                <Mail className="h-4 w-4 text-[#FF6B35]" />
                <span>Contact Me</span>
              </MagneticButton>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.42 }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <span className="mr-1 font-mono text-[11px] uppercase tracking-[0.22em] text-[#A1A1AA]">
                Connect
              </span>
              {heroSocials.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="group inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#111111]/90 px-3.5 py-2 text-xs font-medium text-[#A1A1AA] transition-all hover:-translate-y-0.5 hover:border-[#FF6B35]/50 hover:text-white"
                >
                  <SocialIconSvg id={social.id} className="h-3.5 w-3.5 text-[#FF6B35]" />
                  <span>{social.label}</span>
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right 3D Interactive Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.2 }}
            className="relative h-[340px] w-full sm:h-[430px] lg:col-span-5 lg:h-[520px]"
          >
            {/* Subtle Halo Frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-6 rounded-full border border-white/[0.06]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-12 rounded-full border border-dashed border-[#FF6B35]/20"
            />
            <Suspense
              fallback={
                <div className="flex h-full w-full items-center justify-center font-mono text-xs uppercase tracking-widest text-[#A1A1AA]">
                  Loading 3D Canvas...
                </div>
              }
            >
              <HeroScene />
            </Suspense>

            {/* Interactive Hint Badge */}
            <div className="pointer-events-none absolute bottom-3 right-3 rounded-full border border-white/10 bg-[#111111]/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA] backdrop-blur-md">
              Move cursor to orbit
            </div>
          </motion.div>
        </div>

        {/* Scroll Prompt */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.65 }}
          className="mt-10 flex justify-center lg:mt-6"
        >
          <button
            type="button"
            onClick={() => scrollToSection('about')}
            className="group flex flex-col items-center gap-2 text-[#A1A1AA] transition-colors hover:text-white"
            aria-label="Scroll to About section"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.28em]">
              SCROLL TO EXPLORE
            </span>
            <span className="flex h-8 w-5 items-start justify-center rounded-full border border-white/20 p-1">
              <ArrowDown className="h-3 w-3 animate-bounce text-[#FF6B35]" />
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
};
