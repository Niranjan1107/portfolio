import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_ITEMS = [
  { id: 'home', label: 'HOME' },
  { id: 'about', label: 'ABOUT' },
  { id: 'skills', label: 'SKILLS' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'internships', label: 'INTERNSHIPS' },
  { id: 'education', label: 'EDUCATION' },
  { id: 'certifications', label: 'CERTIFICATIONS' },
  { id: 'books', label: 'BOOKS' },
  { id: 'contact', label: 'CONTACT' },
];

export function Navbar() {
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActive(id);
          });
        },
        { rootMargin: '-34% 0px -54% 0px', threshold: 0.01 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const navigate = (id: string) => {
    setMobileOpen(false);
    setActive(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#FF2020]/20 bg-[#050505]/88 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.65)]'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-[1320px] items-center justify-between gap-4 px-6 lg:px-10">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            navigate('home');
          }}
          className="font-display text-xl font-bold tracking-[0.14em] text-white whitespace-nowrap shrink-0 transition-all hover:drop-shadow-[0_0_12px_rgba(255,32,32,0.8)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2020]"
        >
          {PROFILE.fullName.split(' ')[0]}{' '}
          <span className="text-[#FF2020]">{PROFILE.fullName.split(' ')[1]}</span>
        </a>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-5">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(item.id);
                }}
                className={`relative py-2 font-display text-[12px] font-semibold tracking-[0.15em] whitespace-nowrap shrink-0 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2020] ${
                  isActive
                    ? 'text-white drop-shadow-[0_0_10px_rgba(255,32,32,0.75)]'
                    : 'text-[#A0A0A0] hover:text-white hover:drop-shadow-[0_0_10px_rgba(255,32,32,0.65)]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="crimson-nav-indicator"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#FF2020] shadow-[0_0_12px_#FF2020]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="inline-flex h-11 w-11 items-center justify-center border border-[#FF2020]/35 bg-[#111111]/80 text-white lg:hidden angular-btn-clip focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2020]"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="border-b border-[#FF2020]/25 bg-[#050505]/95 px-6 pb-6 pt-3 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex flex-col divide-y divide-white/10">
              {NAV_ITEMS.map((item) => {
                const isActive = active === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(item.id);
                    }}
                    className={`flex min-h-[44px] items-center justify-between py-2.5 font-display text-sm font-semibold tracking-[0.18em] transition-colors ${
                      isActive ? 'text-[#FF2020]' : 'text-[#A0A0A0] hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        className="h-1.5 w-6 bg-[#FF2020] shadow-[0_0_8px_#FF2020]"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
