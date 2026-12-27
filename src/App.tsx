import { useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { MusicControl } from './components/MusicControl';
import { ProgressRail } from './components/ProgressRail';
import { Scene01Intro } from './components/Scene01Intro';
import { Scene02Reveal } from './components/Scene02Reveal';
import { Scene03Celebration } from './components/Scene03Celebration';
import { Scene04Message } from './components/Scene04Message';
import { Scene05Wishes } from './components/Scene05Wishes';
import { Scene06GrandSurprise } from './components/Scene06GrandSurprise';
import { Scene07Letter } from './components/Scene07Letter';
import { SceneGifts } from './components/SceneGifts';
import { StarfieldCanvas } from './components/StarfieldCanvas';
import { musicEngine } from './utils/musicEngine';

export default function App() {
  const [entered, setEntered] = useState(false);
  const [warping, setWarping] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioAvailable = musicEngine.isAvailable();

  const handleDiscover = () => {
    setWarping(true);
    window.setTimeout(() => {
      setEntered(true);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }, 320);
    window.setTimeout(() => {
      setWarping(false);
    }, 1100);
  };

  const handleReplay = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.setTimeout(() => {
      setEntered(false);
    }, 450);
  };

  const handleToggleMusic = async () => {
    if (!audioAvailable) return;
    if (isMusicPlaying) {
      musicEngine.pause();
      setIsMusicPlaying(false);
    } else {
      const ok = await musicEngine.start();
      setIsMusicPlaying(ok);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-dvh w-full overflow-x-clip bg-transparent text-[#f8f6f2]">
        <StarfieldCanvas boosted={warping} />
        <div className="film-grain" aria-hidden="true" />

        <MusicControl
          isPlaying={isMusicPlaying}
          isAvailable={audioAvailable}
          onToggle={handleToggleMusic}
        />

        <AnimatePresence mode="wait">
          {!entered ? (
            <Scene01Intro key="intro" onDiscover={handleDiscover} />
          ) : (
            <motion.main
              key="story"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full"
            >
              <ProgressRail />
              <Scene02Reveal />
              <Scene03Celebration />
              <SceneGifts />
              <Scene04Message />
              <Scene05Wishes />
              <Scene06GrandSurprise />
              <Scene07Letter onReplay={handleReplay} />
            </motion.main>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
