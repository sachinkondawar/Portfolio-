import React from 'react';
import { motion } from 'framer-motion';
import { Award, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { EDUCATION } from '../data/education';

export const Education: React.FC = () => {
  return (
    <section id="education" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          eyebrow="Academic Foundation"
          title="Education"
          subtitle="Structured engineering education across Information Technology and computer science fundamentals."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {EDUCATION.map((edu, idx) => (
            <motion.article
              key={edu.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="glass-card group relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF6B35]/45 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#FF6B35]/30 bg-[#FF6B35]/10 text-[#FF6B35]">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs text-[#A1A1AA]">
                    <Calendar className="h-3 w-3 text-[#A855F7]" />
                    {edu.duration}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-bold text-white sm:text-xl">
                  {edu.institution}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-[#FF6B35]">{edu.degree}</p>
                <p className="mt-2 flex items-center gap-1.5 text-xs text-[#A1A1AA]">
                  <MapPin className="h-3.5 w-3.5 text-white/40" />
                  {edu.location}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between rounded-2xl border border-white/10 bg-[#080808]/75 px-4 py-3">
                <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#A1A1AA]">
                  <Award className="h-3.5 w-3.5 text-[#A855F7]" />
                  {edu.scoreLabel}
                </span>
                <span className="font-display text-lg font-bold text-white">{edu.scoreValue}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
