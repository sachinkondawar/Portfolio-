import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, CheckCircle2, ExternalLink, Github, Lock, X } from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';
import { ProjectPreview } from './ProjectPreview';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} project details`}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-[#A1A1AA] transition-colors hover:border-white/30 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="pr-12">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-widest text-[#FF6B35]">
                <span>PROJECT {project.number}</span>
                <span className="text-white/25">•</span>
                <span className="text-[#A1A1AA]">{project.category}</span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                {project.title}
              </h3>
              <div className="mt-2 inline-flex items-center gap-2 font-mono text-xs text-[#A1A1AA]">
                <Calendar className="h-3.5 w-3.5 text-[#A855F7]" />
                <span>{project.duration}</span>
              </div>
            </div>

            <div className="mt-6 h-56 sm:h-64">
              <ProjectPreview type={project.previewType} />
            </div>

            <p className="mt-6 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              {project.description}
            </p>

            {/* Key Features */}
            <div className="mt-6">
              <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-white/75">
                Key Features &amp; Architecture
              </h4>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {project.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 rounded-xl border border-white/[0.07] bg-[#080808]/60 p-3 text-xs leading-relaxed text-[#A1A1AA]"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF6B35]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div className="mt-6">
              <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-white/75">
                Technology Stack
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-white/90"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Links */}
            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#FF6B35]/60"
                >
                  <Github className="h-4 w-4 text-[#FF6B35]" />
                  <span>View Repository</span>
                </a>
              ) : (
                <span
                  title="Repository URL placeholder — configure in src/data/projects.ts"
                  className="inline-flex items-center gap-2 rounded-xl border border-dashed border-white/15 bg-white/[0.02] px-4 py-2.5 font-mono text-xs text-[#A1A1AA]"
                >
                  <Lock className="h-3.5 w-3.5 text-[#FF6B35]" />
                  <span>GitHub URL Pending (src/data/projects.ts)</span>
                </span>
              )}

              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FF6B35] to-[#A855F7] px-4 py-2.5 text-xs font-semibold text-white"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Live Demo</span>
                </a>
              ) : null}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};
