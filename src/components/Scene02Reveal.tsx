import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export function Scene02Reveal() {
  const scrollToCelebration = () => {
    const el = document.getElementById('scene-celebration');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="scene-reveal"
      className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden px-6 py-24 text-center"
      aria-labelledby="reveal-heading"
    >
      {/* Dramatic overhead golden halo */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(229,192,123,0.16)_0%,rgba(91,56,168,0.14)_45%,transparent_72%)] blur-3xl sm:h-[760px] sm:w-[760px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center">
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 h-[1px] w-20 bg-gradient-to-r from-transparent via-[#e5c07b] to-transparent"
          aria-hidden="true"
        />

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="text-xs font-medium tracking-[0.38em] text-[#e5c07b] uppercase sm:text-sm"
        >
          Today Is All About You
        </motion.p>

        <h2
          id="reveal-heading"
          className="mt-8 flex flex-wrap items-center justify-center gap-x-[0.34em] gap-y-1 font-serif text-[clamp(2.65rem,11.5vw,7.4rem)] font-semibold leading-[1.02] tracking-[0.06em]"
          aria-label="Aditya Kumar"
        >
          {['ADITYA', 'KUMAR'].map((word, wordIdx) => (
            <span key={word} className="inline-flex whitespace-nowrap">
              {word.split('').map((char, charIdx) => {
                const index = wordIdx * 7 + charIdx;
                return (
                  <motion.span
                    key={`${word}-${char}-${charIdx}`}
                    initial={{ opacity: 0, y: 42, filter: 'blur(12px)' }}
                    whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{
                      delay: 0.35 + index * 0.055,
                      duration: 0.85,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="text-gold-shimmer inline-block"
                  >
                    {char}
                  </motion.span>
                );
              })}
            </span>
          ))}
        </h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ delay: 1.05, duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 max-w-xl font-serif text-[clamp(1.2rem,3vw,1.75rem)] font-normal italic leading-relaxed text-[#e6dfd2]"
        >
          Because some people deserve more than just an ordinary birthday wish.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="mt-16"
        >
          <button
            type="button"
            onClick={scrollToCelebration}
            aria-label="Scroll to birthday celebration"
            className="flex flex-col items-center gap-2 text-[11px] tracking-[0.26em] text-[#a79eb8] uppercase transition-colors hover:text-[#e5c07b]"
          >
            <span>Scroll to Celebrate</span>
            <motion.span
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown className="h-4 w-4 text-[#e5c07b]" />
            </motion.span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
