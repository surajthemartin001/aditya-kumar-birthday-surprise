import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

interface Scene01IntroProps {
  onDiscover: () => void;
}

export function Scene01Intro({ onDiscover }: Scene01IntroProps) {
  return (
    <motion.section
      key="scene-intro"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.04,
        filter: 'blur(10px)',
        transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
      }}
      className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden px-6 py-20 text-center"
      aria-label="रहस्यमयी जन्मदिन शुरुआत"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(124,92,255,0.22)_0%,rgba(229,192,123,0.06)_42%,transparent_72%)] blur-3xl sm:h-[680px] sm:w-[680px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 flex h-14 w-14 items-center justify-center rounded-full border border-[#e5c07b]/30 bg-[#e5c07b]/[0.05] shadow-[0_0_40px_rgba(229,192,123,0.18)]"
        >
          <Sparkles className="h-5 w-5 text-[#e5c07b]" strokeWidth={1.5} />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mb-5 text-xs font-medium tracking-[0.28em] text-[#e5c07b]/90 sm:text-sm"
        >
          27 दिसंबर
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-[clamp(2.2rem,6.8vw,4.15rem)] font-semibold leading-[1.22] text-[#f8f6f2]"
        >
          कुछ बेहद ख़ास तुम्हारा इंतज़ार कर रहा है
          <span className="text-[#e5c07b]">...</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 max-w-lg text-base font-light leading-relaxed text-[#d4cee0] sm:text-lg"
        >
          हे आदित्य, यह छोटा-सा सरप्राइज़ और 10 अनमोल गिफ्ट्स सिर्फ़ तुम्हारे लिए हैं।
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.25, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12"
        >
          <button
            id="discover-surprise-btn"
            type="button"
            onClick={onDiscover}
            className="group relative inline-flex min-h-[54px] items-center gap-3 overflow-hidden rounded-full border border-[#e5c07b]/55 bg-gradient-to-r from-[#221445]/90 via-[#15122c]/95 to-[#221445]/90 px-8 py-3.5 text-sm font-medium text-[#fff6df] shadow-[0_12px_40px_-10px_rgba(229,192,123,0.45)] transition-all duration-300 hover:scale-[1.03] hover:border-[#f5e2ba] hover:shadow-[0_18px_48px_-8px_rgba(229,192,123,0.62)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e5c07b] active:scale-[0.98]"
          >
            <span
              className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#f5e2ba]/20 to-transparent transition-transform duration-700 group-hover:translate-x-full"
              aria-hidden="true"
            />
            <span className="relative z-10">अपना सरप्राइज़ खोलें</span>
            <ArrowRight
              className="relative z-10 h-4 w-4 text-[#e5c07b] transition-transform duration-300 group-hover:translate-x-1"
              strokeWidth={1.8}
            />
          </button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.7, duration: 1 }}
          className="mt-8 text-xs text-[#9b95b0]"
        >
          सूरज कुमार की ओर से एक ख़ास डिजिटल उपहार
        </motion.p>
      </div>
    </motion.section>
  );
}
