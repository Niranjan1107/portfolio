import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

export function CustomCursor() {
  const shouldReduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-120);
  const mouseY = useMotionValue(-120);
  const ringX = useSpring(mouseX, { stiffness: 300, damping: 26, mass: 0.4 });
  const ringY = useSpring(mouseY, { stiffness: 300, damping: 26, mass: 0.4 });
  const glowX = useSpring(mouseX, { stiffness: 120, damping: 28, mass: 0.8 });
  const glowY = useSpring(mouseY, { stiffness: 120, damping: 28, mass: 0.8 });

  useEffect(() => {
    if (shouldReduceMotion) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);
      const target = e.target as HTMLElement | null;
      setHovering(Boolean(target?.closest('a, button, input, textarea, [role="button"]')));
    };
    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [mouseX, mouseY, shouldReduceMotion, visible]);

  if (!enabled || shouldReduceMotion) return null;

  return (
    <>
      {/* Ambient soft red glow following cursor */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[5] hidden h-[340px] w-[340px] rounded-full opacity-20 blur-[90px] md:block"
        style={{
          x: glowX,
          y: glowY,
          translateX: '-50%',
          translateY: '-50%',
          background: 'radial-gradient(circle, rgba(255,32,32,0.75) 0%, transparent 70%)',
        }}
        animate={{ opacity: visible ? 0.18 : 0 }}
        transition={{ duration: 0.25 }}
      />

      {/* Crisp interactive ring */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[90] hidden rounded-full border md:block"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: hovering ? 46 : 24,
          height: hovering ? 46 : 24,
          opacity: visible ? 1 : 0,
          borderColor: hovering ? 'rgba(255, 32, 32, 0.95)' : 'rgba(255, 32, 32, 0.5)',
          boxShadow: hovering ? '0 0 18px rgba(255, 32, 32, 0.45)' : 'none',
        }}
        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
      />
    </>
  );
}
