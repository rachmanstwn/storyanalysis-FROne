import React from 'react';
import { motion } from 'motion/react';
import { Heart, Plane, Sparkles } from 'lucide-react';

/** Chapter 02 — Subtle coastal wave linework */
export const CoastalWaveAccent: React.FC = () => (
  <svg
    viewBox="0 0 320 28"
    className="h-6 w-56 text-[#8FA8B8]/70"
    fill="none"
    aria-hidden="true"
  >
    <motion.path
      d="M2 14 C 32 4, 62 24, 92 14 C 122 4, 152 24, 182 14 C 212 4, 242 24, 272 14 C 292 8, 306 12, 318 14"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
    />
    <motion.path
      d="M24 22 C 54 14, 84 26, 114 20 C 144 14, 174 26, 204 20 C 234 14, 264 25, 294 20"
      stroke="#D4B896"
      strokeWidth="1"
      strokeLinecap="round"
      strokeDasharray="3 5"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 0.7 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 1.6, delay: 0.25 }}
    />
  </svg>
);

/** Chapter 03 — Dotted road trip route (AZ -> LV -> LA) + animated beating heart */
export const RoadTripRouteAccent: React.FC = () => (
  <div className="my-5 flex flex-col gap-3">
    <div className="flex items-center gap-2 text-xs tracking-[0.14em] text-[#7A5E66]">
      <span>Arizona</span>
      <svg viewBox="0 0 110 20" className="h-4 w-20 sm:w-24 text-[#D98C9B]" fill="none" aria-hidden="true">
        <motion.path
          d="M4 12 Q 30 2, 55 10 T 106 9"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeDasharray="3 4"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
        />
      </svg>
      <span>Las Vegas</span>
      <svg viewBox="0 0 110 20" className="h-4 w-20 sm:w-24 text-[#D98C9B]" fill="none" aria-hidden="true">
        <motion.path
          d="M4 10 Q 30 18, 55 10 T 106 11"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeDasharray="3 4"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.3 }}
        />
      </svg>
      <span>Los Angeles</span>
    </div>
  </div>
);

/** Chapter 04 — Subtle birthday candle & twinkling stars */
export const BirthdayCandleAccent: React.FC = () => (
  <div className="my-4 flex items-center gap-4" aria-hidden="true">
    <div className="relative flex items-end gap-1.5">
      {[18, 24, 16].map((h, i) => (
        <div key={i} className="flex flex-col items-center">
          <motion.span
            animate={{ scaleY: [1, 1.22, 0.94, 1], opacity: [0.85, 1, 0.8, 0.85] }}
            transition={{ duration: 1.6 + i * 0.25, repeat: Infinity, ease: 'easeInOut' }}
            className="mb-0.5 block h-2.5 w-1.5 rounded-full bg-gradient-to-t from-[#D4B896] via-[#F5C563] to-[#FFFDF9] shadow-[0_0_10px_rgba(245,197,99,0.75)]"
          />
          <span
            className="block w-1.5 rounded-t-xs bg-[#D98C9B]/70"
            style={{ height: `${h}px` }}
          />
        </div>
      ))}
    </div>
    <div className="flex items-center gap-2 text-[#D4B896]">
      <Sparkles size={14} className="animate-twinkle" />
      <span className="font-script text-xl text-[#762F45]">Thank you for making it special</span>
      <Sparkles size={12} className="animate-twinkle" style={{ '--twinkle-delay': '0.8s' } as React.CSSProperties} />
    </div>
  </div>
);

/** Chapter 06 — Gradual handwritten "Yes" reveal */
export const QuietYesReveal: React.FC = () => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.6 }}
    transition={{ duration: 1.2, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
    className="my-5 flex items-center gap-4"
  >
    <span className="h-px flex-1 max-w-[56px] bg-[#D4B896]/65" />
    <motion.span
      initial={{ opacity: 0, letterSpacing: '0.18em' }}
      whileInView={{ opacity: 1, letterSpacing: '0.02em' }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 1.4, delay: 0.35 }}
      className="font-script text-4xl font-semibold text-[#762F45] sm:text-5xl"
    >
      Yes.
    </motion.span>
    <span className="h-px flex-1 max-w-[56px] bg-[#D4B896]/65" />
  </motion.div>
);

