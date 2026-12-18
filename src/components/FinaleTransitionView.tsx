import { useEffect, useState, type CSSProperties } from 'react';

interface FinaleTransitionViewProps {
  onComplete: () => void;
}

const TRANSITION_DURATION_MS = 4300;
const EXIT_START_MS = 3750;

export function FinaleTransitionView({
  onComplete,
}: FinaleTransitionViewProps) {
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const exitTimer = window.setTimeout(() => {
      setIsExiting(true);
    }, EXIT_START_MS);

    const completeTimer = window.setTimeout(() => {
      onComplete();
    }, TRANSITION_DURATION_MS);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <section
      className={`flex w-full flex-1 items-center justify-center px-6 py-10 sm:px-12 ${
        isExiting ? 'animate-intro-exit' : ''
      }`}
      aria-live="polite"
    >
      <div className="flex w-full max-w-2xl flex-col items-center text-center">
        {/* Animated celebration hearts & sparks motion graphic */}
        <div
          className="relative mb-7 flex h-28 w-36 items-center justify-center"
          aria-hidden="true"
        >
          <div className="animate-ambient-breath absolute inset-1 rounded-full bg-[#E11D48]/35 blur-2xl" />

          <svg
            viewBox="0 0 24 24"
            className="animate-micro-heart absolute top-2 left-4 h-4 w-4 text-[#FDA4AF]"
            style={
              { '--micro-x': '-16px', '--micro-delay': '0s' } as CSSProperties
            }
            fill="currentColor"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
          <svg
            viewBox="0 0 24 24"
            className="animate-micro-heart absolute top-1 right-4 h-4 w-4 text-[#FB7185]"
            style={
              {
                '--micro-x': '16px',
                '--micro-delay': '-0.9s',
              } as CSSProperties
            }
            fill="currentColor"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
          <svg
            viewBox="0 0 24 24"
            className="animate-micro-heart absolute top-0 left-1/2 h-3.5 w-3.5 -translate-x-1/2 text-[#FFF5F7]"
            style={
              {
                '--micro-x': '2px',
                '--micro-delay': '-1.8s',
              } as CSSProperties
            }
            fill="currentColor"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>

          {/* Radiant double heart + sparkle burst */}
          <svg
            viewBox="0 0 84 72"
            className="animate-heartbeat relative h-20 w-24 drop-shadow-[0_10px_28px_rgba(225,29,72,0.55)]"
            fill="none"
          >
            <path
              d="M42 62C42 62 14 44.5 14 25C14 14.8 22 7 32 7C37.6 7 40.5 9.8 42 13.5C43.5 9.8 46.4 7 52 7C62 7 70 14.8 70 25C70 44.5 42 62 42 62Z"
              fill="#E11D48"
              fillOpacity="0.35"
              stroke="#FFF5F7"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            {/* 4-point star spark left & right */}
            <path
              d="M8 15L9.5 19.5L14 21L9.5 22.5L8 27L6.5 22.5L2 21L6.5 19.5L8 15Z"
              fill="#FDA4AF"
            />
            <path
              d="M76 15L77.5 19.5L82 21L77.5 22.5L76 27L74.5 22.5L70 21L74.5 19.5L76 15Z"
              fill="#FFF5F7"
            />
          </svg>
        </div>

        {/* Staggered celebratory copy */}
        <h1
          className="animate-intro-reveal font-serif text-3xl leading-[1.15] font-normal tracking-tight text-balance text-[#FFF5F7] sm:text-5xl"
          style={{ animationDelay: '120ms' }}
        >
          Τα κατάφερες!
        </h1>

        <p
          className="animate-intro-reveal mt-5 inline-flex flex-wrap items-center justify-center gap-2.5 font-serif text-xl leading-relaxed italic text-[#F4C2CE] sm:text-3xl"
          style={{ animationDelay: '700ms' }}
        >
          <span>Ήξερα ότι είσαι πανέξυπνη</span>
          <svg
            viewBox="0 0 24 24"
            className="animate-heartbeat inline-block h-6 w-6 text-[#FB7185]"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </p>

        {/* Smooth GPU transition ribbon */}
        <div
          className="mt-10 h-[2px] w-48 overflow-hidden rounded-full bg-rose-200/15"
          aria-hidden="true"
        >
          <div className="animate-ribbon-sweep h-full w-full bg-gradient-to-r from-[#E11D48] via-[#FB7185] to-[#FFF5F7]" />
        </div>
      </div>
    </section>
  );
}
