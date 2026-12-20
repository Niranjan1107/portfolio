import { motion, useReducedMotion } from 'framer-motion';
import { Award, BookOpen, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATIONS, PROFILE, PUBLISHED_BOOKS, type BookItem } from '../data/portfolio';

function Book3DShowcase({ book, index }: { book: BookItem; index: number }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      className="crimson-panel angular-clip group relative flex flex-col items-center gap-8 p-8 sm:flex-row sm:items-stretch sm:p-10"
    >
      {/* Interactive 3D Hardcover Book Object */}
      <div className="relative flex shrink-0 items-center justify-center py-4 sm:w-[210px]">
        {/* Crimson ambient floor glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-1 h-14 w-36 rounded-full bg-[#FF2020]/45 blur-[28px] transition-all duration-500 group-hover:bg-[#FF2020]/75 group-hover:blur-[34px]"
        />

        <motion.div
          whileHover={
            shouldReduceMotion
              ? undefined
              : { rotateY: -22, rotateX: 6, y: -8, scale: 1.04 }
          }
          animate={
            shouldReduceMotion
              ? undefined
              : { y: [0, -5, 0] }
          }
          transition={{
            y: { duration: 4.6 + index * 0.6, repeat: Infinity, ease: 'easeInOut' },
            rotateY: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
          }}
          style={{ perspective: 1000, transformStyle: 'preserve-3d' }}
          className="relative h-[265px] w-[178px] cursor-default"
        >
          {/* Spine shadow / left thickness */}
          <div
            aria-hidden="true"
            className="absolute inset-y-1 -left-[10px] w-[14px] rounded-l-sm bg-gradient-to-r from-[#240404] via-[#5c0808] to-[#1a0505] shadow-lg"
            style={{ transform: 'rotateY(-62deg)', transformOrigin: 'right center' }}
          />

          {/* Cream paper edge thickness on right */}
          <div
            aria-hidden="true"
            className="absolute inset-y-[5px] -right-[7px] w-[10px] bg-gradient-to-r from-[#d4d4d4] via-[#f0f0f0] to-[#b8b8b8]"
            style={{ transform: 'rotateY(72deg)', transformOrigin: 'left center' }}
          />

          {/* Front Hardcover */}
          <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-r-md border border-[#FF2020]/50 bg-gradient-to-br from-[#190505] via-[#0b0b0b] to-[#050505] p-5 shadow-[0_22px_45px_rgba(0,0,0,0.85),0_0_28px_rgba(255,32,32,0.18)]">
            {/* Foil shimmer overlay on hover */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-full"
            />

            {/* Top decorative crimson rule */}
            <div>
              <div className="h-[2px] w-10 bg-[#FF2020] shadow-[0_0_10px_#FF2020]" />
              <p className="mt-3 font-mono text-[9px] tracking-[0.2em] text-[#FF2020]">
                {book.number}
              </p>
            </div>

            {/* Book Title Directly Embossed */}
            <div className="my-auto py-2">
              <h4 className="font-display text-[19px] font-bold leading-[1.12] tracking-[0.03em] text-white drop-shadow-[0_2px_10px_rgba(255,32,32,0.35)]">
                {book.title.toUpperCase()}
              </h4>
              <div className="mt-3 h-px w-full bg-gradient-to-r from-[#FF2020]/70 to-transparent" />
            </div>

            {/* Author & KDP Footer on Cover */}
            <div>
              <p className="font-display text-[11px] font-semibold tracking-[0.18em] text-white/90">
                {PROFILE.fullName}
              </p>
              <p className="mt-0.5 font-mono text-[8px] tracking-[0.16em] text-[#FF2020]">
                AMAZON KDP
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Editorial Details Beside Book */}
      <div className="flex flex-1 flex-col justify-center text-left">
        <p className="font-mono text-xs tracking-[0.16em] text-[#FF2020]">
          {book.number} · {book.genreLabel.toUpperCase()}
        </p>
        <h3 className="mt-2 font-display text-2xl font-bold leading-tight tracking-[0.03em] text-white sm:text-3xl">
          &ldquo;{book.title}&rdquo;
        </h3>
        <p className="mt-1.5 text-sm font-medium text-white/85">{book.subtitle}</p>
        <p className="mt-4 text-sm leading-relaxed text-[#A0A0A0]">{book.description}</p>

        <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-white/10 pt-4 text-xs font-medium text-white/90">
          <BookOpen className="h-4 w-4 text-[#FF2020] shrink-0" />
          <span>{book.platforms}</span>
        </div>
      </div>
    </motion.article>
  );
}

