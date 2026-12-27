import { motion, useScroll, useSpring } from 'framer-motion';

const CHAPTERS = [
  { id: 'scene-reveal', label: 'विशेष शुरुआत' },
  { id: 'scene-celebration', label: 'जन्मदिन का केक' },
  { id: 'scene-gifts', label: '10 अनमोल गिफ्ट्स' },
  { id: 'scene-message', label: 'एक प्यारा संदेश' },
  { id: 'scene-wishes', label: 'शुभकामनाएँ' },
  { id: 'scene-grand', label: 'महा-जश्न' },
  { id: 'scene-letter', label: 'सूरज का पत्र' },
];

export function ProgressRail() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[#7c5cff] via-[#e5c07b] to-[#fff0c9]"
        aria-hidden="true"
      />

      <nav
        aria-label="जन्मदिन कहानी के अध्याय"
        className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3.5 lg:flex"
      >
        {CHAPTERS.map((chapter) => (
          <button
            key={chapter.id}
            type="button"
            onClick={() => jumpTo(chapter.id)}
            aria-label={`${chapter.label} पर जाएँ`}
            className="group flex items-center justify-end gap-3 focus-visible:outline-none"
          >
            <span className="pointer-events-none translate-x-2 rounded-full bg-[#090b1a]/88 px-3 py-1 text-[11px] font-medium text-[#e5c07b] opacity-0 backdrop-blur-md transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100">
              {chapter.label}
            </span>
            <span className="h-2 w-2 rounded-full border border-[#e5c07b]/45 bg-[#e5c07b]/15 transition-all duration-200 group-hover:scale-125 group-hover:border-[#e5c07b] group-hover:bg-[#e5c07b]" />
          </button>
        ))}
      </nav>
    </>
  );
}
