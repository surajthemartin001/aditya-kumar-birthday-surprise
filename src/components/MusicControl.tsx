import { Volume2, VolumeX } from 'lucide-react';

interface MusicControlProps {
  isPlaying: boolean;
  isAvailable: boolean;
  onToggle: () => void;
}

export function MusicControl({
  isPlaying,
  isAvailable,
  onToggle,
}: MusicControlProps) {
  return (
    <div className="fixed right-4 top-4 z-50 sm:right-6 sm:top-6">
      <button
        id="music-toggle-btn"
        type="button"
        onClick={onToggle}
        disabled={!isAvailable}
        aria-label={
          !isAvailable
            ? 'Ambient sound unavailable in this browser'
            : isPlaying
              ? 'Pause ambient birthday music'
              : 'Play ambient birthday music'
        }
        title={
          !isAvailable
            ? 'Audio unavailable on this device'
            : isPlaying
              ? 'Pause ambient music'
              : 'Play soft ambient melody'
        }
        className="luxury-glass flex min-h-[42px] items-center gap-2.5 rounded-full px-4 py-2 text-xs font-medium tracking-[0.14em] text-[#f8f6f2] uppercase transition-all duration-300 hover:border-[#e5c07b]/50 hover:text-[#f5e2ba] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e5c07b] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isPlaying ? (
          <>
            <span className="flex h-3.5 items-end gap-[2.5px]" aria-hidden="true">
              <span className="eq-bar w-[2px] rounded-full bg-[#e5c07b]" />
              <span className="eq-bar w-[2px] rounded-full bg-[#f5e2ba]" />
              <span className="eq-bar w-[2px] rounded-full bg-[#e5c07b]" />
            </span>
            <Volume2 className="h-3.5 w-3.5 text-[#e5c07b]" />
            <span className="hidden sm:inline">Sound On</span>
          </>
        ) : (
          <>
            <VolumeX className="h-3.5 w-3.5 text-[#a1a1aa]" />
            <span className="hidden sm:inline">
              {isAvailable ? 'Sound Off' : 'No Audio'}
            </span>
          </>
        )}
      </button>
    </div>
  );
}
