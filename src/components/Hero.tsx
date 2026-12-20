import { type MouseEvent, useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { HeroFireCanvas } from './HeroFireCanvas';
import { MagneticButton } from './MagneticButton';

const FLOATING_SYMBOLS = [
  { text: '</>', className: 'left-[4%] top-[20%] text-sm text-[#FF4500]/45', delay: 0 },
  { text: '{ }', className: 'right-[6%] top-[16%] text-base text-white/30', delay: 0.9 },
  { text: '01', className: 'left-[8%] bottom-[32%] text-xs text-white/28', delay: 1.6 },
  { text: 'λ', className: 'right-[10%] bottom-[36%] text-lg text-[#FF6B00]/40', delay: 0.4 },
];

export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const [idx, setIdx] = useState(0);
  const [typed, setTyped] = useState<string>(PROFILE.typingTitles[0]);
  const [deleting, setDeleting] = useState(false);
  const [portraitSrc, setPortraitSrc] = useState<string>(PROFILE.heroCutout);
  const [imgFailed, setImgFailed] = useState(false);

  // Subtle mouse-following spotlight strictly inside the hero frame
  const spotX = useMotionValue(68);
  const spotY = useMotionValue(50);
  const smoothSpotX = useSpring(spotX, { stiffness: 90, damping: 24 });
  const smoothSpotY = useSpring(spotY, { stiffness: 90, damping: 24 });

  const { scrollY } = useScroll();
  const portraitScrollY = useTransform(scrollY, [0, 620], [0, shouldReduceMotion ? 0 : 42]);
  const spotlightBackground = useTransform(
    [smoothSpotX, smoothSpotY],
    ([x, y]) =>
      `radial-gradient(520px circle at ${x}% ${y}%, rgba(255,68,24,0.16), transparent 60%)`
  );

  useEffect(() => {
    if (shouldReduceMotion) {
      setTyped(PROFILE.typingTitles[0]);
      return;
    }

    const word = PROFILE.typingTitles[idx];
    let delay = deleting ? 32 : 66;
    if (!deleting && typed === word) delay = 1900;
    else if (deleting && typed === '') delay = 250;

    const timer = window.setTimeout(() => {
      if (!deleting && typed === word) setDeleting(true);
      else if (deleting && typed === '') {
        setDeleting(false);
        setIdx((p) => (p + 1) % PROFILE.typingTitles.length);
      } else if (deleting) {
        setTyped(word.slice(0, Math.max(0, typed.length - 1)));
      } else {
        setTyped(word.slice(0, typed.length + 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [typed, deleting, idx, shouldReduceMotion]);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    spotX.set(((e.clientX - rect.left) / rect.width) * 100);
    spotY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative z-10 flex min-h-[100svh] items-center overflow-hidden bg-[#050505] px-6 pb-12 pt-24 md:px-8 md:pb-8 md:pt-20 lg:px-12"
    >
      {/* Subtle animated coordinate grid */}
      <div
        aria-hidden="true"
        className="scanline-grid pointer-events-none absolute inset-0 z-[1] opacity-65 [mask-image:radial-gradient(ellipse_at_68%_50%,black_18%,transparent_76%)]"
      />

      {/* Mouse-following crimson-orange spotlight */}
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] opacity-55"
          style={{ background: spotlightBackground }}
        />
      )}

      {/* Atmospheric layered smoke / fiery bottom glow */}
      <div
        aria-hidden="true"
        className="animate-smoke pointer-events-none absolute -bottom-24 right-[-6%] z-[1] h-[520px] w-[62vw] rounded-full blur-[130px]"
        style={{
          background:
            'radial-gradient(ellipse at 65% 58%, rgba(255,48,16,0.52) 0%, rgba(165,12,0,0.34) 42%, transparent 74%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-[18%] z-[1] h-[360px] w-[420px] rounded-full opacity-20 blur-[120px]"
        style={{
          background: 'radial-gradient(circle, rgba(255,95,20,0.55) 0%, transparent 72%)',
        }}
      />

      {/* Moving horizontal diagonal red light streak */}
      {!shouldReduceMotion && (
        <div
          aria-hidden="true"
          className="animate-light-streak pointer-events-none absolute inset-y-0 left-0 z-[1] w-[260px]"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(255,58,24,0.09) 50%, transparent 100%)',
          }}
        />
      )}

      {/* Lightweight real-time fire embers, sparks & rising smoke wisps */}
      <HeroFireCanvas />

      {/* STRICT TWO-COLUMN DESKTOP/TABLET LAYOUT (never wraps portrait below text >= 768px) */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1260px] grid-cols-1 items-center gap-10 md:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] md:gap-6 lg:gap-10">
        {/* LEFT COLUMN (50–55%) */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, x: -26 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.72, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="min-w-0 flex flex-col justify-center"
        >
          <p className="font-display text-xs font-semibold tracking-[0.28em] text-[#FF3B20] drop-shadow-[0_0_12px_rgba(255,32,32,0.55)] sm:text-sm">
            {PROFILE.kicker}
          </p>

          <h1 className="mt-3 font-display text-[clamp(2.85rem,6vw,5.4rem)] font-bold leading-[0.95] tracking-[0.02em] text-white">
            HI, I&apos;M
            <span className="mt-1 block crimson-gradient-text drop-shadow-[0_6px_30px_rgba(255,32,32,0.34)]">
              {PROFILE.fullName}
            </span>
          </h1>

          {/* Animated Typing Job Title with glowing red line & cursor */}
          <div className="mt-5 flex min-h-[2.2rem] items-center">
            <span
              className="mr-3 h-[2px] w-9 shrink-0 bg-gradient-to-r from-[#FF2020] to-[#FF7A00] shadow-[0_0_12px_#FF2020]"
              aria-hidden="true"
            />
            <p className="font-display text-[clamp(1rem,1.9vw,1.5rem)] font-semibold tracking-[0.14em] text-white/95 truncate">
              {typed}
              {!shouldReduceMotion && (
                <span
                  aria-hidden="true"
                  className="ml-1.5 inline-block h-[1.02em] w-[3px] translate-y-[2px] bg-[#FF2020] align-middle shadow-[0_0_12px_#FF2020] animate-pulse"
                />
              )}
            </p>
          </div>

          <p className="mt-5 max-w-lg text-sm leading-relaxed text-[#B3B3B3] sm:text-base">
            {PROFILE.heroIntro}
          </p>

          {/* Verified Stats Row */}
          <div className="mt-7 grid max-w-lg grid-cols-2 gap-4 border-y border-white/10 py-4 sm:grid-cols-4">
            <div>
              <p className="font-mono text-xl font-medium text-white tabular-nums sm:text-2xl">
                100+
              </p>
              <p className="mt-0.5 text-[11px] tracking-[0.06em] text-[#A0A0A0]">LeetCode Solved</p>
            </div>
            <div>
              <p className="font-mono text-xl font-medium text-white tabular-nums sm:text-2xl">
                4
              </p>
              <p className="mt-0.5 text-[11px] tracking-[0.06em] text-[#A0A0A0]">Projects</p>
            </div>
            <div>
              <p className="font-mono text-xl font-medium text-white tabular-nums sm:text-2xl">
                2
              </p>
              <p className="mt-0.5 text-[11px] tracking-[0.06em] text-[#A0A0A0]">Internships</p>
            </div>
            <div>
              <p className="font-mono text-xl font-medium text-[#FF3B20] tabular-nums sm:text-2xl">
                2
              </p>
              <p className="mt-0.5 text-[11px] tracking-[0.06em] text-[#A0A0A0]">KDP Books</p>
            </div>
          </div>

          {/* Primary & Secondary CTAs with Animated Glowing Border */}
          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <MagneticButton>
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="angular-btn-clip inline-flex min-h-[48px] items-center justify-center gap-2 bg-gradient-to-r from-[#FF2020] to-[#E54000] px-6 py-3 font-display text-xs font-bold tracking-[0.16em] text-white whitespace-nowrap shrink-0 transition-all hover:brightness-110 hover:shadow-[0_0_32px_rgba(255,48,16,0.68)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:text-sm"
              >
                EXPLORE MY WORK
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </MagneticButton>

            <MagneticButton>
              <span className="animated-crimson-border angular-btn-clip inline-flex p-[1.5px]">
                <a
                  href={PROFILE.resumeUrl}
                  download="Niranjan_S_Resume.pdf"
                  className="angular-btn-clip inline-flex min-h-[45px] items-center justify-center gap-2 bg-[#0c0c0c] px-6 py-2.5 font-display text-xs font-bold tracking-[0.16em] text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#1a0704] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2020] sm:text-sm"
                >
                  <Download className="h-4 w-4 text-[#FF3B20]" />
                  DOWNLOAD RESUME
                </a>
              </span>
            </MagneticButton>
          </div>

          {/* Social Links */}
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-10 w-10 items-center justify-center border border-white/15 bg-[#111111]/80 text-white/85 angular-btn-clip transition-all hover:border-[#FF2020] hover:text-white hover:shadow-[0_0_20px_rgba(255,32,32,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2020]"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-10 w-10 items-center justify-center border border-white/15 bg-[#111111]/80 text-white/85 angular-btn-clip transition-all hover:border-[#FF2020] hover:text-white hover:shadow-[0_0_20px_rgba(255,32,32,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2020]"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <span className="h-px w-8 bg-white/15" aria-hidden="true" />
            <span className="font-mono text-xs text-[#A0A0A0]">{PROFILE.location}</span>
          </div>
        </motion.div>

        {/* RIGHT COLUMN (45–50%): Vertically Centered Large Portrait with Fiery Lighting */}
        <motion.div
          style={{ y: portraitScrollY }}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="group relative flex min-w-0 items-center justify-center md:self-stretch"
        >
          {/* Red-Orange Volumetric Light Rays fanning behind the portrait */}
          <div
            aria-hidden="true"
            className="animate-ray-breath pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
          >
            <div
              className="h-[460px] w-[460px] rounded-full opacity-55 blur-[28px] md:h-[560px] md:w-[560px]"
              style={{
                background:
                  'conic-gradient(from 15deg, transparent 0deg, rgba(255,40,16,0.42) 18deg, transparent 42deg, rgba(255,100,20,0.3) 76deg, transparent 102deg, rgba(255,32,32,0.45) 148deg, transparent 178deg, rgba(220,40,0,0.35) 225deg, transparent 265deg, rgba(255,70,18,0.38) 310deg, transparent 360deg)',
              }}
            />
          </div>

          {/* Pulsing Fiery Red-Orange Core Glow directly behind Niranjan */}
          <motion.div
            aria-hidden="true"
            animate={
              shouldReduceMotion
                ? undefined
                : { scale: [0.94, 1.07, 0.94], opacity: [0.65, 0.95, 0.65] }
            }
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute h-[340px] w-[340px] rounded-full blur-[82px] md:h-[430px] md:w-[430px] lg:h-[480px] lg:w-[480px]"
            style={{
              background:
                'radial-gradient(circle, rgba(255,82,24,0.68) 0%, rgba(255,24,18,0.62) 38%, rgba(139,0,0,0.34) 62%, transparent 78%)',
            }}
          />

          {/* Glowing Geometric Outlines */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex h-[320px] w-[320px] items-center justify-center md:h-[400px] md:w-[400px] lg:h-[470px] lg:w-[470px]"
          >
            <svg
              viewBox="0 0 400 400"
              className="animate-spin-slow absolute h-full w-full opacity-55"
              fill="none"
            >
              <polygon
                points="200,12 334,66 388,200 334,334 200,388 66,334 12,200 66,66"
                stroke="#FF3B1A"
                strokeWidth="1.25"
                strokeDasharray="24 12"
              />
            </svg>
            <svg
              viewBox="0 0 400 400"
              className="animate-spin-reverse-slow absolute h-[80%] w-[80%] opacity-80"
              fill="none"
            >
              <polygon
                points="200,18 382,200 200,382 18,200"
                stroke="url(#hero-fire-diamond)"
                strokeWidth="1.6"
              />
              <defs>
                <linearGradient id="hero-fire-diamond" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FF7A18" stopOpacity="0.95" />
                  <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#FF2020" stopOpacity="0.95" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Subtle Floating Technical Symbols Around Portrait */}
          {!shouldReduceMotion &&
            FLOATING_SYMBOLS.map((sym) => (
              <motion.span
                key={sym.text}
                aria-hidden="true"
                animate={{ y: [0, -10, 0], opacity: [0.25, 0.72, 0.25] }}
                transition={{
                  duration: 4.5,
                  delay: sym.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className={`pointer-events-none absolute z-20 hidden font-mono font-medium select-none sm:block ${sym.className}`}
              >
                {sym.text}
              </motion.span>
            ))}

          {/* ACTUAL TRANSPARENT CUTOUT PORTRAIT (object-contain, zero cropping, zero card box!) */}
          <motion.div
            animate={shouldReduceMotion ? undefined : { y: [0, -7, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="relative z-10 flex w-full items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
          >
            {!imgFailed ? (
              <div className="relative flex items-center justify-center">
                <img
                  src={portraitSrc}
                  alt="Professional portrait of Niranjan S"
                  referrerPolicy="no-referrer"
                  onError={() => {
                    if (portraitSrc !== PROFILE.heroFallback) {
                      setPortraitSrc(PROFILE.heroFallback);
                    } else {
                      setImgFailed(true);
                    }
                  }}
                  className="block max-h-[420px] w-auto max-w-full select-none object-contain object-center contrast-[1.06] brightness-[0.98] drop-shadow-[0_0_26px_rgba(255,48,16,0.44)] transition-all duration-500 group-hover:drop-shadow-[0_0_40px_rgba(255,68,24,0.68)] md:max-h-[68vh] lg:max-h-[80vh]"
                />

                {/* Silhouette-Masked Light Sweep Across Portrait */}
                {!shouldReduceMotion && portraitSrc === PROFILE.heroCutout && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 overflow-hidden"
                    style={{
                      WebkitMaskImage: `url(${PROFILE.heroCutout})`,
                      WebkitMaskSize: 'contain',
                      WebkitMaskRepeat: 'no-repeat',
                      WebkitMaskPosition: 'center',
                      maskImage: `url(${PROFILE.heroCutout})`,
                      maskSize: 'contain',
                      maskRepeat: 'no-repeat',
                      maskPosition: 'center',
                    }}
                  >
                    <div
                      className="animate-portrait-sweep h-full w-1/3"
                      style={{
                        background:
                          'linear-gradient(90deg, transparent 0%, rgba(255,140,80,0.42) 50%, transparent 100%)',
                      }}
                    />
                  </div>
                )}

                {/* Soft bottom atmospheric fade blending waist cleanly into #050505 */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 -bottom-1 h-24 bg-gradient-to-t from-[#050505] via-[#050505]/55 to-transparent"
                />
              </div>
            ) : (
              <div className="flex h-[360px] w-full items-center justify-center">
                <span className="font-display text-6xl font-bold text-[#FF2020]">NS</span>
              </div>
            )}
          </motion.div>
        </motion.div>
      </div>

      {/* Glowing Scroll Indicator */}
      <button
        type="button"
        onClick={() => scrollTo('about')}
        aria-label="Scroll to About section"
        className="absolute bottom-5 left-1/2 z-30 hidden -translate-x-1/2 flex-col items-center gap-1 font-display text-[11px] font-semibold tracking-[0.26em] text-[#A0A0A0] transition-all hover:text-white hover:drop-shadow-[0_0_12px_rgba(255,32,32,0.85)] md:flex"
      >
        <span>SCROLL</span>
        <motion.span
          animate={shouldReduceMotion ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-4 w-4 text-[#FF2020] drop-shadow-[0_0_10px_#FF2020]" />
        </motion.span>
      </button>
    </section>
  );
}
