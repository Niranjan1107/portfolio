import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  isRed: boolean;
}

export function AmbientBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const count = width < 768 ? 28 : 54;
    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -(Math.random() * 0.28 + 0.08), // Subtle rising embers
      r: Math.random() * 1.8 + 0.5,
      alpha: Math.random() * 0.55 + 0.14,
      isRed: Math.random() > 0.25,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.y < -8) {
          p.y = height + 8;
          p.x = Math.random() * width;
        }
        if (p.x < -8) p.x = width + 8;
        if (p.x > width + 8) p.x = -8;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        if (p.isRed) {
          ctx.fillStyle = `rgba(255, 32, 32, ${p.alpha})`;
        } else {
          ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha * 0.55})`;
        }
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    window.addEventListener('resize', resize, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [shouldReduceMotion]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050505]" aria-hidden="true">
      {/* Dramatic crimson smoke atmosphere */}
      <div
        className="animate-smoke absolute -top-[18%] right-[-8%] h-[680px] w-[680px] rounded-full blur-[150px]"
        style={{
          background: 'radial-gradient(circle, rgba(255,32,32,0.42) 0%, rgba(139,0,0,0.22) 45%, transparent 72%)',
        }}
      />
      <div
        className="animate-smoke absolute bottom-[-20%] left-[-10%] h-[620px] w-[620px] rounded-full blur-[160px]"
        style={{
          animationDelay: '-8s',
          background: 'radial-gradient(circle, rgba(139,0,0,0.46) 0%, rgba(255,32,32,0.14) 50%, transparent 75%)',
        }}
      />

      {/* Subtle architectural diagonal light streak */}
      {!shouldReduceMotion && (
        <div
          className="animate-light-streak absolute inset-y-0 left-0 w-[340px]"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(255,32,32,0.06) 50%, transparent 100%)',
          }}
        />
      )}

      {/* Faint scanline grid */}
      <div className="scanline-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_22%,transparent_80%)]" />

      {/* Rising crimson ember particles */}
      {!shouldReduceMotion && (
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-90" />
      )}
    </div>
  );
}
