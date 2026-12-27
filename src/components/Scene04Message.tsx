import { motion } from 'framer-motion';

const STATEMENTS = [
  'ज़िंदगी अनगिनत ख़ूबसूरत पलों से मिलकर बनी होती है।',
  'कुछ दिन केवल इसलिए ख़ास बन जाते हैं, क्योंकि उनमें अच्छे लोग शामिल होते हैं।',
  'और आज का दिन इस बात की याद दिलाता है कि तुम हमेशा ख़ुशियों, शांति, सफलता और अनगिनत मुस्कुराहटों के हक़दार हो।',
];

export function Scene04Message() {
  return (
    <section
      id="scene-message"
      className="relative flex min-h-[85dvh] w-full flex-col items-center justify-center px-6 py-28 text-center"
      aria-labelledby="message-heading"
    >
      <div className="mx-auto max-w-3xl">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.85 }}
          className="text-xs font-medium tracking-[0.26em] text-[#e5c07b]/90 sm:text-sm"
        >
          एक शांत और प्यारा विचार
        </motion.p>

        <motion.h2
          id="message-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="mt-4 font-serif text-[clamp(2rem,5.8vw,3.4rem)] font-semibold leading-[1.22] text-[#f8f6f2]"
        >
          छोटा-सा सरप्राइज़, बड़ी-सी मुस्कान के साथ
        </motion.h2>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.85, delay: 0.2 }}
          className="mx-auto my-12 h-[1px] w-16 bg-gradient-to-r from-transparent via-[#e5c07b]/70 to-transparent"
          aria-hidden="true"
        />

        <div className="flex flex-col gap-10 sm:gap-12">
          {STATEMENTS.map((line, idx) => (
            <motion.p
              key={line}
              initial={{ opacity: 0, y: 28, filter: 'blur(6px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{
                duration: 0.95,
                delay: idx * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`font-serif leading-[1.58] ${
                idx === 2
                  ? 'text-[clamp(1.35rem,3.4vw,2rem)] font-medium text-[#f5e2ba]'
                  : 'text-[clamp(1.22rem,3vw,1.75rem)] font-normal text-[#e0dae9]'
              }`}
            >
              {line}
            </motion.p>
          ))}
        </div>
      </div>
    </section>
  );
}
