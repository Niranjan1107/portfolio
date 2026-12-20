import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface Ember {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  hue: 'red' | 'orange' | 'spark';
}

interface SmokeWisp {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
}

export function HeroFireCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = canvas.offsetWidth || window.innerWidth;
    let height = canvas.offsetHeight || window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = canvas.offsetWidth || window.innerWidth;
      height = canvas.offsetHeight || window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const spawnEmber = (initialRandomY = false): Ember => {
      // Concentrate embers slightly toward the portrait side (right half) and bottom edge
      const biasRight = Math.random() < 0.68;
      const x = biasRight
        ? width * (0.42 + Math.random() * 0.56)
        : width * Math.random();
      const y = initialRandomY
        ? Math.random() * height
        : height * (0.86 + Math.random() * 0.22);
      const roll = Math.random();
      const hue: Ember['hue'] = roll < 0.45 ? 'red' : roll < 0.85 ? 'orange' : 'spark';
      return {
        x,
        y,
        vx: (Math.random() - 0.5) * 0.35,
        vy: -(hue === 'spark' ? Math.random() * 1.45 + 0.65 : Math.random() * 0.85 + 0.32),
        size: hue === 'spark' ? Math.random() * 1.3 + 0.6 : Math.random() * 2.4 + 1.0,
        life: initialRandomY ? Math.random() * 160 : 0,
        maxLife: Math.random() * 180 + 160,
        swayAmp: Math.random() * 0.55 + 0.18,
        swayFreq: Math.random() * 0.025 + 0.012,
        phase: Math.random() * Math.PI * 2,
        hue,
      };
    };

    const emberCount = width < 768 ? 38 : 74;
    const embers: Ember[] = Array.from({ length: emberCount }, () => spawnEmber(true));

    const smokeCount = width < 768 ? 5 : 9;
    const smokes: SmokeWisp[] = Array.from({ length: smokeCount }, () => ({
      x: width * (0.45 + Math.random() * 0.5),
      y: height * (0.45 + Math.random() * 0.55),
      r: Math.random() * 140 + 110,
      vx: (Math.random() - 0.5) * 0.16,
      vy: -(Math.random() * 0.18 + 0.06),
      alpha: Math.random() * 0.06 + 0.025,
    }));

    let tick = 0;

    const render = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      // Subtle rising red-amber atmospheric smoke wisps
      for (const s of smokes) {
        s.x += s.vx;
        s.y += s.vy;
        if (s.y + s.r < 0) {
          s.y = height + s.r * 0.6;
          s.x = width * (0.42 + Math.random() * 0.55);
        }
        const grad = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r);
        grad.addColorStop(0, `rgba(180, 22, 8, ${s.alpha})`);
        grad.addColorStop(0.55, `rgba(110, 0, 0, ${s.alpha * 0.45})`);
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Additive glowing red & orange fire embers + tiny bright sparks
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      for (let i = 0; i < embers.length; i++) {
        const e = embers[i];
        e.life += 1;
        e.x += e.vx + Math.sin(tick * e.swayFreq + e.phase) * e.swayAmp;
        e.y += e.vy;

        const progress = e.life / e.maxLife;
        const fade = progress < 0.15
          ? progress / 0.15
          : progress > 0.72
            ? Math.max(0, (1 - progress) / 0.28)
            : 1;

        if (e.life >= e.maxLife || e.y < -16) {
          embers[i] = spawnEmber(false);
          continue;
        }

        const glowRadius = e.hue === 'spark' ? e.size * 3.2 : e.size * 4.5;
        const g = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, glowRadius);

        if (e.hue === 'red') {
          g.addColorStop(0, `rgba(255, 68, 40, ${fade * 0.92})`);
          g.addColorStop(0.45, `rgba(255, 24, 16, ${fade * 0.36})`);
          g.addColorStop(1, 'rgba(139, 0, 0, 0)');
        } else if (e.hue === 'orange') {
          g.addColorStop(0, `rgba(255, 160, 56, ${fade * 0.95})`);
          g.addColorStop(0.4, `rgba(255, 78, 12, ${fade * 0.42})`);
          g.addColorStop(1, 'rgba(160, 20, 0, 0)');
        } else {
          g.addColorStop(0, `rgba(255, 232, 170, ${fade})`);
          g.addColorStop(0.5, `rgba(255, 110, 32, ${fade * 0.45})`);
          g.addColorStop(1, 'rgba(255, 32, 0, 0)');
        }

        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(e.x, e.y, glowRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
    };
  }, [shouldReduceMotion]);

  if (shouldReduceMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[2] h-full w-full"
    />
  );
}
