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
            className="text-xs font-medium tracking-[0.26em] text-[#e5c07b]/90 sm:text-sm"
          >
            दिल की एक बात
          </motion.p>
          <motion.h2
            id="letter-heading"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="mt-4 font-serif text-[clamp(2rem,5.8vw,3.4rem)] font-semibold leading-[1.2] text-[#f8f6f2]"
          >
            और आख़िर में एक ख़ास बात<span className="text-[#e5c07b]">...</span>
          </motion.h2>
        </div>

        <motion.article
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="letter-surface relative rounded-[28px] p-7 sm:p-12"
        >
          <div
            className="pointer-events-none absolute inset-3 rounded-[20px] border border-[#e5c07b]/15 sm:inset-4"
            aria-hidden="true"
          />

          <div className="relative z-10 mb-8 flex items-center justify-between border-b border-[#e5c07b]/18 pb-6">
            <span className="text-xs font-medium tracking-[0.18em] text-[#d4cab8]">
              27 दिसंबर
            </span>
            <div
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#e5c07b]/45 bg-[radial-gradient(circle_at_35%_30%,#3d2470,#180e31)] font-serif text-xl font-bold text-[#f5e2ba] shadow-[0_6px_22px_rgba(0,0,0,0.65)]"
              aria-hidden="true"
            >
              सू
            </div>
          </div>

          <div className="relative z-10 space-y-5 font-serif text-[1.16rem] leading-[1.82] text-[#f0ebe2] sm:text-[1.28rem]">
            <p className="text-[#f5e2ba]">प्रिय आदित्य कुमार,</p>

            <p>तुम्हें जन्मदिन की ढेर सारी हार्दिक शुभकामनाएँ!</p>

            <p>
              ईश्वर से दुआ है कि तुम्हारा आने वाला हर दिन खुशियों, अच्छी सेहत,
              मन की शांति, आत्मविश्वास, सफलता और अविस्मरणीय पलों से भरा रहे।
            </p>

            <p>
              तुम्हें जीवन में हमेशा मुस्कुराने के नए कारण, आगे बढ़ने के नए अवसर
              और सँजोकर रखने लायक़ ख़ूबसूरत यादें मिलती रहें।
            </p>

            <p>
              तुम जैसे हो वैसे ही बने रहो, हर कदम आगे बढ़ते रहो और अपनी ज़िंदगी
              के हर साल को और भी सार्थक व ख़ुशहाल बनाओ।
            </p>

            <p>अपना यह ख़ास दिन दिल खोलकर एंजॉय करो!</p>

            <div className="pt-4">
              <p className="text-[1.08rem] text-[#cfc5b3]">
                ढेर सारी शुभकामनाओं सहित,
              </p>

              <div className="mt-2 inline-block">
                <motion.p
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 1.05, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="font-script text-[2.3rem] font-bold leading-snug text-[#f5e2ba] sm:text-[2.75rem]"
                >
                  सूरज कुमार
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

        <footer className="mt-14 flex flex-col items-center gap-5 text-center">
          <p className="text-xs font-medium tracking-[0.16em] text-[#e5c07b]/90 sm:text-sm">
            हार्दिक शुभकामनाओं सहित निर्मित — सूरज कुमार
          </p>

          <button
            id="replay-experience-btn"
            type="button"
            onClick={onReplay}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2 text-xs font-medium text-[#d8d2e2] transition hover:border-[#e5c07b]/45 hover:text-[#f5e2ba] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e5c07b]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>यह अनुभव फिर से देखें</span>
          </button>
        </footer>
      </div>
    </section>
  );
}
