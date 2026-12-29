import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Trophy, Users } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { ACHIEVEMENTS } from '../data/education';

export const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="relative bg-[#111111]/45 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="06"
          eyebrow="Awards & Leadership"
          title="Milestones & Recognition"
          subtitle="Verified technical exhibition recognition and student community event leadership."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {ACHIEVEMENTS.map((item, idx) => {
            const isTrophy = idx === 0;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card group relative overflow-hidden rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#A855F7]/45"
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full blur-3xl transition-opacity group-hover:opacity-90 ${
                    isTrophy ? 'bg-[#FF6B35]/15' : 'bg-[#A855F7]/15'
                  }`}
                />

                <div className="relative flex items-start justify-between gap-4">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${
                      isTrophy
                        ? 'border-[#FF6B35]/40 bg-[#FF6B35]/10 text-[#FF6B35]'
                        : 'border-[#A855F7]/40 bg-[#A855F7]/10 text-[#A855F7]'
                    }`}
                  >
                    {isTrophy ? <Trophy className="h-6 w-6" /> : <Users className="h-6 w-6" />}
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-white/90">
                    <Sparkles className="h-3 w-3 text-[#FF6B35]" />
                    {item.badge}
                  </span>
                </div>

                <h3 className="relative mt-5 font-display text-xl font-bold text-white sm:text-2xl">
                  {item.title}
                </h3>
                <p className="relative mt-1 font-mono text-xs text-[#FF6B35]">{item.context}</p>
                <p className="relative mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                  {item.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
