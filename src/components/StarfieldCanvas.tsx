import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  alpha: number;
  phase: number;
  speed: number;
  color: string;
}

const STAR_COLORS = ['#f8f6f2', '#f5e2ba', '#e5c07b', '#c9b8f8', '#dbeafe'];

interface StarfieldCanvasProps {
  boosted?: boolean;
}

export function StarfieldCanvas({ boosted = false }: StarfieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const boostRef = useRef(boosted);

  useEffect(() => {
    boostRef.current = boosted;
  }, [boosted]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let rafId = 0;
    let w = 0;
    let h = 0;
    let stars: Star[] = [];

    const init = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(96, Math.max(40, Math.floor((w * h) / 14500)));
      stars = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.65 + 0.35,
        vy: -(Math.random() * 0.14 + 0.03),
        vx: (Math.random() - 0.5) * 0.06,
        alpha: Math.random() * 0.58 + 0.18,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.015 + 0.006,
        color: STAR_COLORS[i % STAR_COLORS.length],
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const speedMult = boostRef.current ? 4.2 : 1;

      for (const s of stars) {
        if (!reducedMotion) {
          s.x += s.vx * speedMult;
          s.y += s.vy * speedMult;
          s.phase += s.speed;

          if (s.y < -6) {
            s.y = h + 6;
            s.x = Math.random() * w;
          }
          if (s.x < -6) s.x = w + 6;
          if (s.x > w + 6) s.x = -6;
        }

        const twinkle = Math.max(0.08, Math.min(0.95, s.alpha + Math.sin(s.phase) * 0.22));

        ctx.globalAlpha = twinkle;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();

        if (s.r > 1.3) {
          ctx.globalAlpha = twinkle * 0.16;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r * 3.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    init();
    draw();
    window.addEventListener('resize', init);
    return () => {
      window.removeEventListener('resize', init);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
      aria-hidden="true"
    />
  );
}
