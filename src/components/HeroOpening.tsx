import React from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Heart } from 'lucide-react';

interface HeroOpeningProps {
  onScrollToStory: () => void;
}

export const HeroOpening: React.FC<HeroOpeningProps> = ({ onScrollToStory }) => {
  return (
    <section
      id="hero"
      className="relative flex min-h-[96vh] flex-col items-center justify-center overflow-hidden px-6 pb-20 pt-28 text-center sm:px-10 lg:px-16"
    >
      {/* Warm sunlit radial wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 55% at 50% 35%, rgba(252, 228, 236, 0.55) 0%, rgba(212, 184, 150, 0.12) 48%, rgba(255, 248, 242, 0) 78%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl">
        {/* Quiet editorial metadata — zero-pill typography */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-center gap-3 text-xs tracking-[0.22em] text-[#7A5E66]"
        >
          <span>For Fenny</span>
          <span aria-hidden="true" className="text-[#D4B896]">·</span>
          <span>From Rachman</span>
          <span aria-hidden="true" className="text-[#D4B896]">·</span>
          <span>Happy Birthday, Beib</span>
        </motion.div>

        {/* Main Display Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-6 max-w-3xl font-serif text-4xl font-medium leading-[1.12] tracking-tight text-[#762F45] sm:text-5xl md:text-6xl lg:text-[4.15rem]"
        >
          Of All the Futures I Imagined, I&apos;m Glad It Was You.
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-6 max-w-xl font-serif text-xl italic text-[#7A5E66] sm:text-2xl"
        >
          From chasing my own dreams to building a life with you.
        </motion.p>

        {/* Hairline ornamental divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0.6 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.9, delay: 0.48 }}
          className="mx-auto my-10 flex items-center justify-center gap-4"
        >
          <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#D4B896]" />
          <Heart size={13} className="fill-[#D98C9B]/55 text-[#762F45]" strokeWidth={1.6} />
          <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#D4B896]" />
        </motion.div>

        {/* Handwritten Opening Dedication */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.58, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl space-y-5 px-2 sm:px-6"
        >
          <p className="font-script text-2xl leading-relaxed text-[#5B2133] sm:text-3xl md:text-[2.1rem]">
            &ldquo;Life was once about how far I could go. Then I met you, and it became about how
            far we could go together.&rdquo;
          </p>
          <p className="font-script text-xl leading-relaxed text-[#7A5E66] sm:text-2xl">
            &ldquo;Today, on your birthday, let me take you back to where our story began.&rdquo;
          </p>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.85 }}
          className="mt-14 flex justify-center"
        >
          <button
            type="button"
            onClick={onScrollToStory}
            className="group inline-flex min-h-[44px] cursor-pointer flex-col items-center gap-2.5 text-sm font-medium tracking-wide text-[#762F45] transition-colors hover:text-[#5B2133] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#762F45] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FFF8F2]"
          >
            <span className="border-b border-[#D98C9B]/50 pb-1 transition-colors group-hover:border-[#762F45]">
              Scroll through our memories ↓
            </span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              aria-hidden="true"
              className="text-[#D98C9B]"
            >
              <ArrowDown size={16} strokeWidth={1.6} />
            </motion.span>
          </button>
        </motion.div>
      </div>
    </section>
  );
};
