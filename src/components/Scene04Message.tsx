import { motion } from 'framer-motion';

const STATEMENTS = [
  'Life is made of countless moments.',
  'Some days become special because of the people in them.',
  'And today is a reminder that you deserve happiness, success, and countless beautiful moments ahead.',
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
          className="text-[11px] font-medium tracking-[0.34em] text-[#e5c07b]/85 uppercase sm:text-xs"
        >
          A Quiet Thought
        </motion.p>

        <motion.h2
          id="message-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="mt-4 font-serif text-[clamp(2.1rem,6vw,3.6rem)] font-medium leading-[1.15] text-[#f8f6f2]"
        >
          A Small Surprise, With A Big Smile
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
              className={`font-serif leading-[1.4] ${
                idx === 2
                  ? 'text-[clamp(1.4rem,3.6vw,2.15rem)] font-normal italic text-[#f5e2ba]'
                  : 'text-[clamp(1.3rem,3.2vw,1.9rem)] font-normal text-[#ded9e8]'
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