/** Chapter 07 — California to Indonesia symbolic flight path + My Future -> Our Future */
export const FlightPathAccent: React.FC = () => (
  <div className="my-6 space-y-4">
    <div className="relative flex items-center justify-between gap-3 max-w-md">
      <div className="text-left">
        <span className="block text-[11px] tracking-[0.18em] text-[#7A5E66]">CALIFORNIA</span>
        <span className="font-serif text-sm italic text-[#762F45]">Where we met</span>
      </div>

      <div className="relative flex-1 px-2">
        <svg viewBox="0 0 180 46" className="h-10 w-full overflow-visible" fill="none" aria-hidden="true">
          <motion.path
            d="M4 34 Q 90 -8, 176 34"
            stroke="#D4B896"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          />
        </svg>
        <motion.div
          initial={{ left: '8%', opacity: 0 }}
          whileInView={{ left: '50%', opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute top-1 -translate-x-1/2 text-[#762F45]"
          aria-hidden="true"
        >
          <Plane size={15} className="rotate-12" strokeWidth={1.7} />
        </motion.div>
      </div>

      <div className="text-right">
        <span className="block text-[11px] tracking-[0.18em] text-[#7A5E66]">INDONESIA</span>
        <span className="font-serif text-sm italic text-[#762F45]">Home together</span>
      </div>
    </div>

    {/* Subtle transformation from "My Future" to "Our Future" */}
    <div className="flex items-center gap-3 pt-1 font-serif text-lg">
      <span className="text-[#7A5E66]/65 line-through decoration-[#D98C9B]">My Future</span>
      <span aria-hidden="true" className="text-[#D4B896]">→</span>
      <motion.span
        initial={{ opacity: 0.4, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.4 }}
        className="font-semibold italic text-[#762F45]"
      >
        Our Future
      </motion.span>
    </div>
  </div>
);

/** Chapter 09 — Sepatu Berpasir footprints + two little hearts */
export const SandyFootprintsAccent: React.FC = () => (
  <div className="my-5 flex items-center gap-4" aria-hidden="true">
    <svg viewBox="0 0 180 34" className="h-8 w-44 text-[#B89874]" fill="currentColor">
      {[
        { cx: 14, cy: 20, rot: -12, d: 0.1 },
        { cx: 36, cy: 11, rot: 8, d: 0.28 },
        { cx: 62, cy: 22, rot: -10, d: 0.46 },
        { cx: 88, cy: 12, rot: 10, d: 0.64 },
        { cx: 114, cy: 21, rot: -8, d: 0.82 },
        { cx: 138, cy: 12, rot: 8, d: 1.0 },
      ].map((step, i) => (
        <motion.g
          key={i}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.65 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: step.d }}
          transform={`translate(${step.cx}, ${step.cy}) rotate(${step.rot})`}
        >
          <ellipse cx="0" cy="0" rx="5.2" ry="3.1" />
          <ellipse cx="-6.5" cy="0.6" rx="2.7" ry="2.2" />
        </motion.g>
      ))}
    </svg>
    <div className="flex items-center gap-1 text-[#762F45]">
      <Heart size={13} className="fill-[#D98C9B] text-[#762F45]" />
      <Heart size={11} className="fill-[#762F45] text-[#762F45] -ml-1 translate-y-1" />
    </div>
  </div>
);

/** Chapter 10 — Two animated hearts gently coming together */
export const TwoHeartsMeetingAccent: React.FC = () => (
  <div className="my-5 flex items-center gap-3" aria-hidden="true">
    <div className="relative flex h-9 w-28 items-center justify-center">
      <motion.div
        initial={{ x: -24, opacity: 0.4 }}
        whileInView={{ x: -4, opacity: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 1.25, ease: [0.16, 1, 0.3, 1] }}
      >
        <Heart size={20} className="fill-[#D98C9B]/75 text-[#762F45]" strokeWidth={1.6} />
      </motion.div>
      <motion.div
        initial={{ x: 24, opacity: 0.4 }}
        whileInView={{ x: 4, opacity: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 1.25, ease: [0.16, 1, 0.3, 1] }}
      >
        <Heart size={20} className="fill-[#762F45] text-[#762F45]" strokeWidth={1.6} />
      </motion.div>
    </div>
    <span className="font-script text-xl text-[#762F45]">Two hearts, one promise</span>
  </div>
);

/** Page-turn transition divider between major acts */
interface PageTurnDividerProps {
  nextActLabel: string;
  teaser: string;
}

export const PageTurnDivider: React.FC<PageTurnDividerProps> = ({ nextActLabel, teaser }) => (
  <div className="relative mx-auto my-12 max-w-3xl px-6 py-10 text-center sm:my-16">
    <motion.div
      initial={{ opacity: 0, rotateY: -22, scale: 0.96 }}
      whileInView={{ opacity: 1, rotateY: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.45 }}
      transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
      style={{ transformOrigin: 'left center', perspective: 900 }}
      className="relative mx-auto overflow-hidden rounded-sm border border-[#D4B896]/40 bg-[#FFFDF9]/85 px-8 py-8 shadow-[0_14px_34px_-22px_rgba(118,47,69,0.22)]"
    >
      {/* Subtle folded page corner */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-7 w-7"
        style={{
          background:
            'linear-gradient(225deg, #FFF8F2 48%, rgba(212,184,150,0.45) 50%, #F7EDE2 52%)',
        }}
      />
      <p className="text-[11px] tracking-[0.24em] text-[#7A5E66]">{nextActLabel}</p>
      <p className="mt-2 font-script text-2xl text-[#762F45] sm:text-3xl">{teaser}</p>
    </motion.div>
  </div>
);
