import { useEffect, useRef, useState } from 'react';

interface NewYearsFireworksProps {
  enabled: boolean;
}

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
  secondaryColor: string;
  trail: Array<{ x: number; y: number }>;
  pattern: 'chrysanthemum' | 'willow' | 'ring' | 'sparkle';
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  gravity: number;
  drag: number;
  twinkle: boolean;
  trail: Array<{ x: number; y: number }>;
}

interface ShockRing {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  color: string;
}

const PALETTES: Array<[string, string]> = [
  ['#FFD700', '#FFF4B8'], // Champagne Gold
  ['#00F5D4', '#7CFCEB'], // BezzlePulse Cyan
  ['#FF2E7E', '#FFB3D1'], // Neon Rose
  ['#F59E0B', '#FEF08A'], // Amber Spark
  ['#34D399', '#D1FAE5'], // Emerald Flash
  ['#A78BFA', '#FDE68A'], // Violet & Gold
  ['#FF5733', '#FFE066'], // Island Fire
];

const PATTERNS: Rocket['pattern'][] = [
  'chrysanthemum',
  'willow',
  'ring',
  'sparkle',
];

const MAX_PARTICLES = 520;

export function NewYearsFireworks({ enabled }: NewYearsFireworksProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [showBanner, setShowBanner] = useState(true);

  // Brief celebratory "Happy New Year 2027" toast ribbon that fades out gently
  useEffect(() => {
    if (!enabled) {
      setShowBanner(false);
      return;
    }
    setShowBanner(true);
    const hideTimer = window.setTimeout(() => setShowBanner(false), 6500);
    return () => window.clearTimeout(hideTimer);
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const rockets: Rocket[] = [];
    const particles: Particle[] = [];
    const rings: ShockRing[] = [];

    const spawnExplosion = (
      x: number,
      y: number,
      primary: string,
      secondary: string,
      pattern: Rocket['pattern'],
    ) => {
      // Soft expanding shockwave halo
      rings.push({
        x,
        y,
        radius: 6,
        maxRadius: pattern === 'ring' ? 92 : 68,
        alpha: 0.72,
        color: primary,
      });

      const available = MAX_PARTICLES - particles.length;
      if (available <= 12) return;

      const desiredCount =
        pattern === 'willow'
          ? 52
          : pattern === 'ring'
            ? 56
            : pattern === 'sparkle'
              ? 46
              : 60;
      const count = Math.min(desiredCount, available);

      if (pattern === 'ring') {
        const outerCount = Math.floor(count * 0.65);
        for (let i = 0; i < outerCount; i++) {
          const angle = (Math.PI * 2 * i) / outerCount;
          const speed = 3.6 + Math.random() * 0.6;
          particles.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 0,
            maxLife: 62 + Math.random() * 20,
            size: 2.8 + Math.random() * 1.4,
            color: i % 2 === 0 ? primary : secondary,
            gravity: 0.045,
            drag: 0.968,
            twinkle: true,
            trail: [],
          });
        }
        const innerCount = count - outerCount;
        for (let i = 0; i < innerCount; i++) {
          const angle = (Math.PI * 2 * i) / Math.max(1, innerCount);
          const speed = 1.9 + Math.random() * 0.4;
          particles.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 0,
            maxLife: 50 + Math.random() * 16,
            size: 2.4,
            color: '#FFFFFF',
            gravity: 0.04,
            drag: 0.97,
            twinkle: true,
            trail: [],
          });
        }
        return;
      }

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.16;
        const baseSpeed =
          pattern === 'willow'
            ? 1.8 + Math.random() * 3.1
            : pattern === 'sparkle'
              ? 1.4 + Math.random() * 4.2
              : 2.1 + Math.random() * 3.6;

        particles.push({
          x,
          y,
          vx: Math.cos(angle) * baseSpeed,
          vy: Math.sin(angle) * baseSpeed,
          life: 0,
          maxLife:
            pattern === 'willow'
              ? 88 + Math.random() * 28
              : 58 + Math.random() * 28,
          size:
            pattern === 'willow'
              ? 2.2 + Math.random() * 1.3
              : 2.4 + Math.random() * 1.9,
          color: i % 3 === 0 ? secondary : primary,
          gravity: pattern === 'willow' ? 0.085 : 0.052,
          drag: pattern === 'willow' ? 0.96 : 0.966,
          twinkle: pattern === 'sparkle' || i % 2 === 0,
          trail: [],
        });
      }
    };

    const launchRocket = (customX?: number, customTargetY?: number) => {
      if (rockets.length >= 6) return;
      const [primary, secondary] =
        PALETTES[Math.floor(Math.random() * PALETTES.length)];
      const pattern = PATTERNS[Math.floor(Math.random() * PATTERNS.length)];
      const startX =
        typeof customX === 'number'
          ? customX
          : width * (0.08 + Math.random() * 0.84);
      const targetY =
        typeof customTargetY === 'number'
          ? customTargetY
          : height * (0.1 + Math.random() * 0.48);

      const drift = (Math.random() - 0.5) * 1.6;
      const speedY = -(7.6 + Math.random() * 3.2);

      rockets.push({
        x: startX,
        y: height + 12,
        vx: drift,
        vy: speedY,
        targetY,
        color: primary,
        secondaryColor: secondary,
        trail: [],
        pattern,
      });
    };

    // Grand opening New Year's volley across left, center, and right of the page
    const volleyPositions = [0.16, 0.38, 0.62, 0.84];
    const volleyTimers: number[] = volleyPositions.map((pos, idx) =>
      window.setTimeout(() => {
        const [primary, secondary] = PALETTES[idx % PALETTES.length];
        spawnExplosion(
          width * pos,
          height * (0.18 + (idx % 2) * 0.14),
          primary,
          secondary,
          PATTERNS[idx % PATTERNS.length],
        );
      }, idx * 240),
    );

    // Extra celebratory volley if not reduced-motion
    let nextLaunchTimer = window.setTimeout(
      function tickLaunch() {
        launchRocket();
        if (!prefersReduced && Math.random() > 0.45) {
          window.setTimeout(() => launchRocket(), 220 + Math.random() * 260);
        }
        const delay = prefersReduced
          ? 2400 + Math.random() * 1400
          : 900 + Math.random() * 850;
        nextLaunchTimer = window.setTimeout(tickLaunch, delay);
      },
      950,
    );

    // Tap/click anywhere to burst a bonus firework without blocking UI clicks
    const handlePointerDown = (e: PointerEvent) => {
      const [primary, secondary] =
        PALETTES[Math.floor(Math.random() * PALETTES.length)];
      const pattern = PATTERNS[Math.floor(Math.random() * PATTERNS.length)];
      spawnExplosion(e.clientX, e.clientY, primary, secondary, pattern);
    };
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });

    let rafId = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Update & draw rockets
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 9) r.trail.shift();

        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.045;

        // Draw rocket tail
        for (let t = 0; t < r.trail.length; t++) {
          const pt = r.trail[t];
          const progress = (t + 1) / r.trail.length;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 1.4 + progress * 1.8, 0, Math.PI * 2);
          ctx.fillStyle = r.color;
          ctx.globalAlpha = progress * 0.72;
          ctx.fill();
        }

        // Rocket head with crisp glow
        ctx.globalAlpha = 1;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();

        if (r.y <= r.targetY || r.vy >= -0.8) {
          spawnExplosion(r.x, r.y, r.color, r.secondaryColor, r.pattern);
          rockets.splice(i, 1);
        }
      }

      // Update & draw expanding shockwave rings
      for (let i = rings.length - 1; i >= 0; i--) {
        const ring = rings[i];
        ring.radius += (ring.maxRadius - ring.radius) * 0.14;
        ring.alpha *= 0.91;

        ctx.beginPath();
        ctx.arc(ring.x, ring.y, ring.radius, 0, Math.PI * 2);
        ctx.strokeStyle = ring.color;
        ctx.lineWidth = 2.2;
        ctx.globalAlpha = Math.max(0, ring.alpha);
        ctx.stroke();

        if (ring.alpha < 0.03) rings.splice(i, 1);
      }

      // Update & draw explosion sparks
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.trail.push({ x: p.x, y: p.y });
        if (p.trail.length > 6) p.trail.shift();

        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.life += 1;

        const lifeRatio = 1 - p.life / p.maxLife;
        if (lifeRatio <= 0) {
          particles.splice(i, 1);
          continue;
        }

        const flicker = p.twinkle ? 0.6 + Math.random() * 0.45 : 1;
        const alpha = Math.max(0, Math.min(1, lifeRatio * flicker));

        // Spark tail for crisp visibility over both dark & light sections
        if (p.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(p.trail[0].x, p.trail[0].y);
          for (let t = 1; t < p.trail.length; t++) {
            ctx.lineTo(p.trail[t].x, p.trail[t].y);
          }
          ctx.strokeStyle = p.color;
          ctx.lineWidth = Math.max(1.2, p.size * 0.78);
          ctx.lineCap = 'round';
          ctx.globalAlpha = alpha * 0.55;
          ctx.stroke();
        }

        // Subtle dark halo behind spark so gold/cyan pops even on bright cards
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size + 1.1, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0,0,0,0.22)';
        ctx.globalAlpha = alpha * 0.42;
        ctx.fill();

        // Bright core spark
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (0.55 + lifeRatio * 0.6), 0, Math.PI * 2);
        ctx.fillStyle = lifeRatio > 0.72 ? '#FFFFFF' : p.color;
        ctx.globalAlpha = alpha;
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(nextLaunchTimer);
      volleyTimers.forEach((t) => window.clearTimeout(t));
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointerdown', handlePointerDown);
      ctx.clearRect(0, 0, width, height);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="fixed inset-0 w-screen h-screen pointer-events-none z-[45]"
      />
      {showBanner && (
        <div
          aria-live="polite"
          className="fixed top-[72px] left-1/2 -translate-x-1/2 z-[46] pointer-events-none px-4 py-1.5 rounded-full bg-gradient-to-r from-[#071A18]/92 via-[#1A1200]/92 to-[#071A18]/92 border border-amber-300/70 shadow-[0_0_28px_rgba(255,215,0,0.45)] flex items-center gap-2 whitespace-nowrap animate-pulse"
        >
          <span className="text-sm">🎆</span>
          <span className="text-xs sm:text-sm font-black tracking-wide bg-gradient-to-r from-amber-200 via-yellow-300 to-cyan-300 bg-clip-text text-transparent">
            Happy New Year 2027 · BezzlePulse
          </span>
          <span className="text-sm">🥂</span>
        </div>
      )}
    </>
  );
}
