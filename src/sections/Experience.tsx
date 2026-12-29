import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { EXPERIENCES } from '../data/experience';
import { useSettings } from '../context/SettingsContext';

gsap.registerPlugin(ScrollTrigger);

export const Experience: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const { effectiveQuality } = useSettings();

  useEffect(() => {
    if (effectiveQuality === 'reduced' || !containerRef.current || !lineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          transformOrigin: 'top center',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 75%',
            end: 'bottom 80%',
            scrub: true,
          },
        },
      );
    }, containerRef);

    return () => ctx.revert();
  }, [effectiveQuality]);

  return (
    <section id="experience" className="relative bg-[#111111]/45 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          eyebrow="Career & Leadership"
          title="Experience & Contributions"
          subtitle="Hands-on web engineering, campus technical leadership, and placement coordination."
        />

        <div ref={containerRef} className="relative mx-auto max-w-4xl">
          {/* Vertical Timeline Track */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-4 top-2 w-[2px] bg-white/10 sm:left-6"
          />
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute bottom-2 left-4 top-2 w-[2px] bg-gradient-to-b from-[#FF6B35] via-[#A855F7] to-[#FF6B35]/30 sm:left-6"
          />

          <div className="space-y-8">
            {EXPERIENCES.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="relative pl-12 sm:pl-16"
              >
                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className="absolute left-[9px] top-7 flex h-4 w-4 items-center justify-center rounded-full border border-[#FF6B35] bg-[#080808] shadow-[0_0_16px_rgba(255,107,53,0.7)] sm:left-[17px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B35]" />
                </span>

                <div className="glass-card rounded-3xl p-6 transition-colors hover:border-white/20 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A855F7]/35 bg-[#A855F7]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#d8b4fe]">
                        <Briefcase className="h-3 w-3" />
                        {exp.type}
                      </span>
                      <h3 className="mt-3 font-display text-xl font-bold text-white sm:text-2xl">
                        {exp.role}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#FF6B35]">{exp.organization}</p>
                    </div>

                    <div className="flex flex-col items-start gap-1.5 text-xs text-[#A1A1AA] sm:items-end">
                      <span className="inline-flex items-center gap-1.5 font-mono">
                        <Calendar className="h-3.5 w-3.5 text-[#FF6B35]" />
                        {exp.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#A855F7]" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2 border-t border-white/10 pt-4">
                    {exp.responsibilities.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[#A1A1AA]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF6B35]/80" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
