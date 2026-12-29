import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  index,
  eyebrow,
  title,
  subtitle,
  align = 'left',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-12 md:mb-16 ${align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-3xl'}`}
    >
      <div
        className={`mb-3 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.24em] text-[#FF6B35] ${
          align === 'center' ? 'justify-center' : ''
        }`}
      >
        <span className="rounded border border-[#FF6B35]/30 bg-[#FF6B35]/10 px-2 py-0.5 text-[11px] font-semibold">
          {index}
        </span>
        <span className="text-[#A1A1AA]">{eyebrow}</span>
      </div>
      <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">{subtitle}</p>
      ) : null}
    </motion.div>
  );
};
