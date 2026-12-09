import { useCallback, useEffect, useState } from 'react';
import { STORY_CHAPTERS } from './data/storyData';
import { pianoAudio } from './utils/pianoAudio';
import { OpeningEnvelope } from './components/OpeningEnvelope';
import { FloatingHearts } from './components/FloatingHearts';
import { JourneyHeader } from './components/JourneyHeader';
import { VerticalTimeline } from './components/VerticalTimeline';
import { HeroOpening } from './components/HeroOpening';
import { ChapterSection } from './components/ChapterSection';
import { BirthdayLetter } from './components/BirthdayLetter';
import { FinaleCelebration } from './components/FinaleCelebration';
import { PhotoLightbox } from './components/PhotoLightbox';

export default function App() {
  const [hasEnteredStory, setHasEnteredStory] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeChapterIndex, setActiveChapterIndex] = useState(-1);
  const [reachedChapters, setReachedChapters] = useState(-1);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [discoveredNotes, setDiscoveredNotes] = useState<Record<string, boolean>>({});

  // Pause audio cleanly if component unmounts
  useEffect(() => {
    return () => {
      pianoAudio.pause();
    };
  }, []);

  // Lock background scroll while opening envelope screen is visible
  useEffect(() => {
    if (!hasEnteredStory) {
      document.body.style.overflow = 'hidden';
      window.scrollTo({ top: 0 });
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [hasEnteredStory]);

  // Smooth reading progress calculation
  useEffect(() => {
    if (!hasEnteredStory) return;

    let rafId = 0;
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const fraction = docHeight > 0 ? Math.max(0, Math.min(1, scrollTop / docHeight)) : 0;
      setScrollProgress(fraction);
      if (scrollTop < 260) {
        setActiveChapterIndex(-1);
      }
    };

    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [hasEnteredStory]);

  // Observe which of the 13 chapters is currently active so heart markers fill organically
  useEffect(() => {
    if (!hasEnteredStory) return;

    const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-chapter-index]'));
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-chapter-index'));
            if (!Number.isNaN(idx)) {
              setActiveChapterIndex(idx);
              setReachedChapters((prev) => Math.max(prev, idx));
            }
          }
        });
      },
      {
        rootMargin: '-32% 0px -45% 0px',
        threshold: 0.05,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [hasEnteredStory]);

  const handleStartMusic = useCallback(async () => {
    const started = await pianoAudio.play();
    setIsMusicPlaying(started);
  }, []);

  const handleToggleMusic = useCallback(async () => {
    const playing = await pianoAudio.toggle();
    setIsMusicPlaying(playing);
  }, []);

  const handleScrollToElement = useCallback((elementId: string) => {
    const target = document.getElementById(elementId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleScrollTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleDiscoverNote = useCallback((chapterId: string) => {
    setDiscoveredNotes((prev) => ({ ...prev, [chapterId]: true }));
  }, []);

  const discoveredCount = Object.keys(discoveredNotes).length;

  return (
    <div className="paper-grain relative min-h-screen text-[#3A252B]">
      {/* Subtle archival film-grain atmospheric layer */}
      <div aria-hidden="true" className="film-grain-overlay fixed inset-0 z-10" />

      {/* Opening Fullscreen Wax-Sealed Envelope */}
      {!hasEnteredStory && (
        <OpeningEnvelope
          onStartMusic={handleStartMusic}
          onOpenComplete={() => setHasEnteredStory(true)}
        />
      )}

      {/* Ambient Floating Hearts */}
      {hasEnteredStory && <FloatingHearts />}

      {/* Persistent "Our Journey" Progress Bar & Music Control */}
      {hasEnteredStory && (
        <JourneyHeader
          scrollProgress={scrollProgress}
          activeChapterIndex={activeChapterIndex}
          totalChapters={STORY_CHAPTERS.length}
          discoveredNotesCount={discoveredCount}
          isMusicPlaying={isMusicPlaying}
          onToggleMusic={handleToggleMusic}
          onScrollTop={handleScrollTop}
        />
      )}

      {/* Vertical 13-Heart Timeline Rail (Desktop) */}
      {hasEnteredStory && (
        <VerticalTimeline
          chapters={STORY_CHAPTERS}
          activeChapterIndex={activeChapterIndex}
          reachedChapters={reachedChapters}
          onSelectChapter={handleScrollToElement}
        />
      )}

      {/* Main Storytelling Content */}
      <main className="relative z-20">
        <HeroOpening onScrollToStory={() => handleScrollToElement('chapter-01')} />

        {/* Subtle divider into Chapter 01 */}
        <div className="mx-auto max-w-5xl px-6">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-[#D4B896]/50 to-transparent" />
        </div>

        {/* All 13 Chronological Storytelling Chapters */}
        <div className="divide-y divide-[#D4B896]/20">
          {STORY_CHAPTERS.map((chapter, idx) => (
            <ChapterSection
              key={chapter.id}
              chapter={chapter}
              index={idx}
              isNoteDiscovered={Boolean(discoveredNotes[chapter.id])}
              onDiscoverNote={handleDiscoverNote}
              onOpenLightbox={setLightboxIndex}
            />
          ))}
        </div>

        {/* Special Birthday Letter inside Interactive Envelope */}
        <BirthdayLetter />

        {/* Playful Question, Rose-Petal Celebration & Chapter 14 Ending */}
        <FinaleCelebration />
      </main>

      {/* Fullscreen Photograph Viewer */}
      <PhotoLightbox
        chapters={STORY_CHAPTERS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </div>
  );
}
