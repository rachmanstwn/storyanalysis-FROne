import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles } from 'lucide-react';

interface OpeningEnvelopeProps {
  onOpenComplete: () => void;
  onStartMusic: () => void;
}

const BURST_PARTICLES = Array.from({ length: 18 }, (_, i) => {
  const angle = (i / 18) * Math.PI * 2 + (i % 3) * 0.14;
  const dist = 90 + (i % 4) * 38;
  return {
    id: i,
    dx: Math.cos(angle) * dist,
    dy: Math.sin(angle) * dist - 40,
    isHeart: i % 2 === 0,
    delay: (i % 5) * 0.05,
    size: 10 + (i % 4) * 4,
  };
});

export const OpeningEnvelope: React.FC<OpeningEnvelopeProps> = ({
  onOpenComplete,
  onStartMusic,
}) => {
  const [stage, setStage] = useState<'sealed' | 'opening' | 'fading'>('sealed');

  const handleOpen = () => {
    if (stage !== 'sealed') return;
    setStage('opening');
    onStartMusic();

    window.setTimeout(() => {
      setStage('fading');
    }, 1150);

    window.setTimeout(() => {
      onOpenComplete();
    }, 1750);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: stage === 'fading' ? 0 : 1 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden px-6 paper-grain"
        role="dialog"
        aria-modal="true"
        aria-label="Birthday love letter envelope"
      >
        {/* Soft warm dreamy glow behind envelope */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(252, 228, 236, 0.65) 0%, rgba(212, 184, 150, 0.16) 38%, rgba(255, 248, 242, 0) 72%)',
          }}
        />

        {/* Delicate floating ambient sparkles */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {[
            { top: '14%', left: '18%', dur: '3.4s', delay: '0s' },
            { top: '22%', right: '20%', dur: '4.1s', delay: '0.6s' },
            { bottom: '20%', left: '22%', dur: '3.8s', delay: '1.1s' },
            { bottom: '18%', right: '18%', dur: '3.2s', delay: '0.4s' },
            { top: '48%', left: '10%', dur: '4.5s', delay: '0.9s' },
            { top: '44%', right: '11%', dur: '3.9s', delay: '1.5s' },
          ].map((pos, idx) => (
            <Sparkles
              key={idx}
              className="absolute text-[#D4B896]/60 animate-twinkle"
              size={14 + (idx % 2) * 4}
              style={
                {
                  top: pos.top,
                  left: pos.left,
                  right: pos.right,
                  bottom: pos.bottom,
                  '--twinkle-duration': pos.dur,
                  '--twinkle-delay': pos.delay,
                } as React.CSSProperties
              }
            />
          ))}
        </div>

        <div className="relative z-10 flex w-full max-w-lg flex-col items-center text-center">
          {/* Editorial intro line */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="font-serif text-lg italic tracking-wide text-[#7A5E66] sm:text-xl"
          >
            For the woman who changed the way I dream.
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.3 }}
            className="mt-2 font-script text-4xl font-semibold text-[#762F45] sm:text-5xl md:text-6xl"
          >
            Happy Birthday, Beib.
          </motion.h1>

          {/* Animated Romantic Envelope */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative my-10 w-full max-w-[340px] sm:max-w-[380px]"
          >
            {/* Heart & sparkle burst on open */}
            {stage !== 'sealed' && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 z-30 -translate-x-1/2 -translate-y-1/2"
              >
                {BURST_PARTICLES.map((p) => (
                  <span
                    key={p.id}
                    className="absolute animate-sparkle-burst"
                    style={
                      {
                        '--dx': `${p.dx}px`,
                        '--dy': `${p.dy}px`,
                        animationDelay: `${p.delay}s`,
                      } as React.CSSProperties
                    }
                  >
                    {p.isHeart ? (
                      <Heart
                        size={p.size}
                        className="fill-[#D98C9B] text-[#762F45]"
                        strokeWidth={1.5}
                      />
                    ) : (
                      <Sparkles size={p.size} className="text-[#D4B896]" />
                    )}
                  </span>
                ))}
              </div>
            )}

            {/* Envelope outer interactive button */}
            <button
              type="button"
              onClick={handleOpen}
              aria-label="Open My Love Letter"
              className="group relative block w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#762F45] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FFF8F2]"
            >
              <div className="relative mx-auto aspect-[1.48/1] w-full [perspective:1200px]">
                {/* Envelope Back Body */}
                <div
                  className="absolute inset-0 rounded-md border border-[#D4B896]/55 bg-[#FBF2E9] shadow-[0_24px_60px_-20px_rgba(118,47,69,0.22)] transition-transform duration-500 group-hover:-translate-y-1"
                />

                {/* Inner Letter Card sliding out on open */}
                <motion.div
                  initial={{ y: 0, opacity: 0.95 }}
                  animate={
                    stage !== 'sealed'
                      ? { y: -76, opacity: 1 }
                      : { y: 0, opacity: 0.95 }
                  }
                  transition={{ duration: 0.85, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-x-4 bottom-3 top-3 z-10 flex flex-col items-center justify-center rounded-sm border border-[#D4B896]/40 bg-[#FFFDF9] px-5 py-4 text-center shadow-sm"
                >
                  <span className="font-serif text-[11px] tracking-[0.22em] text-[#7A5E66]/80">
                    TO FENNY, WITH ALL MY LOVE
                  </span>
                  <span className="mt-2 font-script text-2xl text-[#762F45]">
                    Our Story Awaits...
                  </span>
                  <div className="mt-2.5 h-px w-14 bg-[#D4B896]/60" />
                </motion.div>

                {/* Front Side Flaps (Left, Right, Bottom) */}
                <svg
                  viewBox="0 0 380 256"
                  className="pointer-events-none absolute inset-0 z-20 h-full w-full"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  {/* Left fold */}
                  <polygon
                    points="0,0 190,136 0,256"
                    fill="#F8ECE1"
                    stroke="#E5D1BD"
                    strokeWidth="0.8"
                  />
                  {/* Right fold */}
                  <polygon
                    points="380,0 190,136 380,256"
                    fill="#F6E8DC"
                    stroke="#E5D1BD"
                    strokeWidth="0.8"
                  />
                  {/* Bottom fold */}
                  <polygon
                    points="0,256 190,118 380,256"
                    fill="#FFFDF9"
                    stroke="#E5D1BD"
                    strokeWidth="0.9"
                  />
                </svg>

                {/* Top Flap (animates upward in 3D) */}
                <motion.div
                  initial={{ rotateX: 0 }}
                  animate={stage !== 'sealed' ? { rotateX: 175 } : { rotateX: 0 }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  style={{ transformOrigin: 'top center' }}
                  className="pointer-events-none absolute inset-x-0 top-0 z-30 h-[56%]"
                >
                  <svg
                    viewBox="0 0 380 145"
                    className="h-full w-full drop-shadow-[0_6px_8px_rgba(118,47,69,0.08)]"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <polygon
                      points="0,0 190,138 380,0"
                      fill="#FFF8F2"
                      stroke="#DFC7B0"
                      strokeWidth="1"
                    />
                  </svg>
                </motion.div>

                {/* Deep Burgundy Wax Seal */}
                <motion.div
                  animate={
                    stage !== 'sealed'
                      ? { scale: 0.5, opacity: 0, y: -12 }
                      : { scale: 1, opacity: 1, y: 0 }
                  }
                  transition={{ duration: 0.35 }}
                  className="pointer-events-none absolute left-1/2 top-[51%] z-40 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#D4B896]/70 bg-[#762F45] shadow-[0_8px_20px_rgba(118,47,69,0.38)] transition-transform duration-300 group-hover:scale-105"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4B896]/40">
                    <Heart
                      size={18}
                      className="fill-[#FCE4EC] text-[#FCE4EC] animate-gentle-pulse"
                    />
                  </div>
                </motion.div>
              </div>
            </button>
          </motion.div>

          {/* Primary Open Button */}
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.6 }}
            onClick={handleOpen}
            disabled={stage !== 'sealed'}
            className="group inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-full border border-[#762F45] bg-[#762F45] px-8 py-3.5 text-sm font-medium tracking-wide text-[#FFF8F2] shadow-[0_12px_30px_-10px_rgba(118,47,69,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#5B2133] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#762F45] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FFF8F2] disabled:opacity-75 whitespace-nowrap"
          >
            <span>Open My Love Letter</span>
            <Heart
              size={15}
              className="fill-[#FCE4EC] text-[#FCE4EC] animate-gentle-pulse transition-transform duration-300 group-hover:scale-125"
            />
          </motion.button>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.8 }}
            className="mt-4 text-xs tracking-wide text-[#7A5E66]/75"
          >
            Tap to unfold with soft piano music
          </motion.p>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
