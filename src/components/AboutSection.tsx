import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ABOUT_TIMELINE, PROFILE } from '../data/portfolio';

export function AboutSection() {
  const shouldReduceMotion = useReducedMotion();
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="about"
      className="relative z-10 overflow-hidden border-t border-white/10 bg-[#080808] py-24 lg:py-32"
    >
      {/* Subtle side crimson glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/4 h-[420px] w-[420px] rounded-full opacity-20 blur-[130px]"
        style={{ background: 'radial-gradient(circle, #FF2020 0%, transparent 70%)' }}
      />

      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* LEFT: Editorial Story & Red Vertical Timeline */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="font-display text-sm font-semibold tracking-[0.28em] text-[#FF2020]">
              ABOUT ME
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.3rem,4.4vw,3.6rem)] font-bold leading-[1.06] tracking-[0.02em] text-white">
              DRIVEN BY <span className="crimson-gradient-text">CODE &amp; IMPACT.</span>
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-[17px]">
              {PROFILE.aboutIntro}
            </p>

            {/* Red Vertical Journey Timeline */}
            <div className="relative mt-12 pl-8">
              <div
                aria-hidden="true"
                className="absolute bottom-2 left-[5px] top-2 w-[2px] bg-gradient-to-b from-[#FF2020] via-[#8B0000] to-transparent"
              />

              <div className="space-y-8">
                {ABOUT_TIMELINE.map((step, i) => (
                  <motion.div
                    key={step.year + step.title}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                    className="relative"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-[33px] top-1.5 h-3 w-3 rotate-45 border border-[#FF2020] bg-[#050505] shadow-[0_0_12px_#FF2020]"
                    />
                    <p className="font-mono text-xs font-medium tracking-[0.12em] text-[#FF2020] tabular-nums">
                      {step.year}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold tracking-[0.04em] text-white">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#A0A0A0]">{step.detail}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Dramatic Sculptural Portrait Composition */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex justify-center lg:col-span-5 lg:justify-end"
          >
            <div className="relative w-full max-w-[440px]">
              {/* Offset angular red glowing frame behind photo */}
              <div
                aria-hidden="true"
                className="angular-clip absolute -bottom-4 -right-4 inset-x-4 top-4 border border-[#FF2020]/55 shadow-[0_0_32px_rgba(255,32,32,0.18)]"
              />

              <div className="angular-clip relative aspect-[4/5] w-full overflow-hidden bg-[#111111]">
                {!imgFailed ? (
                  <img
                    src={PROFILE.aboutPortrait}
                    alt="Portrait of Niranjan S in a black suit"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="h-full w-full object-cover object-top contrast-[1.08] brightness-[0.92] saturate-[0.88]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#111111]">
                    <span className="font-display text-5xl font-bold text-[#FF2020]">
                      {PROFILE.fullName}
                    </span>
                  </div>
                )}

                {/* Subtle crimson mood duotone wash */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#050505]/90 via-transparent to-[#8B0000]/25"
                />

                <div className="absolute inset-x-0 bottom-0 p-7">
                  <p className="font-display text-2xl font-bold tracking-[0.06em] text-white">
                    {PROFILE.fullName}
                  </p>
                  <p className="mt-1 text-xs font-medium tracking-[0.14em] text-[#FF2020]">
                    V.S.B ENGINEERING COLLEGE · B.E. CSE 2028
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
