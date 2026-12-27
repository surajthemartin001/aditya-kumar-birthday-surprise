import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { musicEngine } from '../utils/musicEngine';
import { FireworksCanvas } from './FireworksCanvas';
import { LuxuryBalloons } from './LuxuryBalloons';

export function Scene06GrandSurprise() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef, { amount: 0.35 });
  const [saluteKey, setSaluteKey] = useState(0);

  const launchSalute = () => {
    setSaluteKey((k) => k + 1);
    musicEngine.playCelebrationChime();
  };

  return (
    <section
      id="scene-grand"
      ref={sectionRef}
      className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden px-6 py-28 text-center"
      aria-labelledby="grand-heading"
    >
      {/* Dynamic stage spotlight */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_50%_at_50%_50%,rgba(124,92,255,0.22),rgba(229,192,123,0.08)_42%,transparent_75%)]"
        aria-hidden="true"
      />

      <LuxuryBalloons compact />
      <FireworksCanvas active={inView} saluteKey={saluteKey} />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.85 }}
          className="text-[11px] font-medium tracking-[0.36em] text-[#e5c07b] uppercase sm:text-xs"
        >
          Celebrate Every Moment
        </motion.p>

        <motion.h2
          id="grand-heading"
          initial={{ opacity: 0, scale: 0.9, y: 24 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.05, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="text-gold-shimmer mt-6 font-serif text-[clamp(3rem,10.5vw,7rem)] font-semibold leading-[0.98] tracking-[0.03em] drop-shadow-[0_0_45px_rgba(229,192,123,0.34)]"
        >
          HAPPY BIRTHDAY
          <br />
          ADITYA!
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="mt-8 max-w-xl text-[15px] font-light leading-relaxed text-[#dfd9e8] sm:text-lg"
        >
          Here&apos;s to bright horizons, proud milestones, genuine smiles, and a
          remarkable year ahead — 27 December.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.85, delay: 0.55 }}
          className="mt-12"
        >
          <button
            id="launch-fireworks-btn"
            type="button"
            onClick={launchSalute}
            className="luxury-glass inline-flex min-h-[48px] items-center gap-2.5 rounded-full px-7 py-3 text-xs font-medium tracking-[0.2em] text-[#f5e2ba] uppercase transition-all duration-300 hover:scale-[1.04] hover:border-[#e5c07b]/60 hover:shadow-[0_0_32px_rgba(229,192,123,0.32)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e5c07b] active:scale-[0.97]"
          >
            <Sparkles className="h-4 w-4 text-[#e5c07b]" />
            <span>Launch Fireworks Salute</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
