import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, MailOpen } from 'lucide-react';
import { BIRTHDAY_LETTER_PARAGRAPHS } from '../data/storyData';

/** Animated handwritten signature flourish + script reveal for "Rachman ♡" */
const AnimatedSignature: React.FC = () => (
  <div className="mt-10 flex flex-col items-end">
    <p className="font-serif text-base italic text-[#7A5E66]">Forever yours,</p>
    <div className="relative mt-1 inline-flex flex-col items-end">
      <motion.span
        initial={{ opacity: 0, clipPath: 'inset(0 100% 0 0)' }}
        animate={{ opacity: 1, clipPath: 'inset(0 0% 0 0)' }}
        transition={{ duration: 1.8, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="font-script text-4xl font-semibold text-[#762F45] sm:text-5xl"
      >
        Rachman ♡
      </motion.span>
      {/* Delicate calligraphic underline drawn smoothly */}
      <svg
        viewBox="0 0 210 24"
        className="-mt-1 h-5 w-44 text-[#D4B896]"
        fill="none"
        aria-hidden="true"
      >
        <motion.path
          d="M8 15 C 52 5, 118 20, 178 10 C 190 8, 198 11, 202 13"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.9 }}
          transition={{ duration: 1.5, delay: 1.35, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>
    </div>
  </div>
);

export const BirthdayLetter: React.FC = () => {
  const [isOpened, setIsOpened] = useState(false);

  return (
    <section
      id="birthday-letter"
      className="relative px-6 py-24 sm:px-10 sm:py-32 lg:pr-24"
    >
      <div className="mx-auto max-w-3xl">
        <AnimatePresence mode="wait">
          {!isOpened ? (
            <motion.div
              key="closed-envelope"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -12 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center text-center"
            >
              <p className="text-xs tracking-[0.22em] text-[#7A5E66]">
                A Special Birthday Letter
              </p>
              <h2 className="mt-3 font-script text-4xl font-semibold text-[#762F45] sm:text-5xl">
                One more thing, Beib...
              </h2>

              {/* Interactive Sealed Envelope */}
              <button
                type="button"
                onClick={() => setIsOpened(true)}
                aria-label="Open Rachman's birthday letter"
                className="group relative mt-10 w-full max-w-[360px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#762F45] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FFF8F2]"
              >
                <div className="relative aspect-[1.52/1] w-full rounded-md border border-[#D4B896]/60 bg-[#FBF2E9] shadow-[0_24px_58px_-22px_rgba(118,47,69,0.28)] transition-transform duration-500 group-hover:-translate-y-1.5">
                  <svg
                    viewBox="0 0 360 236"
                    className="h-full w-full"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <polygon points="0,0 180,126 0,236" fill="#F8ECE1" stroke="#E4D0BB" strokeWidth="0.9" />
                    <polygon points="360,0 180,126 360,236" fill="#F6E8DC" stroke="#E4D0BB" strokeWidth="0.9" />
                    <polygon points="0,236 180,112 360,236" fill="#FFFDF9" stroke="#E4D0BB" strokeWidth="1" />
                    <polygon
                      points="0,0 180,126 360,0"
                      fill="#FFF8F2"
                      stroke="#DFC7B0"
                      strokeWidth="1"
                    />
                  </svg>

                  {/* Center wax seal */}
                  <div className="absolute left-1/2 top-[52%] flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#D4B896]/70 bg-[#762F45] shadow-md transition-transform duration-300 group-hover:scale-110">
                    <Heart
                      size={18}
                      className="fill-[#FCE4EC] text-[#FCE4EC] animate-gentle-pulse"
                    />
                  </div>
                </div>

                <span className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#762F45] bg-[#762F45] px-7 py-2.5 text-sm font-medium text-[#FFF8F2] transition-colors group-hover:bg-[#5B2133]">
                  <MailOpen size={15} />
                  <span>Open Birthday Letter</span>
                </span>
              </button>
            </motion.div>
          ) : (
            <motion.article
              key="opened-letter"
              initial={{ opacity: 0, y: 28, rotateX: -8 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
              className="relative overflow-hidden rounded-sm border border-[#D4B896]/55 bg-[#FFFDF9] px-7 py-12 shadow-[0_28px_70px_-28px_rgba(118,47,69,0.24)] sm:px-14 sm:py-16"
            >
              {/* Subtle archival stationery top border flourish */}
              <div className="mb-8 flex items-center justify-between border-b border-[#D4B896]/35 pb-5">
                <span className="text-[11px] tracking-[0.22em] text-[#7A5E66]">
                  FOR MY BELOVED WIFE, FENNY
                </span>
                <Heart size={15} className="fill-[#D98C9B] text-[#762F45]" />
              </div>

              {/* Letter Heading */}
              <motion.h2
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.12 }}
                className="font-script text-4xl font-semibold text-[#762F45] sm:text-5xl"
              >
                Happy Birthday, My Love.
              </motion.h2>

              {/* Letter Paragraphs */}
              <div className="mt-8 space-y-5 font-serif text-[18px] leading-[1.85] text-[#3A252B] sm:text-[19.5px]">
                {BIRTHDAY_LETTER_PARAGRAPHS.map((paragraph, idx) => (
                  <motion.p
                    key={idx}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.75,
                      delay: 0.2 + idx * 0.1,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={
                      idx === BIRTHDAY_LETTER_PARAGRAPHS.length - 1
                        ? 'pt-2 italic text-[#762F45]'
                        : ''
                    }
                  >
                    {paragraph}
                  </motion.p>
                ))}
              </div>

              {/* Animated Handwritten Signature */}
              <AnimatedSignature />
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
