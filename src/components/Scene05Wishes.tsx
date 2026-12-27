import { useState, type MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { Compass, Heart, Sparkles, Sun } from 'lucide-react';

interface WishItem {
  number: string;
  label: string;
  text: string;
  icon: typeof Sun;
}

const WISHES: WishItem[] = [
  {
    number: '01',
    label: 'Peace & Joy',
    text: 'May your life always be filled with happiness, peace, and beautiful moments.',
    icon: Sun,
  },
  {
    number: '02',
    label: 'New Chapters',
    text: 'May every new chapter bring you opportunities, confidence, and success.',
    icon: Compass,
  },
  {
    number: '03',
    label: 'Keep Growing',
    text: 'Keep exploring, keep growing, and keep making unforgettable memories.',
    icon: Sparkles,
  },
  {
    number: '04',
    label: 'Bright Days',
    text: 'May this year bring you countless reasons to smile.',
    icon: Heart,
  },
];

function TiltWishCard({ wish, index }: { wish: WishItem; index: number }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const Icon = wish.icon;

  const handleMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 10,
      ry: (px - 0.5) * 10,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const reset = () => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });

  return (
    <motion.div
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: 0.85,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ perspective: 900 }}
      className="h-full"
    >
      <article
        onMouseMove={handleMove}
        onMouseLeave={reset}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition:
            tilt.rx === 0 && tilt.ry === 0
              ? 'transform 0.5s cubic-bezier(0.22,1,0.36,1)'
              : 'transform 0.12s ease-out',
        }}
        className="luxury-glass group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-7 text-left sm:p-8"
      >
        {/* Pointer-tracked subtle champagne sheen */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(circle 220px at ${tilt.gx}% ${tilt.gy}%, rgba(229,192,123,0.16), transparent 72%)`,
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 flex items-center justify-between">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#e5c07b]/25 bg-[#e5c07b]/[0.08] text-[#e5c07b] transition-transform duration-300 group-hover:scale-105 group-hover:border-[#e5c07b]/55">
            <Icon className="h-5 w-5" strokeWidth={1.6} />
          </div>
          <span className="font-serif text-lg tracking-[0.14em] text-[#e5c07b]/55">
            {wish.number}
          </span>
        </div>

        <div className="relative z-10 mt-10">
          <p className="text-[10px] font-semibold tracking-[0.28em] text-[#e5c07b]/80 uppercase">
            {wish.label}
          </p>
          <p className="mt-3 font-serif text-[1.45rem] font-normal leading-[1.35] text-[#f8f6f2] sm:text-[1.6rem]">
            {wish.text}
          </p>
        </div>
      </article>
    </motion.div>
  );
}

export function Scene05Wishes() {
  return (
    <section
      id="scene-wishes"
      className="relative flex min-h-dvh w-full flex-col items-center justify-center px-5 py-24 sm:px-8"
      aria-labelledby="wishes-heading"
    >
      <div className="mx-auto w-full max-w-5xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.45 }}
            transition={{ duration: 0.8 }}
            className="text-[11px] font-medium tracking-[0.34em] text-[#e5c07b]/85 uppercase sm:text-xs"
          >
            For The Year Ahead
          </motion.p>
          <motion.h2
            id="wishes-heading"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.45 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="mt-4 font-serif text-[clamp(2.2rem,6vw,3.8rem)] font-medium leading-[1.1] text-[#f8f6f2]"
          >
            Four Wishes For <span className="text-gold-shimmer">Aditya</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
          {WISHES.map((wish, idx) => (
            <TiltWishCard key={wish.number} wish={wish} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
