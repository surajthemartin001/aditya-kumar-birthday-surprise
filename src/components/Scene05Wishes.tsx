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
    label: 'शांति और ख़ुशियाँ',
    text: 'तुम्हारा जीवन हमेशा खुशियों, मन की शांति और ख़ूबसूरत पलों से भरा रहे।',
    icon: Sun,
  },
  {
    number: '02',
    label: 'नए अवसर',
    text: 'आने वाला हर नया अध्याय तुम्हारे लिए नए मौके, आत्मविश्वास और सफलता लेकर आए।',
    icon: Compass,
  },
  {
    number: '03',
    label: 'आगे बढ़ते रहो',
    text: 'यूँ ही कुछ नया सीखते रहो, आगे बढ़ते रहो और जीवन की अनगिनत अच्छी यादें बनाते रहो।',
    icon: Sparkles,
  },
  {
    number: '04',
    label: 'मुस्कुराहट के कारण',
    text: 'दुआ है कि यह पूरा साल तुम्हें दिल से मुस्कुराने के अनगिनत कारण दे।',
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
          <span className="font-serif text-lg tracking-[0.14em] text-[#e5c07b]/60">
            {wish.number}
          </span>
        </div>

        <div className="relative z-10 mt-10">
          <p className="text-xs font-semibold tracking-[0.12em] text-[#e5c07b]/85">
            {wish.label}
          </p>
          <p className="mt-3 font-serif text-[1.35rem] font-normal leading-[1.52] text-[#f8f6f2] sm:text-[1.48rem]">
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
            className="text-xs font-medium tracking-[0.26em] text-[#e5c07b]/90 sm:text-sm"
          >
            आने वाले साल के लिए
          </motion.p>
          <motion.h2
            id="wishes-heading"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.45 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="mt-4 font-serif text-[clamp(2rem,5.8vw,3.5rem)] font-semibold leading-[1.2] text-[#f8f6f2]"
          >
            आदित्य के लिए <span className="text-gold-shimmer">चार दिल से दुआएँ</span>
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
