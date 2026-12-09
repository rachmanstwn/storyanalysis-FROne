import React from 'react';
import { Heart } from 'lucide-react';
import { StoryChapter } from '../data/storyData';

interface VerticalTimelineProps {
  chapters: StoryChapter[];
  activeChapterIndex: number;
  reachedChapters: number;
  onSelectChapter: (chapterId: string) => void;
}

export const VerticalTimeline: React.FC<VerticalTimelineProps> = ({
  chapters,
  activeChapterIndex,
  reachedChapters,
  onSelectChapter,
}) => {
  const fillFraction =
    chapters.length > 1
      ? Math.max(0, Math.min(1, reachedChapters / (chapters.length - 1)))
      : 0;

  return (
    <nav
      aria-label="Love story chapters timeline"
      className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center lg:flex"
    >
      <div className="relative flex flex-col items-center gap-3.5 py-2">
        {/* Background vertical thread */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 top-3 left-1/2 w-px -translate-x-1/2 bg-[#D4B896]/45"
        />

        {/* Filled progress thread */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 top-3 left-1/2 w-[1.5px] -translate-x-1/2 origin-top bg-[#762F45]/70 transition-transform duration-500 ease-out"
          style={{ transform: `scaleY(${fillFraction})` }}
        />

        {chapters.map((chapter, idx) => {
          const isReached = idx <= reachedChapters;
          const isCurrent = idx === activeChapterIndex;

          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => onSelectChapter(chapter.id)}
              aria-label={`Jump to Chapter ${chapter.number}: ${chapter.title}`}
              aria-current={isCurrent ? 'step' : undefined}
              className="group relative z-10 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-[#FFF8F2] transition-transform duration-200 hover:scale-125 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#762F45]"
            >
              <Heart
                size={isCurrent ? 14 : 11}
                strokeWidth={1.8}
                className={`transition-all duration-300 ${
                  isCurrent
                    ? 'fill-[#762F45] text-[#762F45] scale-110'
                    : isReached
                      ? 'fill-[#D98C9B] text-[#762F45]'
                      : 'fill-[#FFF8F2] text-[#D4B896] group-hover:text-[#762F45]'
                }`}
              />

              {/* Hover tooltip to the left of the heart */}
              <span
                role="tooltip"
                className="pointer-events-none absolute right-8 top-1/2 -translate-y-1/2 translate-x-1 whitespace-nowrap rounded-sm border border-[#D4B896]/45 bg-[#FFFDF9]/95 px-2.5 py-1 text-[11px] text-[#3A252B] opacity-0 shadow-sm backdrop-blur-xs transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
              >
                <span className="font-medium text-[#762F45] tabular-nums">{chapter.number}</span>
                <span className="mx-1.5 text-[#D4B896]">·</span>
                <span>{chapter.title}</span>
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
