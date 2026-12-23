import { useEffect, useRef } from 'react';
import type { AtmosphereEffect } from '../types';

interface AtmosphereCanvasProps {
  effect: AtmosphereEffect;
  enabled: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
}

export function AtmosphereCanvas({ effect, enabled }: AtmosphereCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !enabled) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
    if (prefersReduced) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(300, Math.floor(rect.width));
      height = Math.max(180, Math.floor(rect.height));
      canvas.width = width;
      canvas.height = height;
    };
    resize();
    window.addEventListener('resize', resize);

    const count =
      effect === 'sunset_embers'
        ? 30
        : effect === 'water_shimmer'
          ? 30
          : 24;

    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx:
        effect === 'tropical_breeze'
          ? 0.35 + Math.random() * 0.35
          : (Math.random() - 0.35) * 0.35,
      vy:
        effect === 'sunset_embers'
          ? -0.25 - Math.random() * 0.35
          : effect === 'water_shimmer'
            ? (Math.random() - 0.5) * 0.1
            : -0.1 - Math.random() * 0.2,
      size: effect === 'sunset_embers' ? 1.5 + Math.random() * 2.2 : 1.5 + Math.random() * 2,
      alpha: 0.16 + Math.random() * 0.28,
      phase: Math.random() * Math.PI * 2,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.phase += 0.02;

        if (p.x > width + 80) p.x = -80;
        if (p.x < -80) p.x = width + 80;
        if (p.y > height + 40) p.y = -20;
        if (p.y < -40) p.y = height + 20;

        const twinkle = 0.65 + 0.35 * Math.sin(p.phase);

        if (effect === 'water_shimmer') {
          const w = 18 + Math.sin(p.phase) * 9;
          ctx.fillStyle = `rgba(224, 252, 249, ${p.alpha * 0.55})`;
          ctx.fillRect(p.x, Math.max(height * 0.52, p.y), w, 1.2);
        } else if (effect === 'sunset_embers') {
          ctx.fillStyle = `rgba(253, 186, 116, ${p.alpha * twinkle})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(255, 248, 224, ${p.alpha * twinkle})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [effect, enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full z-10"
    />
  );
}
