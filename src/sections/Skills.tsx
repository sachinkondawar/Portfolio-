import React from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  Cpu,
  Database,
  Layers,
  Server,
  Wrench,
} from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { SKILL_CATEGORIES } from '../data/skills';

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  languages: <Code2 className="h-5 w-5" />,
  frontend: <Layers className="h-5 w-5" />,
  backend: <Server className="h-5 w-5" />,
  databases: <Database className="h-5 w-5" />,
  tools: <Wrench className="h-5 w-5" />,
  'core-cs': <Cpu className="h-5 w-5" />,
};

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="relative bg-[#111111]/45 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          eyebrow="Capabilities"
          title="My Technical Arsenal"
          subtitle="Technologies, frameworks, and computer science foundations I apply across full-stack, backend, and security engineering."
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const isOrange = category.accent === 'orange';
            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className={`glass-card group relative overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 ${
                  isOrange
                    ? 'hover:border-[#FF6B35]/45 hover:shadow-[0_18px_45px_-20px_rgba(255,107,53,0.45)]'
                    : 'hover:border-[#A855F7]/45 hover:shadow-[0_18px_45px_-20px_rgba(168,85,247,0.45)]'
                }`}
              >
                <div className="mb-5 flex items-start justify-between gap-4">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${
                      isOrange
                        ? 'border-[#FF6B35]/30 bg-[#FF6B35]/10 text-[#FF6B35]'
                        : 'border-[#A855F7]/30 bg-[#A855F7]/10 text-[#A855F7]'
                    }`}
                  >
                    {CATEGORY_ICONS[category.id]}
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-widest text-white/35">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-white">{category.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">
                  {category.subtitle}
                </p>

                <ul className="mt-6 space-y-2.5">
                  {category.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.07] bg-[#080808]/65 px-3.5 py-2.5 transition-colors group-hover:border-white/15"
                    >
                      <span className="text-sm font-medium text-white">{skill.name}</span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                        {skill.tag}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
