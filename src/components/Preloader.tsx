import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { PROFILE } from '../data/portfolio';

export function Preloader() {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(!shouldReduceMotion);

  useEffect(() => {
    if (shouldReduceMotion) {
      setVisible(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1050);
    return () => window.clearTimeout(timer);
  }, [shouldReduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-label="Loading portfolio"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050505]"
        >
          {/* Ambient crimson bloom behind loader title */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[340px] w-[340px] rounded-full opacity-30 blur-[110px]"
            style={{ background: 'radial-gradient(circle, #ff2020 0%, #8b0000 45%, transparent 75%)' }}
          />

          <motion.div
            initial={{ opacity: 0, y: 18, letterSpacing: '0.26em' }}
            animate={{ opacity: 1, y: 0, letterSpacing: '0.16em' }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="relative font-display text-4xl font-bold tracking-[0.16em] text-white sm:text-6xl"
          >
            <span className="crimson-gradient-text">{PROFILE.fullName}</span>
          </motion.div>

          <div className="relative mt-6 h-[2px] w-48 overflow-hidden bg-white/10">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '0%' }}
              transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
              className="h-full w-full bg-gradient-to-r from-[#8b0000] via-[#ff2020] to-white shadow-[0_0_16px_#ff2020]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
