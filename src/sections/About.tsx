import React from 'react';
import { motion } from 'framer-motion';
import { Compass, GraduationCap, MapPin, Sparkles, Target } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import {
  DEVELOPMENT_INTERESTS,
  PERSONAL_INFO,
  SOFT_SKILLS,
  VERIFIED_STATS,
} from '../data/personal';

export const About: React.FC = () => {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          eyebrow="About Me"
          title="Beyond The Code"
          subtitle={PERSONAL_INFO.tagline}
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Editorial Profile Visual Card */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="glass-card relative overflow-hidden rounded-3xl p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[#FF6B35]/15 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-12 -left-12 h-44 w-44 rounded-full bg-[#A855F7]/15 blur-3xl"
              />

              {/* Profile Image or Editorial Monogram Placeholder */}
              <div className="relative mb-6 flex aspect-[4/5] w-full items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d0d]">
                {PERSONAL_INFO.profileImageUrl ? (
                  <img
                    src={PERSONAL_INFO.profileImageUrl}
                    alt={PERSONAL_INFO.name}
                    className="h-full w-full object-cover object-[50%_35%]"
                    loading="lazy"
                  />
                ) : (
                  <div className="relative flex flex-col items-center justify-center p-6 text-center">
                    <div className="bg-grid-pattern absolute inset-0 opacity-40" />
                    <div className="relative flex h-24 w-24 items-center justify-center rounded-2xl border border-white/15 bg-gradient-to-br from-[#171717] to-[#080808] shadow-[0_0_40px_-10px_rgba(255,107,53,0.45)]">
                      <span className="font-display text-3xl font-bold tracking-wider text-white">
                        {PERSONAL_INFO.initials}
                        <span className="text-[#FF6B35]">.</span>
                      </span>
                    </div>
                    <p className="relative mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                      Profile Photo Placeholder
                    </p>
                    <p className="relative mt-1 text-xs text-white/45">
                      Configure in <code className="text-[#FF6B35]">src/data/personal.ts</code>
                    </p>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {PERSONAL_INFO.name}
                  </h3>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs text-[#A1A1AA]">
                    <MapPin className="h-3.5 w-3.5 text-[#FF6B35]" />
                    {PERSONAL_INFO.location}
                  </p>
                </div>
                <span className="rounded-full border border-[#FF6B35]/35 bg-[#FF6B35]/10 px-3 py-1 font-mono text-[11px] font-medium text-[#FF6B35]">
                  Final-Year B.Tech IT
                </span>
              </div>
            </div>
          </motion.div>

          {/* Editorial Narrative + Verified Metrics */}
          <div className="space-y-8 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="space-y-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg"
            >
              <p className="text-white/95">{PERSONAL_INFO.aboutDescription}</p>
              <p>{PERSONAL_INFO.introduction}</p>
            </motion.div>

            {/* Highlights Grid: Education, Interests, Goals */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: 0.14 }}
              className="grid gap-4 sm:grid-cols-2"
            >
              <div className="glass-card rounded-2xl p-5">
                <div className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-white">
                  <GraduationCap className="h-4 w-4 text-[#FF6B35]" />
                  <span>Education Highlight</span>
                </div>
                <p className="text-sm leading-relaxed text-[#A1A1AA]">
                  Pursuing <span className="text-white">B.Tech in Information Technology</span> at
                  Walchand College of Engineering, Sangli (2024–2027), building on a Diploma in IT
                  with <span className="text-white">86.25%</span>.
                </p>
              </div>

              <div className="glass-card rounded-2xl p-5">
                <div className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-white">
                  <Target className="h-4 w-4 text-[#A855F7]" />
                  <span>Professional Goal</span>
                </div>
                <p className="text-sm leading-relaxed text-[#A1A1AA]">
                  Delivering reliable, scalable full-stack and Java-backed software through clean
                  engineering, collaborative problem-solving, and thoughtful UI/UX.
                </p>
              </div>
            </motion.div>

            {/* Development Interests & Soft Skills */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="glass-card rounded-2xl p-6"
            >
              <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-white">
                <Compass className="h-4 w-4 text-[#FF6B35]" />
                <span>Development Focus & Collaboration</span>
              </div>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {DEVELOPMENT_INTERESTS.map((interest) => (
                  <div
                    key={interest}
                    className="flex items-start gap-2.5 text-sm text-[#A1A1AA]"
                  >
                    <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A855F7]" />
                    <span>{interest}</span>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
                <span className="mr-1 font-mono text-[11px] uppercase tracking-wider text-white/50">
                  Soft Skills:
                </span>
                {SOFT_SKILLS.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-white/85"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Verified Academic Statistics */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {VERIFIED_STATS.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="glass-card group rounded-2xl p-4 transition-colors hover:border-[#FF6B35]/40"
                >
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                    {stat.label}
                  </div>
                  <div className="mt-1.5 font-display text-xl font-bold text-white transition-colors group-hover:text-[#FF6B35] sm:text-2xl">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-[11px] leading-snug text-white/50">{stat.detail}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
