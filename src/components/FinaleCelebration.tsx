import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, RotateCcw } from 'lucide-react';

interface Petal {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  rotation: number;
  isHeart: boolean;
  color: string;
}

const PETAL_COLORS = ['#D98C9B', '#762F45', '#F3B6C4', '#D4B896', '#E59AA9'];

function createCelebrationParticles(seedOffset: number): Petal[] {
  return Array.from({ length: 42 }, (_, idx) => ({
    id: seedOffset + idx,
    left: ((idx * 17 + 7) % 96) + 2,
    size: 11 + (idx % 5) * 3.5,
    duration: 5.5 + (idx % 6) * 0.9,
    delay: (idx % 12) * 0.24,
    drift: (idx % 2 === 0 ? 1 : -1) * (35 + (idx % 4) * 20),
    rotation: (idx % 2 === 0 ? 1 : -1) * (240 + (idx % 5) * 65),
    isHeart: idx % 3 === 0,
    color: PETAL_COLORS[idx % PETAL_COLORS.length],
  }));
}

export const FinaleCelebration: React.FC = () => {
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [burstKey, setBurstKey] = useState(0);
  const [particles, setParticles] = useState<Petal[]>([]);

  const triggerCelebration = (choiceLabel: string) => {
    setSelectedChoice(choiceLabel);
    const nextKey = burstKey + 1;
    setBurstKey(nextKey);
    setParticles(createCelebrationParticles(nextKey * 100));
  };

  return (
    <>
      {/* Full-viewport falling rose petals & floating hearts overlay */}
      {particles.length > 0 && (
        <div
          key={burstKey}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
        >
          {particles.map((p) => (
            <span
              key={p.id}
              className="animate-petal-fall absolute -top-8"
              style={
                {
                  left: `${p.left}%`,
                  '--petal-duration': `${p.duration}s`,
                  '--petal-delay': `${p.delay}s`,
                  '--petal-drift': `${p.drift}px`,
                  '--petal-rot': `${p.rotation}deg`,
                } as React.CSSProperties
              }
            >
              {p.isHeart ? (
                <Heart
                  size={p.size}
                  style={{ color: p.color, fill: p.color }}
                  strokeWidth={1.2}
                />
              ) : (
                /* Delicate organic rose petal SVG */
                <svg
                  width={p.size * 1.15}
                  height={p.size * 1.35}
                  viewBox="0 0 24 28"
                  fill="none"
                >
                  <path
                    d="M12 2 C 20 6, 23 15, 16 23 C 13 26, 9 26, 7 22 C 2 14, 5 6, 12 2 Z"
                    fill={p.color}
                    opacity="0.88"
                  />
                </svg>
              )}
            </span>
          ))}
        </div>
      )}

      {/* Playful Question Section */}
      <section className="relative px-6 py-20 text-center sm:px-10 sm:py-24 lg:pr-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl"
        >
          <p className="text-xs tracking-[0.22em] text-[#7A5E66]">One Last Question</p>
          <h2 className="mt-4 font-serif text-3xl font-medium text-[#762F45] sm:text-4xl md:text-[2.65rem]">
            Would you choose me all over again? ♡
          </h2>

          {/* Two Playful Choices */}
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            {['Yes, always.', 'Yes, a thousand times.'].map((choice) => {
              const isPicked = selectedChoice === choice;
              return (
                <button
                  key={choice}
                  type="button"
                  onClick={() => triggerCelebration(choice)}
                  className={`inline-flex min-h-[48px] min-w-[220px] cursor-pointer items-center justify-center gap-2 rounded-full border px-7 py-3 text-sm font-medium tracking-wide transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#762F45] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FFF8F2] whitespace-nowrap ${
                    isPicked
                      ? 'border-[#762F45] bg-[#762F45] text-[#FFF8F2] shadow-[0_14px_32px_-12px_rgba(118,47,69,0.55)]'
                      : 'border-[#D98C9B] bg-[#FFFDF9] text-[#762F45] hover:border-[#762F45] hover:bg-[#FCE4EC]/60'
                  }`}
                >
                  <span>{choice}</span>
                  <Heart
                    size={14}
                    className={
                      isPicked
                        ? 'fill-[#FCE4EC] text-[#FCE4EC]'
                        : 'fill-[#D98C9B]/35 text-[#762F45]'
                    }
                  />
                </button>
              );
            })}
          </div>

          {/* Revealed Romantic Message */}
          <AnimatePresence>
            {selectedChoice && (
              <motion.div
                initial={{ opacity: 0, y: 16, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="mt-10 rounded-sm border border-[#D4B896]/50 bg-[#FFFDF9]/90 px-6 py-8 shadow-[0_18px_46px_-24px_rgba(118,47,69,0.22)] sm:px-10"
              >
                <div className="flex justify-center gap-1.5 text-[#762F45]">
                  <Heart size={16} className="fill-[#D98C9B] text-[#762F45] animate-gentle-pulse" />
                  <Heart size={16} className="fill-[#762F45] text-[#762F45]" />
                </div>
                <p className="mt-4 font-script text-3xl leading-snug text-[#762F45] sm:text-4xl">
                  &ldquo;And I would choose you in every lifetime, Beib.&rdquo;
                </p>
                <button
                  type="button"
                  onClick={() => triggerCelebration(selectedChoice)}
                  className="mt-5 inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 text-xs font-medium tracking-wide text-[#7A5E66] transition-colors hover:text-[#762F45] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#762F45]"
                >
                  <RotateCcw size={13} />
                  <span>Shower more petals ♡</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Section 7: Chapter 14 — To Be Continued... Unfinished Scrapbook Page */}
      <footer
        id="chapter-14"
        className="relative mt-10 border-t border-[#D4B896]/40 bg-gradient-to-b from-[#FFF8F2] to-[#FCE4EC]/35 px-6 pb-24 pt-24 text-center sm:px-10 lg:pr-24"
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto max-w-2xl rounded-sm border border-dashed border-[#D4B896]/70 bg-[#FFFDF9]/90 px-7 py-14 shadow-[0_22px_54px_-30px_rgba(118,47,69,0.2)] sm:px-14 sm:py-16"
        >
          {/* Decorative masking tape corners */}
          <span
            aria-hidden="true"
            className="washi-tape pointer-events-none absolute -top-3 left-10 h-5 w-16 -rotate-6"
          />
          <span
            aria-hidden="true"
            className="washi-tape pointer-events-none absolute -top-3 right-10 h-5 w-16 rotate-6"
          />

          {/* Small Open Book & Two Intertwined Hearts Illustration */}
          <div className="mx-auto mb-7 flex flex-col items-center" aria-hidden="true">
            <svg viewBox="0 0 140 86" className="h-20 w-32" fill="none">
              {/* Intertwined hearts floating softly above the open pages */}
              <path
                d="M62 28 C 56 22, 48 25, 48 31 C 48 37, 62 45, 62 45 C 62 45, 76 37, 76 31 C 76 25, 68 22, 62 28 Z"
                stroke="#762F45"
                strokeWidth="1.4"
                fill="#FCE4EC"
                fillOpacity="0.8"
              />
              <path
                d="M78 24 C 72 18, 64 21, 64 27 C 64 33, 78 41, 78 41 C 78 41, 92 33, 92 27 C 92 21, 84 18, 78 24 Z"
                stroke="#D98C9B"
                strokeWidth="1.4"
                fill="#D98C9B"
                fillOpacity="0.28"
              />
              {/* Open book pages */}
              <path
                d="M20 72 Q 45 64, 70 72 Q 95 64, 120 72 L 120 48 Q 95 41, 70 49 Q 45 41, 20 48 Z"
                fill="#FFF8F2"
                stroke="#D4B896"
                strokeWidth="1.4"
              />
              <line x1="70" y1="49" x2="70" y2="72" stroke="#D4B896" strokeWidth="1.2" />
              {/* Faint unfinished text lines on left page */}
              <line x1="30" y1="56" x2="58" y2="55" stroke="#D98C9B" strokeWidth="1" strokeOpacity="0.55" />
              <line x1="30" y1="62" x2="54" y2="61" stroke="#D98C9B" strokeWidth="1" strokeOpacity="0.45" />
              {/* Blank right page awaiting future memories */}
              <line
                x1="82"
                y1="58"
                x2="108"
                y2="58"
                stroke="#D4B896"
                strokeWidth="1"
                strokeDasharray="2 3"
                strokeOpacity="0.65"
              />
            </svg>
          </div>

          <p className="text-xs tracking-[0.22em] text-[#7A5E66]">The Next Chapter</p>
          <h2 className="mt-3 font-serif text-3xl font-medium text-[#762F45] sm:text-4xl">
            Chapter 14 — To Be Continued...
          </h2>
          <p className="mt-3 font-serif text-lg italic text-[#7A5E66] sm:text-xl">
            &ldquo;Our greatest memories are still waiting to be made.&rdquo;
          </p>

          <div className="mx-auto my-8 h-px w-20 bg-[#D4B896]/60" />

          <div className="space-y-4">
            <p className="font-script text-3xl text-[#762F45] sm:text-4xl">
              &ldquo;Happy Birthday, my favorite person.&rdquo;
            </p>
            <p className="mx-auto max-w-lg font-script text-2xl leading-relaxed text-[#5B2133] sm:text-[1.75rem]">
              &ldquo;California was where our story began. But wherever you are, that&apos;s where
              my home is.&rdquo;
            </p>
          </div>

          {/* Unfinished blank Polaroid outline symbolizing memories yet to come */}
          <div
            aria-hidden="true"
            className="mx-auto mt-10 flex h-24 w-44 flex-col items-center justify-center rounded-xs border border-dashed border-[#D4B896]/65 bg-[#FFF8F2]/60 px-4 text-center"
          >
            <span className="font-serif text-xs italic text-[#7A5E66]/80">
              Reserved for our next adventure...
            </span>
          </div>
        </motion.div>

        {/* Quiet Dedication Sign-off */}
        <div className="mt-14 space-y-1.5 text-sm text-[#7A5E66]">
          <p className="font-serif text-base text-[#5B2133]">
            Made with love, exclusively for Fenny.
          </p>
          <p className="font-script text-2xl text-[#762F45]">From Rachman, always. ♡</p>
        </div>
      </footer>
    </>
  );
};
