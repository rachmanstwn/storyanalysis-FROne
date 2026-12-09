import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Maximize2, X } from 'lucide-react';
import { StoryChapter } from '../data/storyData';
import {
  BirthdayCandleAccent,
  CoastalWaveAccent,
  FlightPathAccent,
  PageTurnDivider,
  QuietYesReveal,
  RoadTripRouteAccent,
  SandyFootprintsAccent,
  TwoHeartsMeetingAccent,
} from './ChapterDecorations';

interface ChapterSectionProps {
  chapter: StoryChapter;
  index: number;
  isNoteDiscovered: boolean;
  onDiscoverNote: (chapterId: string) => void;
  onOpenLightbox: (index: number) => void;
}

interface BurstHeart {
  id: number;
  x: number;
  y: number;
}

export const ChapterSection: React.FC<ChapterSectionProps> = ({
  chapter,
  index,
  isNoteDiscovered,
  onDiscoverNote,
  onOpenLightbox,
}) => {
  const [noteOpen, setNoteOpen] = useState(false);
  const [clickHearts, setClickHearts] = useState<BurstHeart[]>([]);

  const isClimax = chapter.theme === 'climax';
  const isSandy = chapter.theme === 'sandy';
  const isFilm = chapter.theme === 'film';
  const isEditorial = chapter.theme === 'editorial';
  const isPolaroid = chapter.theme === 'polaroid' || chapter.theme === 'scrapbook' || chapter.theme === 'dinner';
  const imageOnLeft = index % 2 === 0;

  const handlePhotoClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const burstId = Date.now();
    setClickHearts((prev) => [...prev, { id: burstId, x, y }]);
    window.setTimeout(() => {
      setClickHearts((prev) => prev.filter((item) => item.id !== burstId));
    }, 950);

    // Slight pause so Fenny sees the delicate heart burst before lightbox opens
    window.setTimeout(() => {
      onOpenLightbox(index);
    }, 170);
  };

  const handleToggleNote = () => {
    const next = !noteOpen;
    setNoteOpen(next);
    if (next && !isNoteDiscovered) {
      onDiscoverNote(chapter.id);
    }
  };

  const photoMaxWidthClass = isClimax
    ? 'max-w-[520px]'
    : chapter.orientation === 'portrait'
      ? 'max-w-[430px]'
      : 'max-w-[600px]';

  const frameRotationClass =
    chapter.theme === 'polaroid'
      ? '-rotate-[1.4deg] hover:rotate-0'
      : chapter.theme === 'scrapbook'
        ? 'rotate-[1deg] hover:rotate-0'
        : chapter.theme === 'dinner'
          ? '-rotate-[0.8deg] hover:rotate-0'
          : '';

  const renderPhotoCard = () => (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: isFilm || isClimax ? 1.15 : 0.9, ease: [0.16, 1, 0.3, 1] }}
      className={`relative mx-auto w-full ${photoMaxWidthClass}`}
    >
      {/* Subtle washi tape for scrapbook / polaroid chapters */}
      {(chapter.theme === 'scrapbook' || chapter.theme === 'polaroid' || chapter.theme === 'dinner') && (
        <span
          aria-hidden="true"
          className="washi-tape pointer-events-none absolute -top-3 left-1/2 z-20 h-6 w-24 -translate-x-1/2 -rotate-2 rounded-[1px]"
        />
      )}

      {/* Champagne gold corner hairline for Chapter 05 Graduation */}
      {isEditorial && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-3 -z-10 rounded-xs border border-[#D4B896]/55"
        />
      )}

      {/* Climax soft rosy halo */}
      {isClimax && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-6 -z-10 rounded-full opacity-70 blur-2xl"
          style={{
            background:
              'radial-gradient(circle, rgba(252,228,236,0.9) 0%, rgba(212,184,150,0.28) 55%, transparent 78%)',
          }}
        />
      )}

      <button
        type="button"
        onClick={handlePhotoClick}
        aria-label={`Enlarge photograph from Chapter ${chapter.number}: ${chapter.title}`}
        className={`group relative block w-full cursor-pointer text-left transition-transform duration-500 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#762F45] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FFF8F2] ${frameRotationClass} ${
          isFilm
            ? 'rounded-xs bg-[#261B1E] p-3 pb-10 shadow-[0_24px_55px_-20px_rgba(38,27,30,0.45)] sm:p-4 sm:pb-12'
            : isClimax
              ? 'polaroid-frame rounded-xs p-3.5 pb-12 sm:p-5 sm:pb-14'
              : isPolaroid
                ? 'polaroid-frame rounded-xs p-3 pb-12 sm:p-4 sm:pb-14'
                : 'rounded-xs border border-[#D4B896]/35 bg-[#FFFDF9] p-2.5 pb-10 shadow-[0_20px_48px_-22px_rgba(118,47,69,0.2)] sm:p-3.5 sm:pb-12'
        }`}
      >
        {/* Film sprocket dots for Chapter 12 */}
        {isFilm && (
          <div
            aria-hidden="true"
            className="mb-2.5 flex items-center justify-between px-1 opacity-55"
          >
            {Array.from({ length: 8 }).map((_, idx) => (
              <span key={idx} className="h-1.5 w-3 rounded-[1px] bg-[#FFF8F2]/35" />
            ))}
          </div>
        )}

        {/* Original Aspect-Ratio Image Container */}
        <div className="relative overflow-hidden bg-[#F5EAE2]">
          <img
            src={chapter.imageSrc}
            alt={chapter.imageAlt}
            loading={index < 2 ? 'eager' : 'lazy'}
            referrerPolicy="no-referrer"
            className={`block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.02] ${
              isFilm ? 'contrast-[1.02] sepia-[0.08]' : ''
            }`}
          />

          {/* Subtle expand affordance on hover */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#3A252B]/65 text-[#FFF8F2] opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100"
          >
            <Maximize2 size={15} strokeWidth={1.8} />
          </span>

          {/* Heart burst particles on photo click */}
          {clickHearts.map((burst) => (
            <span
              key={burst.id}
              aria-hidden="true"
              className="pointer-events-none absolute z-30"
              style={{ left: burst.x, top: burst.y }}
            >
              {[
                { dx: '-22px', dy: '-44px', s: 18 },
                { dx: '18px', dy: '-54px', s: 14 },
                { dx: '0px', dy: '-66px', s: 22 },
              ].map((pt, idx) => (
                <Heart
                  key={idx}
                  size={pt.s}
                  className="absolute -translate-x-1/2 -translate-y-1/2 fill-[#D98C9B] text-[#762F45] animate-sparkle-burst"
                  style={
                    {
                      '--dx': pt.dx,
                      '--dy': pt.dy,
                      animationDelay: `${idx * 0.04}s`,
                    } as React.CSSProperties
                  }
                />
              ))}
            </span>
          ))}
        </div>

        {/* Polaroid / Film bottom handwritten caption */}
        <div className="mt-3.5 flex items-baseline justify-between gap-3 px-1">
          <span
            className={`font-script text-xl sm:text-2xl ${
              isFilm ? 'text-[#FCE4EC]/90' : 'text-[#762F45]'
            }`}
          >
            {chapter.handwrittenCaption}
          </span>
          <span
            className={`shrink-0 text-[11px] tracking-[0.14em] ${
              isFilm ? 'text-[#D4B896]/75' : 'text-[#7A5E66]/75'
            }`}
          >
            {chapter.polaroidDate}
          </span>
        </div>
      </button>

      {/* Subtle tap hint below photo */}
      <p className="mt-2.5 text-center text-[11px] tracking-wide text-[#7A5E66]/70">
        Click photograph to view fullscreen
      </p>
    </motion.div>
  );

  const renderSecretHeartControl = () => (
    <div className="relative mt-7">
      <button
        type="button"
        onClick={handleToggleNote}
        aria-expanded={noteOpen}
        className="group inline-flex min-h-[40px] cursor-pointer items-center gap-2 text-xs font-medium tracking-wide text-[#762F45] transition-colors hover:text-[#5B2133] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#762F45] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF8F2]"
      >
        <span
          className={`flex h-8 w-8 items-center justify-center rounded-full border transition-all duration-200 ${
            noteOpen || isNoteDiscovered
              ? 'border-[#762F45] bg-[#FCE4EC] text-[#762F45]'
              : 'border-[#D98C9B]/60 bg-[#FFFDF9] text-[#D98C9B] group-hover:border-[#762F45] group-hover:text-[#762F45]'
          }`}
        >
          <Heart
            size={14}
            className={
              noteOpen || isNoteDiscovered
                ? 'fill-[#762F45] text-[#762F45]'
                : 'fill-[#D98C9B]/25 text-[#D98C9B] group-hover:fill-[#762F45]/30'
            }
          />
        </span>
        <span className="border-b border-dashed border-[#D98C9B]/70 pb-0.5">
          {noteOpen
            ? 'Close little note'
            : isNoteDiscovered
              ? 'Read hidden note again'
              : 'A hidden note for you'}
        </span>
      </button>

      <AnimatePresence>
        {noteOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3 max-w-md rounded-sm border border-[#D4B896]/55 bg-[#FFFDF9] p-5 text-left shadow-[0_14px_34px_-18px_rgba(118,47,69,0.28)]"
          >
            <div className="flex items-start justify-between gap-3">
              <span className="font-script text-xl text-[#762F45]">{chapter.secretNoteTitle}</span>
              <button
                type="button"
                onClick={() => setNoteOpen(false)}
                aria-label="Close hidden note"
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#7A5E66] transition-colors hover:bg-[#FCE4EC]/70 hover:text-[#762F45]"
              >
                <X size={14} />
              </button>
            </div>
            <p className="mt-2 font-serif text-[16px] italic leading-relaxed text-[#3A252B]">
              &ldquo;{chapter.secretNoteBody}&rdquo;
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  const renderChapterMotif = () => {
    switch (chapter.theme) {
      case 'coastal':
        return <CoastalWaveAccent />;
      case 'roadtrip':
        return <RoadTripRouteAccent />;
      case 'birthday':
        return <BirthdayCandleAccent />;
      case 'quiet':
        return <QuietYesReveal />;
      case 'flight':
        return <FlightPathAccent />;
      case 'sandy':
        return <SandyFootprintsAccent />;
      case 'hearts':
        return <TwoHeartsMeetingAccent />;
      case 'editorial':
        return (
          <div className="my-4 flex items-center gap-3">
            <span className="h-px w-10 bg-[#D4B896]" />
            <span className="font-script text-2xl text-[#762F45]">So proud of you ♡</span>
          </div>
        );
      case 'dinner':
        return (
          <div className="my-4 inline-block -rotate-1 border border-[#D4B896]/50 bg-[#FFFDF9] px-4 py-2 shadow-xs">
            <span className="font-script text-xl text-[#762F45]">
              Note: Free dinner included, Pak Yusuf style!
            </span>
          </div>
        );
      case 'polaroid':
        return (
          <div className="my-4 flex items-center gap-2.5 text-[#7A5E66]">
            <Heart size={13} className="fill-[#D98C9B] text-[#762F45]" />
            <span className="font-script text-xl text-[#762F45]">
              Forever thankful for the bridges that led me to you
            </span>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <>
      <section
        id={chapter.id}
        data-chapter-index={index}
        className={`relative scroll-mt-20 py-20 sm:py-28 lg:py-32 ${
          isSandy
            ? 'sandy-canvas border-y border-[#D4B896]/35'
            : isClimax
              ? 'bg-gradient-to-b from-[#FFF8F2] via-[#FCE4EC]/35 to-[#FFF8F2]'
              : ''
        }`}
      >
        {/* Subtle coastal atmospheric wash for Chapter 02 */}
        {chapter.theme === 'coastal' && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 65% 50% at 80% 45%, rgba(196, 218, 228, 0.25) 0%, transparent 70%)',
            }}
          />
        )}

        {/* Warm candlelight glow for Chapter 04 */}
        {chapter.theme === 'birthday' && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 55% 45% at 25% 50%, rgba(245, 205, 138, 0.16) 0%, transparent 70%)',
            }}
          />
        )}

        <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10 lg:pl-16 lg:pr-24">
          {isClimax ? (
            /* Chapter 13 — Emotional Climax Centered Gallery Layout */
            <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.85 }}
                className="flex items-center gap-3 text-xs tracking-[0.22em] text-[#7A5E66]"
              >
                <span>Chapter {chapter.number}</span>
                <span aria-hidden="true" className="text-[#D4B896]">·</span>
                <span>{chapter.location}</span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.95, delay: 0.1 }}
                className="mt-4 font-serif text-4xl font-medium tracking-tight text-[#762F45] sm:text-5xl md:text-[3.4rem]"
              >
                {chapter.title}
              </motion.h2>

              <div className="my-10 w-full">{renderPhotoCard()}</div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
                className="mx-auto max-w-2xl space-y-5 text-left text-[15.5px] leading-[1.85] text-[#3A252B] sm:text-center sm:text-base"
              >
                {chapter.paragraphs.map((para, pIdx) => {
                  const isQuotedAdvice = para.startsWith('"');
                  const isClosingVow = pIdx >= chapter.paragraphs.length - 3;

                  if (isQuotedAdvice) {
                    return (
                      <p
                        key={pIdx}
                        className="py-1 font-serif text-xl italic leading-relaxed text-[#762F45] sm:text-2xl"
                      >
                        {para}
                      </p>
                    );
                  }

                  if (isClosingVow) {
                    return (
                      <p
                        key={pIdx}
                        className={
                          pIdx === chapter.paragraphs.length - 1
                            ? 'pt-2 font-script text-3xl text-[#762F45] sm:text-4xl'
                            : 'font-serif text-lg font-medium leading-relaxed text-[#5B2133] sm:text-xl'
                        }
                      >
                        {para}
                      </p>
                    );
                  }

                  return <p key={pIdx}>{para}</p>;
                })}
              </motion.div>

              <div className="mt-4 flex justify-center">{renderSecretHeartControl()}</div>
            </div>
          ) : (
            /* Chapters 01–12 — Alternating Asymmetric Editorial & Scrapbook Spreads */
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
              {/* Photo Column */}
              <div
                className={`lg:col-span-6 ${
                  imageOnLeft ? 'lg:order-1' : 'lg:order-2'
                }`}
              >
                {renderPhotoCard()}
              </div>

              {/* Storytelling Column */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className={`mx-auto w-full max-w-xl lg:col-span-6 ${
                  imageOnLeft ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                {/* Quiet unboxed chapter metadata */}
                <div className="flex flex-wrap items-center gap-2.5 text-xs tracking-[0.2em] text-[#7A5E66]">
                  <span className="font-medium text-[#762F45] tabular-nums">
                    Chapter {chapter.number}
                  </span>
                  <span aria-hidden="true" className="text-[#D4B896]">·</span>
                  <span>{chapter.location}</span>
                </div>

                {/* Chapter Title — Handwritten emphasis for Chapter 09 Sepatu Berpasir */}
                {isSandy ? (
                  <div className="mt-3">
                    <h2 className="font-script text-5xl font-semibold text-[#762F45] sm:text-6xl">
                      {chapter.title}
                    </h2>
                    <p className="mt-1 font-serif text-sm italic tracking-wide text-[#7A5E66]">
                      A memory I&apos;ll keep forever
                    </p>
                  </div>
                ) : (
                  <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.18] tracking-tight text-[#762F45] sm:text-4xl lg:text-[2.65rem]">
                    {chapter.title}
                  </h2>
                )}

                {/* Chapter-specific custom visual motif */}
                <div className="mt-3">{renderChapterMotif()}</div>

                {/* Special highlight quote for Chapter 09 before paragraphs, or inline for Ch 03 / Ch 06 */}
                {chapter.highlightQuote && isSandy && (
                  <p className="my-5 font-script text-2xl leading-snug text-[#5B2133] sm:text-3xl">
                    {chapter.highlightQuote}
                  </p>
                )}

                {/* Prose paragraphs */}
                <div className="mt-5 space-y-4 text-[15.5px] leading-[1.82] text-[#3A252B] sm:text-[16px]">
                  {chapter.paragraphs.map((para, pIdx) => (
                    <React.Fragment key={pIdx}>
                      <p
                        className={
                          pIdx === 0 && chapter.theme === 'scrapbook'
                            ? 'first-letter:float-left first-letter:mr-2.5 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-medium first-letter:leading-none first-letter:text-[#762F45]'
                            : ''
                        }
                      >
                        {para}
                      </p>

                      {/* Place Chapter 03's animated handwritten question & beating heart right after paragraph 1 */}
                      {chapter.theme === 'roadtrip' && pIdx === 0 && chapter.highlightQuote && (
                        <motion.div
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, amount: 0.6 }}
                          transition={{ duration: 0.9, delay: 0.2 }}
                          className="my-5 flex items-center gap-3 py-2"
                        >
                          <span className="font-script text-3xl text-[#762F45] sm:text-4xl">
                            {chapter.highlightQuote}
                          </span>
                          <Heart
                            size={18}
                            className="shrink-0 fill-[#D98C9B] text-[#762F45] animate-gentle-pulse"
                          />
                        </motion.div>
                      )}

                      {/* Place Chapter 06's quiet quote after paragraph 2 */}
                      {chapter.theme === 'quiet' && pIdx === 1 && chapter.highlightQuote && (
                        <motion.p
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.6 }}
                          transition={{ duration: 1.0, delay: 0.25 }}
                          className="my-4 border-y border-[#D4B896]/40 py-4 font-serif text-xl italic text-[#762F45] sm:text-2xl"
                        >
                          {chapter.highlightQuote}
                        </motion.p>
                      )}
                    </React.Fragment>
                  ))}
                </div>

                {/* Hidden romantic note trigger */}
                {renderSecretHeartControl()}
              </motion.div>
            </div>
          )}
        </div>
      </section>

      {/* Page-turn divider between major acts */}
      {chapter.pageTurnAfter && (
        <PageTurnDivider
          nextActLabel={chapter.pageTurnAfter.nextActLabel}
          teaser={chapter.pageTurnAfter.teaser}
        />
      )}
    </>
  );
};
