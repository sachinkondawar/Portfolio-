import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Calendar, ExternalLink, Github, Lock } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { PROJECTS } from '../data/projects';
import { ProjectPreview } from '../components/ProjectPreview';
import { ProjectModal } from '../components/ProjectModal';
import type { ProjectItem } from '../types/portfolio';

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          eyebrow="Featured Projects"
          title="Selected Works"
          subtitle="Turning Ideas Into Real-World Applications."
        />

        <div className="space-y-10">
          {PROJECTS.map((project, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="glass-card group relative overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:border-white/20 sm:p-8 lg:p-10"
              >
                <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
                  {/* Interactive Visual Preview */}
                  <div
                    className={`h-72 transition-transform duration-500 group-hover:scale-[1.015] sm:h-80 lg:col-span-5 ${
                      isEven ? 'lg:order-2' : ''
                    }`}
                  >
                    <ProjectPreview type={project.previewType} />
                  </div>

                  {/* Project Narrative */}
                  <div className={`lg:col-span-7 ${isEven ? 'lg:order-1' : ''}`}>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em]">
                        <span className="text-[#FF6B35]">PROJECT {project.number}</span>
                        <span className="text-white/25">/</span>
                        <span className="text-[#A1A1AA]">{project.category}</span>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-[#A1A1AA]">
                        <Calendar className="h-3 w-3 text-[#A855F7]" />
                        {project.duration}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-bold text-white transition-colors group-hover:text-[#FF6B35] sm:text-3xl">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                      {project.description}
                    </p>

                    {/* Architectural Highlights */}
                    <div className="mt-5 grid grid-cols-3 gap-2.5">
                      {project.highlights.map((h) => (
                        <div
                          key={h.label}
                          className="rounded-xl border border-white/[0.08] bg-[#080808]/60 px-3 py-2.5"
                        >
                          <div className="font-mono text-[10px] uppercase tracking-wider text-white/45">
                            {h.label}
                          </div>
                          <div className="mt-0.5 text-xs font-semibold text-white">{h.value}</div>
                        </div>
                      ))}
                    </div>

                    {/* Tech Stack Badges */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-white/85"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Card Actions */}
                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-[#080808] transition-all hover:bg-[#FF6B35] hover:text-white"
                      >
                        <span>View Details</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>

                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:border-[#FF6B35]/60"
                        >
                          <Github className="h-3.5 w-3.5 text-[#FF6B35]" />
                          <span>GitHub</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          title="Repository URL placeholder — configure in src/data/projects.ts"
                          className="inline-flex items-center gap-2 rounded-xl border border-dashed border-white/15 bg-white/[0.02] px-4 py-2.5 font-mono text-xs text-[#A1A1AA] transition-colors hover:border-white/30 hover:text-white"
                        >
                          <Lock className="h-3.5 w-3.5 text-[#FF6B35]" />
                          <span>GitHub (Pending URL)</span>
                        </button>
                      )}

                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl border border-[#A855F7]/50 bg-[#A855F7]/10 px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#A855F7]/20"
                        >
                          <ExternalLink className="h-3.5 w-3.5 text-[#A855F7]" />
                          <span>Live Demo</span>
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
};
