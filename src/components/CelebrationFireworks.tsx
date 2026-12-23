import { useEffect, useRef } from 'react';

interface CelebrationFireworksProps {
  intensity?: 'ambient' | 'party';
  active?: boolean;
  burstTrigger?: number;
  className?: string;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  twinkle: number;
  isConfetti?: boolean;
  rot?: number;
  vrot?: number;
}

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
  trail: Array<{ x: number; y: number }>;
}

const CELEBRATION_PALETTE = [
  '#FBBF24', // Warm Gold
  '#FDE68A', // Champagne Spark
  '#00F5D4', // Pulse Teal
  '#6BFF3E', // Electric Lime
  '#FF4D6D', // Festive Crimson
  '#FFFFFF', // Crisp White Flash
  '#FB923C', // Sunset Amber
];

export function CelebrationFireworks({
  intensity = 'party',
  active = true,
  burstTrigger = 0,
  className = '',
}: CelebrationFireworksProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sparksRef = useRef<Spark[]>([]);
  const rocketsRef = useRef<Rocket[]>([]);

  const spawnBurst = (width: number, height: number, x?: number, y?: number) => {
    const cx = x ?? width * (0.1 + Math.random() * 0.8);
    const cy = y ?? height * (0.12 + Math.random() * 0.45);
    const primary =
      CELEBRATION_PALETTE[Math.floor(Math.random() * CELEBRATION_PALETTE.length)];
    const secondary =
      CELEBRATION_PALETTE[Math.floor(Math.random() * CELEBRATION_PALETTE.length)];
    const count = intensity === 'party' ? 38 : 22;

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
      const speed =
        (intensity === 'party' ? 1.8 : 1.15) + Math.random() * (intensity === 'party' ? 3.2 : 1.9);
      sparksRef.current.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        maxLife: 48 + Math.random() * 34,
        size: 1.5 + Math.random() * 2.1,
        color: i % 3 === 0 ? secondary : primary,
        twinkle: Math.random() * Math.PI * 2,
      });
    }

    // Add shimmering gold/emerald confetti ribbons for celebration vibration
    const confettiCount = intensity === 'party' ? 10 : 4;
    for (let j = 0; j < confettiCount; j++) {
      sparksRef.current.push({
        x: cx + (Math.random() - 0.5) * 28,
        y: cy + (Math.random() - 0.5) * 18,
        vx: (Math.random() - 0.5) * 2.4,
        vy: -0.8 - Math.random() * 1.4,
        life: 0,
        maxLife: 78 + Math.random() * 44,
        size: 3.5 + Math.random() * 2.5,
        color: j % 2 === 0 ? '#FBBF24' : '#00F5D4',
        twinkle: Math.random() * Math.PI * 2,
        isConfetti: true,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.24,
      });
    }
  };

  // Manual celebratory volley triggered by user button
  useEffect(() => {
    if (!active || burstTrigger <= 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;
    spawnBurst(rect.width, rect.height, rect.width * 0.22, rect.height * 0.26);
    spawnBurst(rect.width, rect.height, rect.width * 0.5, rect.height * 0.2);
    spawnBurst(rect.width, rect.height, rect.width * 0.78, rect.height * 0.28);
  }, [burstTrigger, active]);

  useEffect(() => {
    if (!active) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let frame = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    ro?.observe(canvas);
    window.addEventListener('resize', resize);

    // Kick off immediately with a welcoming celebration burst
    spawnBurst(width, height, width * 0.5, height * 0.22);
    if (intensity === 'party') {
      spawnBurst(width, height, width * 0.2, height * 0.3);
      spawnBurst(width, height, width * 0.8, height * 0.28);
    }

    const launchRocket = () => {
      const startX = width * (0.08 + Math.random() * 0.84);
      const color =
        CELEBRATION_PALETTE[Math.floor(Math.random() * CELEBRATION_PALETTE.length)];
      rocketsRef.current.push({
        x: startX,
        y: height + 4,
        vx: (Math.random() - 0.5) * 1.1,
        vy: -(5.2 + Math.random() * 2.8),
        targetY: height * (0.1 + Math.random() * 0.38),
        color,
        trail: [],
      });
    };

    const tick = () => {
      frame += 1;
      ctx.clearRect(0, 0, width, height);

      const rocketInterval = intensity === 'party' ? 58 : 115;
      if (frame % rocketInterval === 0 && rocketsRef.current.length < 4) {
        launchRocket();
      }
      if (intensity === 'party' && frame % 95 === 0) {
        // Extra center burst right between the dual spotlight videos
        spawnBurst(
          width,
          height,
          width * (0.42 + Math.random() * 0.16),
          height * (0.28 + Math.random() * 0.28),
        );
      }

      // Update & draw rockets
      for (let i = rocketsRef.current.length - 1; i >= 0; i--) {
        const r = rocketsRef.current[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 9) r.trail.shift();

        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.045;

        for (let t = 0; t < r.trail.length; t++) {
          const pt = r.trail[t];
          const alpha = (t / r.trail.length) * 0.65;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 1.5, 0, Math.PI * 2);
          ctx.fillStyle = r.color;
          ctx.globalAlpha = alpha;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.globalAlpha = 0.95;
        ctx.fill();

        if (r.y <= r.targetY || r.vy >= -0.6) {
          spawnBurst(width, height, r.x, r.y);
          rocketsRef.current.splice(i, 1);
        }
      }

      // Update & draw firework sparks + confetti
      for (let i = sparksRef.current.length - 1; i >= 0; i--) {
        const s = sparksRef.current[i];
        s.life += 1;
        if (s.life >= s.maxLife) {
          sparksRef.current.splice(i, 1);
          continue;
        }

        const progress = s.life / s.maxLife;
        const twinkleWave = 0.65 + 0.35 * Math.sin(s.twinkle + s.life * 0.45);
        const alpha = (1 - progress) * twinkleWave;

        if (s.isConfetti) {
          s.x += s.vx + Math.sin(s.life * 0.12 + s.twinkle) * 0.45;
          s.y += s.vy;
          s.vy += 0.055;
          s.vx *= 0.985;
          s.rot = (s.rot || 0) + (s.vrot || 0.1);

          ctx.save();
          ctx.translate(s.x, s.y);
          ctx.rotate(s.rot);
          ctx.globalAlpha = Math.max(0, alpha * 0.92);
          ctx.fillStyle = s.color;
          ctx.fillRect(-s.size * 0.6, -s.size * 0.25, s.size * 1.2, s.size * 0.5);
          ctx.restore();
        } else {
          s.x += s.vx;
          s.y += s.vy;
          s.vy += 0.052;
          s.vx *= 0.968;
          s.vy *= 0.968;

          const r = s.size * (1 - progress * 0.4);
          ctx.fillStyle = s.color;
          // Lightweight additive-style glow halo instead of expensive shadowBlur
          ctx.beginPath();
          ctx.arc(s.x, s.y, r * (intensity === 'party' ? 2.4 : 1.9), 0, Math.PI * 2);
          ctx.globalAlpha = Math.max(0, alpha * 0.24);
          ctx.fill();

          ctx.beginPath();
          ctx.arc(s.x, s.y, r, 0, Math.PI * 2);
          ctx.globalAlpha = Math.max(0, alpha);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(rafId);
      } else {
        rafId = requestAnimationFrame(tick);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', resize);
      ro?.disconnect();
      sparksRef.current = [];
      rocketsRef.current = [];
    };
  }, [active, intensity]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`.trim()}
    />
  );
}
