import React from 'react';
import { Heart } from 'lucide-react';

const AMBIENT_HEARTS = [
  { id: 1, left: '6%', size: 13, duration: '21s', delay: '0s', drift: '22px', opacity: 0.16 },
  { id: 2, left: '16%', size: 10, duration: '25s', delay: '4s', drift: '-18px', opacity: 0.13 },
  { id: 3, left: '28%', size: 16, duration: '19s', delay: '8s', drift: '26px', opacity: 0.14 },
  { id: 4, left: '42%', size: 11, duration: '24s', delay: '2s', drift: '-22px', opacity: 0.12 },
  { id: 5, left: '57%', size: 14, duration: '22s', delay: '11s', drift: '18px', opacity: 0.15 },
  { id: 6, left: '71%', size: 12, duration: '26s', delay: '6s', drift: '-24px', opacity: 0.13 },
  { id: 7, left: '84%', size: 15, duration: '20s', delay: '13s', drift: '20px', opacity: 0.16 },
  { id: 8, left: '92%', size: 10, duration: '23s', delay: '9s', drift: '-15px', opacity: 0.12 },
];

export const FloatingHearts: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {AMBIENT_HEARTS.map((heart) => (
        <span
          key={heart.id}
          className="animate-float-heart absolute -bottom-10"
          style={
            {
              left: heart.left,
              '--heart-duration': heart.duration,
              '--heart-delay': heart.delay,
              '--heart-drift': heart.drift,
              '--heart-opacity': heart.opacity,
            } as React.CSSProperties
          }
        >
          <Heart
            size={heart.size}
            className="fill-[#D98C9B] text-[#762F45]/60"
            strokeWidth={1.4}
          />
        </span>
      ))}
    </div>
  );
};
