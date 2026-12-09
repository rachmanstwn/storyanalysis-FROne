import React from 'react';
import { Heart, Pause, Play } from 'lucide-react';

interface JourneyHeaderProps {
  scrollProgress: number; // 0 to 1
  activeChapterIndex: number; // -1 if hero, 0..12 for chapters
  totalChapters: number;
  discoveredNotesCount: number;
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
  onScrollTop: () => void;
}

export const JourneyHeader: React.FC<JourneyHeaderProps> = ({
  scrollProgress,
  activeChapterIndex,
  totalChapters,
  discoveredNotesCount,
  isMusicPlaying,
  onToggleMusic,
  onScrollTop,
}) => {
  const displayChapter =
    activeChapterIndex >= 0
      ? `${String(activeChapterIndex + 1).padStart(2, '0')} / ${String(totalChapters).padStart(2, '0')}`
      : 'Prologue';

  return (
    <header className="fixed inset-x-0 top-0 z-40 h-14 border-b border-[#D4B896]/30 bg-[#FFF8F2]/88 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        {/* Zone 1: Brand / Journey Title */}
        <button
          type="button"
          onClick={onScrollTop}
          className="cursor-pointer font-serif text-lg font-medium tracking-wide text-[#762F45] transition-colors hover:text-[#5B2133] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#762F45]"
        >
          Our Journey
        </button>

        {/* Zone 2: Quiet unboxed reading metadata */}
        <div className="flex items-center gap-2.5 text-xs text-[#7A5E66] whitespace-nowrap shrink-0">
          <span className="tabular-nums font-medium text-[#762F45]">{displayChapter}</span>
          <span aria-hidden="true" className="hidden text-[#D4B896] sm:inline">·</span>
          <span className="hidden tabular-nums sm:inline">
            {Math.round(scrollProgress * 100)}% read
          </span>
          {discoveredNotesCount > 0 && (
            <>
              <span aria-hidden="true" className="hidden text-[#D4B896] md:inline">·</span>
              <span className="hidden items-center gap-1 tabular-nums md:inline-flex">
                <Heart size={11} className="fill-[#D98C9B] text-[#762F45]" />
                {discoveredNotesCount} / {totalChapters} notes
              </span>
            </>
          )}
        </div>

        {/* Zone 3: Single Music Play/Pause Control */}
        <button
          type="button"
          onClick={onToggleMusic}
          aria-label={isMusicPlaying ? 'Pause background piano music' : 'Play background piano music'}
          aria-pressed={isMusicPlaying}
          className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full border border-[#D98C9B]/55 bg-[#FFFDF9] px-4 py-1.5 text-xs font-medium text-[#762F45] transition-colors hover:border-[#762F45] hover:bg-[#FCE4EC]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#762F45] whitespace-nowrap shrink-0"
        >
          {isMusicPlaying ? (
            <>
              <Pause size={13} strokeWidth={2} />
              <span>Pause Music</span>
            </>
          ) : (
            <>
              <Play size={13} strokeWidth={2} className="translate-x-[0.5px]" />
              <span>Play Music</span>
            </>
          )}
        </button>
      </div>

      {/* Razor-thin reading progress indicator using compositor transform */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-[#FCE4EC]/70"
      >
        <div
          className="h-full w-full origin-left bg-gradient-to-r from-[#D4B896] via-[#D98C9B] to-[#762F45] transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${Math.max(0, Math.min(1, scrollProgress))})` }}
        />
      </div>
    </header>
  );
};
