import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  rotation: number;
  vr: number;
  shape: 'ribbon' | 'circle' | 'star';
}

const PALETTE = ['#f5e2ba', '#e5c07b', '#fff6dd', '#b69cff', '#ffffff', '#d4a351'];

interface ConfettiBurstProps {
  triggerKey: number;
}

export function ConfettiBurst({ triggerKey }: ConfettiBurstProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (triggerKey <= 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (reducedMotion) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const originX = w / 2;
    const originY = h * 0.42;

    const particles: Particle[] = Array.from({ length: 85 }, (_, i) => {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.9;
      const speed = 4.2 + Math.random() * 8.2;
      return {
        x: originX + (Math.random() - 0.5) * 60,
        y: originY + (Math.random() - 0.5) * 20,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.5,
        size: 4 + Math.random() * 5.5,
        color: PALETTE[i % PALETTE.length],
        alpha: 1,
        rotation: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.22,
        shape: i % 5 === 0 ? 'star' : i % 2 === 0 ? 'ribbon' : 'circle',
      };
    });

    let rafId = 0;

    const render = () => {
      ctx.clearRect(0, 0, w, h);
      let alive = 0;

      for (const p of particles) {
        if (p.alpha <= 0.02) continue;
        alive++;
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.985;
        p.vy += 0.19; // graceful gravity
        p.rotation += p.vr;
        p.alpha -= 0.0082;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;

        if (p.shape === 'ribbon') {
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size * 1.25, p.size * 0.45);
        } else if (p.shape === 'star') {
          ctx.beginPath();
          for (let j = 0; j < 8; j++) {
            const rad = j % 2 === 0 ? p.size * 0.85 : p.size * 0.36;
            const a = (Math.PI / 4) * j;
            if (j === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
            else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
          }
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.38, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (alive > 0) {
        rafId = window.requestAnimationFrame(render);
      } else {
        ctx.clearRect(0, 0, w, h);
      }
    };

    render();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [triggerKey]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-30 h-full w-full"
      aria-hidden="true"
    />
  );
}
