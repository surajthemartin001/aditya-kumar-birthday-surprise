import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';

interface Scene07LetterProps {
  onReplay: () => void;
}

export function Scene07Letter({ onReplay }: Scene07LetterProps) {
  return (
    <section
      id="scene-letter"
      className="relative flex min-h-dvh w-full flex-col items-center justify-center px-5 py-24 sm:px-8"
      aria-labelledby="letter-heading"
    >
      <div className="mx-auto w-full max-w-2xl">
        <div className="mb-10 text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8 }}
            className="text-[11px] font-medium tracking-[0.34em] text-[#e5c07b]/85 uppercase sm:text-xs"
          >
            A Personal Note
          </motion.p>
          <motion.h2
            id="letter-heading"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="mt-4 font-serif text-[clamp(2.2rem,6vw,3.6rem)] font-medium leading-[1.1] text-[#f8f6f2]"
          >
            One Last Thing<span className="text-[#e5c07b]">...</span>
          </motion.h2>
        </div>

        {/* Tactile Luxury Letter Card */}
        <motion.article
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="letter-surface relative rounded-[28px] p-7 sm:p-12"
        >
          {/* Delicate inner gold frame */}
          <div
            className="pointer-events-none absolute inset-3 rounded-[20px] border border-[#e5c07b]/15 sm:inset-4"
            aria-hidden="true"
          />

          {/* Minimalist Wax-Seal Monogram Crest */}
          <div className="relative z-10 mb-8 flex items-center justify-between border-b border-[#e5c07b]/18 pb-6">
            <span className="text-[11px] font-medium tracking-[0.26em] text-[#c7beab] uppercase">
              27 December
            </span>
            <div
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#e5c07b]/45 bg-[radial-gradient(circle_at_35%_30%,#3d2470,#180e31)] font-serif text-xl font-semibold text-[#f5e2ba] shadow-[0_6px_22px_rgba(0,0,0,0.65)]"
              aria-hidden="true"
            >
              S
            </div>
          </div>

          {/* Exact Personal Message */}
          <div className="relative z-10 space-y-5 font-serif text-[1.22rem] leading-[1.68] text-[#efeae0] sm:text-[1.38rem]">
            <p className="text-[#f5e2ba]">Dear Aditya Kumar,</p>

            <p>Wishing you a very Happy Birthday!</p>

            <p>
              May your journey ahead be filled with happiness, good health,
              confidence, success, and unforgettable experiences.
            </p>

            <p>
              May you always find new reasons to smile, new opportunities to
              grow, and beautiful moments to remember.
            </p>

            <p>
              Keep being yourself, keep moving forward, and make every year of
              your life more meaningful.
            </p>

            <p>Enjoy your special day!</p>

            <div className="pt-4">
              <p className="text-[1.1rem] italic text-[#c7beab]">
                With best wishes,
              </p>

              {/* Animated Handwritten Signature */}
              <div className="mt-2 inline-block">
                <motion.p
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 1.05, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="font-script text-[2.65rem] leading-none text-[#f5e2ba] sm:text-[3.1rem]"
                >
                  Suraj Kumar
                </motion.p>

                <svg
                  viewBox="0 0 220 18"
                  className="mt-1 h-4 w-[180px] sm:w-[215px]"
                  fill="none"
                  aria-hidden="true"
                >
                  <motion.path
                    d="M4 11 C55 2, 130 16, 214 6"
                    stroke="#e5c07b"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 0.85 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 1.25, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  />
                </svg>
              </div>
            </div>
          </div>
        </motion.article>

        {/* Quiet Dignified Footer */}
        <footer className="mt-14 flex flex-col items-center gap-5 text-center">
          <p className="text-xs font-medium tracking-[0.26em] text-[#e5c07b]/85 uppercase">
            Made With Best Wishes — Suraj Kumar
          </p>

          <button
            id="replay-experience-btn"
            type="button"
            onClick={onReplay}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2 text-[11px] font-medium tracking-[0.18em] text-[#cfc9dc] uppercase transition hover:border-[#e5c07b]/45 hover:text-[#f5e2ba] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e5c07b]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Replay Experience</span>
          </button>
        </footer>
      </div>
    </section>
  );
}
