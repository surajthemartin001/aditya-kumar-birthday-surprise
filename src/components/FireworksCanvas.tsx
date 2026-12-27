import { useEffect, useRef } from 'react';

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  color: string;
  size: number;
}

interface Shell {
  x: number;
  y: number;
  targetY: number;
  vy: number;
  color: string;
}

const FIREWORK_COLORS = [
  '#f5e2ba',
  '#e5c07b',
  '#fff7e0',
  '#c4b5fd',
  '#a78bfa',
  '#e2e8f0',
];

interface FireworksCanvasProps {
  active: boolean;
  saluteKey: number;
}

export function FireworksCanvas({ active, saluteKey }: FireworksCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sparksRef = useRef<Spark[]>([]);
  const shellsRef = useRef<Shell[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (reducedMotion) return;

    let w = 0;
    let h = 0;
    let rafId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth || window.innerWidth;
      h = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const launchShell = (customX?: number) => {
      const x = customX ?? w * (0.14 + Math.random() * 0.72);
      shellsRef.current.push({
        x,
        y: h + 10,
        targetY: h * (0.16 + Math.random() * 0.3),
        vy: -(7.2 + Math.random() * 2.8),
        color: FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)],
      });
    };

    const explode = (x: number, y: number, color: string) => {
      const count = 46;
      const secondary =
        FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
        const speed = 1.6 + Math.random() * 3.8;
        sparksRef.current.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.011 + Math.random() * 0.008,
          color: i % 3 === 0 ? secondary : color,
          size: 1.4 + Math.random() * 1.9,
        });
      }
    };

    resize();

    // Launch an initial tasteful trio when visible or when salute triggered
    if (active || saluteKey > 0) {
      launchShell(w * 0.28);
      window.setTimeout(() => launchShell(w * 0.72), 340);
      window.setTimeout(() => launchShell(w * 0.5), 680);
    }

    const interval = active
      ? window.setInterval(() => {
          if (shellsRef.current.length < 3) {
            launchShell();
          }
        }, 1650)
      : undefined;

    const loop = () => {
      ctx.clearRect(0, 0, w, h);

      // Update rising shells
      shellsRef.current = shellsRef.current.filter((shell) => {
        shell.y += shell.vy;
        shell.vy *= 0.985;

        ctx.beginPath();
        ctx.arc(shell.x, shell.y, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = shell.color;
        ctx.globalAlpha = 0.9;
        ctx.fill();

        // Soft glowing trail
        const grad = ctx.createLinearGradient(shell.x, shell.y, shell.x, shell.y + 28);
        grad.addColorStop(0, shell.color);
        grad.addColorStop(1, 'transparent');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(shell.x, shell.y);
        ctx.lineTo(shell.x, shell.y + 28);
        ctx.stroke();

        if (shell.y <= shell.targetY || shell.vy > -1.2) {
          explode(shell.x, shell.y, shell.color);
          return false;
        }
        return true;
      });

      // Update exploding sparks
      sparksRef.current = sparksRef.current.filter((spark) => {
        spark.x += spark.vx;
        spark.y += spark.vy;
        spark.vx *= 0.97;
        spark.vy = spark.vy * 0.97 + 0.045;
        spark.alpha -= spark.decay;

        if (spark.alpha <= 0.02) return false;

        ctx.globalAlpha = spark.alpha;
        ctx.fillStyle = spark.color;
        ctx.beginPath();
        ctx.arc(spark.x, spark.y, spark.size, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = spark.alpha * 0.22;
        ctx.beginPath();
        ctx.arc(spark.x, spark.y, spark.size * 2.8, 0, Math.PI * 2);
        ctx.fill();
        return true;
      });

      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(loop);
    };

    loop();
    window.addEventListener('resize', resize);

    return () => {
      window.removeEventListener('resize', resize);
      if (interval) window.clearInterval(interval);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [active, saluteKey]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
      aria-hidden="true"
    />
  );
}
