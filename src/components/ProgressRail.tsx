import { motion, useScroll, useSpring } from 'framer-motion';

const CHAPTERS = [
  { id: 'scene-reveal', label: 'The Reveal' },
  { id: 'scene-celebration', label: 'Celebration' },
  { id: 'scene-message', label: 'A Note' },
  { id: 'scene-wishes', label: 'Wishes' },
  { id: 'scene-grand', label: 'Grand Finale' },
  { id: 'scene-letter', label: 'From Suraj' },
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
      {/* Subtle champagne hairline scroll progress */}
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[#7c5cff] via-[#e5c07b] to-[#fff0c9]"
        aria-hidden="true"
      />

      {/* Minimalist chapter navigation rail on larger screens */}
      <nav
        aria-label="Birthday story chapters"
        className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3.5 lg:flex"
      >
        {CHAPTERS.map((chapter) => (
          <button
            key={chapter.id}
            type="button"
            onClick={() => jumpTo(chapter.id)}
            aria-label={`Jump to ${chapter.label}`}
            className="group flex items-center justify-end gap-3 focus-visible:outline-none"
          >
            <span className="pointer-events-none translate-x-2 rounded-full bg-[#090b1a]/85 px-2.5 py-1 text-[10px] font-medium tracking-[0.16em] text-[#e5c07b] uppercase opacity-0 backdrop-blur-md transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100">
              {chapter.label}
            </span>
            <span className="h-2 w-2 rounded-full border border-[#e5c07b]/45 bg-[#e5c07b]/15 transition-all duration-200 group-hover:scale-125 group-hover:border-[#e5c07b] group-hover:bg-[#e5c07b]" />
          </button>
        ))}
      </nav>
    </>
  );
}
