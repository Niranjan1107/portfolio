import { motion, useReducedMotion } from 'framer-motion';
import { Briefcase, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION, INTERNSHIPS } from '../data/portfolio';
import { TiltCard } from './TiltCard';

export function ExperienceEducation() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      {/* Dedicated Internships Section */}
      <section
        id="internships"
        className="relative z-10 border-t border-white/10 bg-[#050505] py-24 lg:py-32"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-8%] top-[20%] h-[380px] w-[380px] rounded-full opacity-20 blur-[130px]"
          style={{ background: 'radial-gradient(circle, #FF2020 0%, transparent 70%)' }}
        />

        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="font-display text-sm font-semibold tracking-[0.28em] text-[#FF2020]">
              PROFESSIONAL EXPERIENCE
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.3rem,4.4vw,3.6rem)] font-bold leading-[1.06] tracking-[0.02em] text-white">
              <span className="crimson-gradient-text">INTERNSHIPS.</span>
            </h2>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {INTERNSHIPS.map((intern, idx) => (
              <motion.div
                key={intern.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <TiltCard className="crimson-panel angular-clip flex h-full flex-col justify-between p-8">
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <span className="angular-btn-clip inline-flex h-12 w-12 items-center justify-center border border-[#FF2020]/50 bg-[#FF2020]/10 text-[#FF2020] shadow-[0_0_20px_rgba(255,32,32,0.22)]">
                        <Briefcase className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-xs tracking-[0.12em] text-[#FF2020] tabular-nums">
                        {intern.period}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-2xl font-bold tracking-[0.03em] text-white sm:text-3xl">
                      {intern.role.toUpperCase()}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-white/85">
                      <span>{intern.organization}</span>
                      <span className="mx-2 text-white/25" aria-hidden="true">·</span>
                      <span className="text-[#A0A0A0]">{intern.mode}</span>
                    </p>

                    <ul className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm leading-relaxed text-[#A0A0A0]">
                      {intern.highlights.map((point) => (
                        <li key={point} className="flex items-start gap-3">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#FF2020] shadow-[0_0_8px_#FF2020]"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="mt-7 border-t border-white/10 pt-4 font-mono text-xs text-white/80">
                    {intern.skills.join('  ·  ')}
                  </p>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Timeline Section */}
      <section
        id="education"
        className="relative z-10 border-t border-white/10 bg-[#080808] py-24 lg:py-32"
      >
        <div className="mx-auto max-w-[1100px] px-6 lg:px-10">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-center"
          >
            <p className="font-display text-sm font-semibold tracking-[0.28em] text-[#FF2020]">
              ACADEMIC JOURNEY
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.3rem,4.4vw,3.6rem)] font-bold leading-[1.06] tracking-[0.02em] text-white">
              <span className="crimson-gradient-text">EDUCATION.</span>
            </h2>
          </motion.div>

          <div className="relative mx-auto mt-16 max-w-3xl">
            <motion.div
              aria-hidden="true"
              initial={shouldReduceMotion ? false : { scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="absolute bottom-0 left-[23px] top-0 w-[2px] origin-top bg-gradient-to-b from-[#FF2020] via-[#8B0000] to-transparent shadow-[0_0_16px_rgba(255,32,32,0.5)]"
            />

            {EDUCATION.map((edu) => (
              <motion.article
                key={edu.institution}
                initial={shouldReduceMotion ? false : { opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="relative pl-16 sm:pl-20"
              >
                <span
                  aria-hidden="true"
                  className="angular-btn-clip absolute left-[4px] top-2 inline-flex h-10 w-10 items-center justify-center border border-[#FF2020] bg-[#050505] text-[#FF2020] shadow-[0_0_24px_rgba(255,32,32,0.55)]"
                >
                  <GraduationCap className="h-5 w-5" />
                </span>

                <div className="crimson-panel angular-clip p-8 sm:p-10">
                  <p className="font-mono text-xs tracking-[0.14em] text-[#FF2020] tabular-nums">
                    <span>{edu.period}</span>
                    <span className="mx-2.5 text-white/25" aria-hidden="true">·</span>
                    <span className="text-white/85">{edu.cgpa}</span>
                  </p>

                  <h3 className="mt-3 font-display text-3xl font-bold tracking-[0.03em] text-white sm:text-4xl">
                    {edu.degree.toUpperCase()}
                  </h3>
                  <p className="mt-1 font-display text-lg font-semibold tracking-[0.08em] text-[#FF2020]">
                    {edu.branch.toUpperCase()}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#A0A0A0]">
                    <span className="font-semibold text-white">{edu.institution}</span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#FF2020]" />
                      {edu.location}
                    </span>
                  </div>

                  <p className="mt-1 font-mono text-xs text-[#A0A0A0]">
                    {edu.expectedGraduation}
                  </p>

                  <ul className="mt-7 space-y-3 border-t border-white/10 pt-6 text-sm leading-relaxed text-[#A0A0A0]">
                    {edu.highlights.map((line) => (
                      <li key={line} className="flex items-start gap-3">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#FF2020]"
                          aria-hidden="true"
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
