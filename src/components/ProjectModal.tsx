import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Github, Info, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const shouldReduceMotion = useReducedMotion();
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="crimson-project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="angular-clip relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-[#FF2020]/45 bg-[#0c0c0c] shadow-[0_0_60px_rgba(255,32,32,0.18)]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="angular-btn-clip absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center border border-[#FF2020]/40 bg-[#050505]/85 text-white transition-colors hover:border-[#FF2020] hover:bg-[#FF2020] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative h-60 w-full overflow-hidden bg-[#050505] sm:h-72">
              {!imgFailed ? (
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className={`h-full w-full object-cover ${project.imageFilter ?? ''}`}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[#111111]">
                  <span className="font-display text-3xl font-bold text-[#FF2020]">
                    {project.title}
                  </span>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0c0c0c] via-[#0c0c0c]/30 to-transparent"
              />
            </div>

            <div className="px-6 pb-8 pt-2 sm:px-9">
              <p className="font-mono text-xs tracking-[0.14em] text-[#FF2020]">
                <span>{project.index}</span>
                <span className="mx-2 text-white/30" aria-hidden="true">/</span>
                <span>{project.category.toUpperCase()}</span>
                <span className="mx-2 text-white/30" aria-hidden="true">·</span>
                <span className="text-white/80">{project.period}</span>
                <span className="mx-2 text-white/30" aria-hidden="true">·</span>
                <span className="text-[#A0A0A0]">{project.statusLabel}</span>
              </p>

              <h3
                id="crimson-project-modal-title"
                className="mt-2 font-display text-3xl font-bold tracking-[0.04em] text-white sm:text-4xl"
              >
                {project.title.toUpperCase()}
              </h3>
              <p className="mt-1 text-base font-medium text-white/80">{project.tagline}</p>

              <p className="mt-5 text-sm leading-relaxed text-[#A0A0A0] sm:text-base">
                {project.description}
              </p>

              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="font-display text-xs font-semibold tracking-[0.18em] text-[#FF2020]">
                  TECHNOLOGY STACK
                </p>
                <p className="mt-2 text-sm font-medium text-white">
                  {project.techStack.join('  ·  ')}
                </p>
              </div>

              <div className="mt-6 border-t border-white/10 pt-5">
                <h4 className="flex items-center gap-2 font-display text-sm font-bold tracking-[0.14em] text-white">
                  <CheckCircle2 className="h-4 w-4 text-[#FF2020]" />
                  PROJECT HIGHLIGHTS
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#A0A0A0]">
                  {project.details.map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#FF2020]"
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="angular-btn-clip inline-flex min-h-[44px] items-center gap-2 bg-[#FF2020] px-5 py-2.5 font-display text-xs font-bold tracking-[0.14em] text-white transition-all hover:shadow-[0_0_24px_rgba(255,32,32,0.5)]"
                  >
                    <Github className="h-4 w-4" />
                    GITHUB REPOSITORY
                  </a>
                ) : (
                  <span className="angular-btn-clip inline-flex min-h-[44px] items-center gap-2 border border-white/15 bg-[#111111] px-4 py-2 font-display text-xs font-semibold tracking-[0.12em] text-[#A0A0A0]">
                    <Github className="h-4 w-4 text-[#FF2020]" />
                    GITHUB LINK PLACEHOLDER
                  </span>
                )}

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="angular-btn-clip inline-flex min-h-[44px] items-center gap-2 border border-[#FF2020]/60 bg-[#1a0606] px-5 py-2.5 font-display text-xs font-bold tracking-[0.14em] text-white transition-all hover:bg-[#FF2020]"
                  >
                    LIVE DEMO
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                ) : (
                  <span className="angular-btn-clip inline-flex min-h-[44px] items-center gap-2 border border-white/10 bg-[#0b0b0b] px-4 py-2 font-display text-xs font-semibold tracking-[0.12em] text-[#777777]">
                    LIVE DEMO PLACEHOLDER
                  </span>
                )}
              </div>

              {!project.githubUrl && !project.liveUrl && (
                <p className="mt-3 flex items-center gap-2 text-xs text-[#777777]">
                  <Info className="h-3.5 w-3.5 shrink-0 text-[#FF2020]/80" />
                  <span>Add verified repository and demo URLs in src/data/portfolio.ts when published.</span>
                </p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