export function CredentialsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      {/* Certifications & Hackathons Section — NO View Certificate Buttons/Pages */}
      <section
        id="certifications"
        className="relative z-10 border-t border-white/10 bg-[#050505] py-24 lg:py-32"
      >
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="font-display text-sm font-semibold tracking-[0.28em] text-[#FF2020]">
              VERIFIED CREDENTIALS
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.3rem,4.4vw,3.6rem)] font-bold leading-[1.06] tracking-[0.02em] text-white">
              CERTIFICATIONS &amp; <span className="crimson-gradient-text">HACKATHONS.</span>
            </h2>
          </motion.div>

          {/* Clean Certificate Cards (No View Certificate Pages) */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATIONS.map((cert, i) => (
              <motion.article
                key={cert.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.45, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="crimson-panel angular-clip flex h-full flex-col justify-between p-7"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="angular-btn-clip inline-flex h-11 w-11 shrink-0 items-center justify-center border border-[#FF2020]/45 bg-[#FF2020]/10 text-[#FF2020] shadow-[0_0_16px_rgba(255,32,32,0.18)]">
                      <Award className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs text-[#FF2020] tabular-nums">
                      {cert.date}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold leading-snug tracking-[0.02em] text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-2 text-sm text-white/80">{cert.issuer}</p>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4 font-mono text-xs tracking-[0.08em] text-[#A0A0A0]">
                  {cert.category.toUpperCase()}
                </div>
              </motion.article>
            ))}
          </div>

          {/* Achievements & Hackathons Row */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {ACHIEVEMENTS.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="crimson-panel angular-clip flex items-start gap-5 p-7"
              >
                <span className="angular-btn-clip inline-flex h-11 w-11 shrink-0 items-center justify-center border border-[#FF2020]/45 bg-[#FF2020]/10 text-[#FF2020]">
                  <Trophy className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-xs text-[#FF2020]">{item.meta}</p>
                  <h3 className="mt-1 font-display text-xl font-bold tracking-[0.04em] text-white">
                    {item.title.toUpperCase()}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A0A0A0]">{item.description}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Dedicated Eye-Catching Amazon KDP Published Books Section */}
      <section
        id="books"
        className="relative z-10 overflow-hidden border-t border-[#FF2020]/20 bg-[#080808] py-24 lg:py-32"
      >
        {/* Dramatic ambient red literary glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[460px] w-[72vw] -translate-x-1/2 -translate-y-1/2 opacity-22 blur-[150px]"
          style={{ background: 'radial-gradient(ellipse, #FF2020 0%, #8B0000 45%, transparent 72%)' }}
        />

        <div className="relative z-10 mx-auto max-w-[1320px] px-6 lg:px-10">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-center"
          >
            <p className="font-display text-sm font-semibold tracking-[0.28em] text-[#FF2020]">
              PUBLISHED AUTHOR · AMAZON KDP
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.3rem,4.6vw,3.8rem)] font-bold leading-[1.06] tracking-[0.02em] text-white">
              MY PUBLISHED <span className="crimson-gradient-text">BOOKS.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#A0A0A0] sm:text-base">
              Beyond software engineering, I am the published author of two full-length novels
              released on <span className="font-semibold text-white">Amazon KDP</span> and indexed
              on <span className="font-semibold text-white">Google Books</span>.
            </p>
          </motion.div>

          <div className="mt-14 grid grid-cols-1 gap-8 xl:grid-cols-2">
            {PUBLISHED_BOOKS.map((book, idx) => (
              <Book3DShowcase key={book.id} book={book} index={idx} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
