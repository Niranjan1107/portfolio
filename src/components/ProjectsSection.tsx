import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { TiltCard } from './TiltCard';
import { ProjectModal } from './ProjectModal';

function ProjectVisual({ project }: { project: ProjectItem }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#111111]">
        <span className="font-display text-2xl font-bold tracking-wider text-[#FF2020]">
          {project.title.toUpperCase()}
        </span>
      </div>
    );
  }

  return (
    <img
      src={project.image}
      alt={project.imageAlt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06] ${project.imageFilter ?? ''}`}
    />
  );
}

export function ProjectsSection() {
  const shouldReduceMotion = useReducedMotion();
  const [active, setActive] = useState<ProjectItem | null>(null);

  return (
    <section
      id="projects"
      className="relative z-10 border-t border-white/10 bg-[#080808] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <p className="font-display text-sm font-semibold tracking-[0.28em] text-[#FF2020]">
              PROJECTS &amp; OPEN SOURCE
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.3rem,4.4vw,3.6rem)] font-bold leading-[1.06] tracking-[0.02em] text-white">
              FEATURED <span className="crimson-gradient-text">WORK.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A0A0A0]">
            Resume builds and my latest GitHub project—HireSense, AgriSmart AI, LabelLens AI, and
            SkillGapAI. Select any card for details.
          </p>
        </motion.div>

        {/* Balanced 2x2 Project Showcase Grid */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.58, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <TiltCard
                onClick={() => setActive(project)}
                className="group crimson-panel angular-clip flex h-full cursor-pointer flex-col"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#050505]">
                  <ProjectVisual project={project} />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0b0b] via-transparent to-transparent"
                  />
                  <span className="absolute left-5 top-5 font-mono text-xs font-medium tracking-[0.14em] text-white/90">
                    {project.index} · {project.period}
                  </span>
                </div>

                <div className="relative z-20 flex flex-1 flex-col justify-between p-7 sm:p-8">
                  <div>
                    <p className="font-display text-xs font-semibold tracking-[0.18em] text-[#FF2020]">
                      <span>{project.category.toUpperCase()}</span>
                      <span className="mx-2 text-white/25" aria-hidden="true">·</span>
                      <span className="text-[#A0A0A0]">{project.statusLabel}</span>
                    </p>

                      <h3 className="mt-2.5 font-display text-2xl font-bold tracking-[0.04em] text-white sm:text-3xl">
                        {project.title.toUpperCase()}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-white/80">{project.tagline}</p>

                      <p className="mt-3.5 text-sm leading-relaxed text-[#A0A0A0]">
                        {project.description}
                      </p>

                      <p className="mt-5 font-mono text-xs text-white/85">
                        {project.techStack.join('  ·  ')}
                      </p>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActive(project);
                        }}
                        className="inline-flex items-center gap-1.5 font-display text-xs font-bold tracking-[0.16em] text-white transition-all hover:text-[#FF2020] hover:drop-shadow-[0_0_8px_rgba(255,32,32,0.7)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2020]"
                      >
                        VIEW DETAILS
                        <ArrowUpRight className="h-4 w-4 text-[#FF2020]" />
                      </button>

                      <div className="flex items-center gap-4 text-[11px] font-medium tracking-[0.08em] text-[#777777]">
                        {project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 text-[#A0A0A0] hover:text-white"
                          >
                            <Github className="h-3.5 w-3.5" />
                            GitHub
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-1.5">
                            <Github className="h-3.5 w-3.5" />
                            Repo Pending
                          </span>
                        )}

                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 text-[#A0A0A0] hover:text-[#FF2020]"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            Demo
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-1.5">
                            <ExternalLink className="h-3.5 w-3.5" />
                            Demo Pending
                          </span>
                        )}
                      </div>
                    </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}
