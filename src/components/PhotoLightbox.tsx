import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { StoryChapter } from '../data/storyData';

interface PhotoLightboxProps {
  chapters: StoryChapter[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
}

export const PhotoLightbox: React.FC<PhotoLightboxProps> = ({
  chapters,
  activeIndex,
  onClose,
  onNavigate,
}) => {
  const isOpen = activeIndex !== null;
  const chapter = activeIndex !== null ? chapters[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + chapters.length) % chapters.length);
      } else if (e.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % chapters.length);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, chapters.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {isOpen && chapter && activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`Fullscreen photograph: Chapter ${chapter.number} ${chapter.title}`}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#231519]/92 p-4 backdrop-blur-md sm:p-8"
        >
          {/* Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-5 py-4 text-[#FFF8F2] sm:px-8"
          >
            <div className="flex items-center gap-2.5 text-xs tracking-[0.18em] text-[#FCE4EC]/80">
              <span className="tabular-nums font-medium text-[#FFF8F2]">
                Chapter {chapter.number}
              </span>
              <span aria-hidden="true" className="text-[#D4B896]">·</span>
              <span className="truncate max-w-[200px] sm:max-w-none">{chapter.title}</span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close fullscreen photograph"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#FFF8F2]/25 bg-[#3A252B]/60 text-[#FFF8F2] transition-colors hover:bg-[#762F45] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FCE4EC]"
            >
              <X size={18} />
            </button>
          </div>

          {/* Previous Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((activeIndex - 1 + chapters.length) % chapters.length);
            }}
            aria-label="Previous memory photograph"
            className="fixed left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#FFF8F2]/20 bg-[#3A252B]/65 text-[#FFF8F2] transition-colors hover:bg-[#762F45] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FCE4EC] sm:left-6"
          >
            <ChevronLeft size={20} />
          </button>

          {/* Next Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((activeIndex + 1) % chapters.length);
            }}
            aria-label="Next memory photograph"
            className="fixed right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#FFF8F2]/20 bg-[#3A252B]/65 text-[#FFF8F2] transition-colors hover:bg-[#762F45] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FCE4EC] sm:right-6"
          >
            <ChevronRight size={20} />
          </button>

          {/* Image Stage preserving 100% original aspect ratio */}
          <motion.figure
            key={chapter.id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[85vh] max-w-[90vw] flex-col items-center"
          >
            <img
              src={chapter.imageSrc}
              alt={chapter.imageAlt}
              referrerPolicy="no-referrer"
              className="max-h-[75vh] max-w-full rounded-xs object-contain shadow-[0_24px_80px_rgba(0,0,0,0.55)]"
            />
            <figcaption className="mt-4 text-center">
              <p className="font-script text-2xl text-[#FCE4EC] sm:text-3xl">
                {chapter.handwrittenCaption}
              </p>
              <p className="mt-1 text-xs tracking-[0.16em] text-[#D4B896]/85">
                {chapter.location} · {activeIndex + 1} of {chapters.length}
              </p>
            </figcaption>
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
