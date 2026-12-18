import type { CSSProperties } from 'react';

interface FloatingHeartConfig {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  sway: string;
  opacity: number;
  filled: boolean;
}

const FLOATING_HEARTS: FloatingHeartConfig[] = [
  { id: 1, left: '6%', size: 18, duration: '13s', delay: '-2s', sway: '22px', opacity: 0.28, filled: true },
  { id: 2, left: '12%', size: 28, duration: '17s', delay: '-9s', sway: '-18px', opacity: 0.16, filled: false },
  { id: 3, left: '19%', size: 14, duration: '11s', delay: '-5s', sway: '16px', opacity: 0.34, filled: true },
  { id: 4, left: '26%', size: 22, duration: '15s', delay: '-12s', sway: '-24px', opacity: 0.2, filled: false },
  { id: 5, left: '34%', size: 16, duration: '12s', delay: '-1s', sway: '14px', opacity: 0.24, filled: true },
  { id: 6, left: '42%', size: 24, duration: '18s', delay: '-7s', sway: '-16px', opacity: 0.14, filled: false },
  { id: 7, left: '53%', size: 15, duration: '13.5s', delay: '-10s', sway: '20px', opacity: 0.22, filled: true },
  { id: 8, left: '62%', size: 26, duration: '16s', delay: '-4s', sway: '-20px', opacity: 0.16, filled: false },
  { id: 9, left: '70%', size: 16, duration: '11.5s', delay: '-8s', sway: '18px', opacity: 0.32, filled: true },
  { id: 10, left: '78%', size: 30, duration: '19s', delay: '-14s', sway: '-22px', opacity: 0.18, filled: false },
  { id: 11, left: '85%', size: 19, duration: '12.5s', delay: '-3s', sway: '15px', opacity: 0.3, filled: true },
  { id: 12, left: '92%', size: 14, duration: '10.5s', delay: '-6s', sway: '-14px', opacity: 0.36, filled: true },
  { id: 13, left: '48%', size: 20, duration: '14.5s', delay: '-13s', sway: '24px', opacity: 0.18, filled: false },
  { id: 14, left: '9%', size: 24, duration: '15.5s', delay: '-15s', sway: '18px', opacity: 0.22, filled: true },
  { id: 15, left: '88%', size: 24, duration: '16.5s', delay: '-11s', sway: '-18px', opacity: 0.22, filled: false },
];

const CELEBRATION_HEARTS: FloatingHeartConfig[] = [
  { id: 101, left: '15%', size: 22, duration: '7.5s', delay: '-0.5s', sway: '28px', opacity: 0.45, filled: true },
  { id: 102, left: '30%', size: 18, duration: '6.8s', delay: '-2.1s', sway: '-22px', opacity: 0.42, filled: true },
  { id: 103, left: '46%', size: 26, duration: '8s', delay: '-1.2s', sway: '20px', opacity: 0.38, filled: false },
  { id: 104, left: '64%', size: 20, duration: '7.2s', delay: '-3.4s', sway: '-26px', opacity: 0.45, filled: true },
  { id: 105, left: '80%', size: 24, duration: '7.8s', delay: '-0.9s', sway: '22px', opacity: 0.4, filled: true },
];

interface HeartMotionLayerProps {
  celebrate?: boolean;
}

export function HeartMotionLayer({ celebrate = false }: HeartMotionLayerProps) {
  const hearts = celebrate
    ? [...FLOATING_HEARTS, ...CELEBRATION_HEARTS]
    : FLOATING_HEARTS;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Soft breathing romantic aura blobs */}
      <div className="animate-ambient-breath absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-[#E11D48]/14 blur-3xl" />
      <div
        className="animate-ambient-breath absolute right-1/5 -bottom-24 h-[26rem] w-[26rem] rounded-full bg-[#BE123C]/16 blur-3xl"
        style={{ animationDelay: '-4s' }}
      />

      {/* Rising SVG hearts across full viewport */}
      {hearts.map((heart) => {
        const style = {
          left: heart.left,
          '--heart-duration': heart.duration,
          '--heart-delay': heart.delay,
          '--heart-sway': heart.sway,
          '--heart-opacity': heart.opacity,
        } as CSSProperties;

        return (
          <svg
            key={heart.id}
            viewBox="0 0 24 24"
            width={heart.size}
            height={heart.size}
            style={style}
            className="animate-heart-float absolute top-0 text-[#FB7185]"
            fill={heart.filled ? 'currentColor' : 'none'}
          >
            <path
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
              stroke={heart.filled ? 'none' : 'currentColor'}
              strokeWidth={heart.filled ? 0 : 1.5}
            />
          </svg>
        );
      })}
    </div>
  );
}
