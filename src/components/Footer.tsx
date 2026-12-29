import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../data/personal';
import { NAV_SECTIONS } from '../hooks/useActiveSection';
import { scrollToSection } from '../hooks/useLenis';
import { SocialIconSvg } from './SocialIcons';
import { MagneticButton } from './MagneticButton';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 bg-[#080808] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-center">
          <div>
            <div className="font-display text-xl font-bold tracking-wider text-white">
              {PERSONAL_INFO.name.toUpperCase()}
              <span className="text-[#FF6B35]">.</span>
            </div>
            <p className="mt-2 text-sm text-[#A1A1AA]">
              Designed with curiosity. Built with code.
            </p>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="mt-3 inline-flex items-center gap-2 font-mono text-xs text-[#A1A1AA] transition-colors hover:text-[#FF6B35]"
            >
              <Mail className="h-3.5 w-3.5 text-[#FF6B35]" />
              {PERSONAL_INFO.email}
            </a>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_SECTIONS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                }}
                className="text-xs font-medium text-[#A1A1AA] transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#111111] text-[#A1A1AA] transition-all hover:-translate-y-0.5 hover:border-[#FF6B35]/50 hover:text-white"
              >
                <SocialIconSvg id={social.id} className="h-4 w-4" />
              </a>
            ))}

            <MagneticButton
              type="button"
              onClick={() => scrollToSection('home')}
              aria-label="Back to top"
              title="Back to top"
              className="ml-2 flex h-10 items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 text-xs font-medium text-white transition-colors hover:border-[#FF6B35]/60 hover:bg-[#FF6B35]/15"
            >
              <ArrowUp className="h-3.5 w-3.5 text-[#FF6B35]" />
              <span className="hidden sm:inline">Top</span>
            </MagneticButton>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#A1A1AA] sm:flex-row">
          <p>© {currentYear} {PERSONAL_INFO.name}. All rights reserved.</p>
          <p className="font-mono text-[11px] text-white/40">{PERSONAL_INFO.location}</p>
        </div>
      </div>
    </footer>
  );
};
