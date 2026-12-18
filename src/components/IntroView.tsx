import { useEffect, useState, type CSSProperties } from 'react';

interface IntroViewProps {
  onComplete: () => void;
}

const INTRO_DURATION_MS = 4300;
const EXIT_START_MS = 3750;

export function IntroView({ onComplete }: IntroViewProps) {
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const exitTimer = window.setTimeout(() => {
      setIsExiting(true);
    }, EXIT_START_MS);

    const completeTimer = window.setTimeout(() => {
      onComplete();
    }, INTRO_DURATION_MS);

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
        {/* Vanishing gift & rising hearts motion graphic */}
        <div
          className="relative mb-7 flex h-28 w-36 items-center justify-center"
          aria-hidden="true"
        >
          <div className="animate-ambient-breath absolute inset-2 rounded-full bg-[#E11D48]/30 blur-2xl" />

          {/* Rising hearts escaping upwards */}
          <svg
            viewBox="0 0 24 24"
            className="animate-micro-heart absolute top-2 left-5 h-4 w-4 text-[#FDA4AF]"
            style={
              { '--micro-x': '-16px', '--micro-delay': '0.3s' } as CSSProperties
            }
            fill="currentColor"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
          <svg
            viewBox="0 0 24 24"
            className="animate-micro-heart absolute top-1 right-5 h-3.5 w-3.5 text-[#FB7185]"
            style={
              { '--micro-x': '16px', '--micro-delay': '0.9s' } as CSSProperties
            }
            fill="currentColor"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
          <svg
            viewBox="0 0 24 24"
            className="animate-micro-heart absolute top-0 left-1/2 h-3 w-3 -translate-x-1/2 text-[#FFF5F7]"
            style={
              { '--micro-x': '4px', '--micro-delay': '1.5s' } as CSSProperties
            }
            fill="currentColor"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>

          {/* Animated floating gift outline gently fading away */}
          <svg
            viewBox="0 0 96 96"
            className="animate-gift-vanish relative h-24 w-24 drop-shadow-[0_8px_22px_rgba(225,29,72,0.35)]"
            fill="none"
          >
            <path
              d="M48 31C39 31 32 25 33.5 19C35 14 42.5 16 48 31Z"
              fill="#E11D48"
              fillOpacity="0.25"
              stroke="#FDA4AF"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path
              d="M48 31C57 31 64 25 62.5 19C61 14 53.5 16 48 31Z"
              fill="#E11D48"
              fillOpacity="0.25"
              stroke="#FDA4AF"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <rect
              x="20"
              y="31"
              width="56"
              height="11"
              rx="3"
              fill="#261019"
              stroke="#FDA4AF"
              strokeWidth="1.6"
            />
            <rect
              x="25"
              y="42"
              width="46"
              height="36"
              rx="3"
              fill="#E11D48"
              fillOpacity="0.14"
              stroke="#FFF5F7"
              strokeOpacity="0.85"
              strokeWidth="1.6"
            />
            <line
              x1="48"
              y1="31"
              x2="48"
              y2="78"
              stroke="#FDA4AF"
              strokeOpacity="0.7"
              strokeWidth="1.5"
            />
          </svg>
        </div>

        {/* Staggered kinetic headline */}
        <h1
          className="animate-intro-reveal font-serif text-3xl leading-[1.15] font-normal tracking-tight text-balance text-[#FFF5F7] sm:text-5xl"
          style={{ animationDelay: '150ms' }}
        >
          Ωχ! Τα δώρα σου χάθηκαν!
        </h1>

        <p
          className="animate-intro-reveal mt-5 max-w-xl font-serif text-xl leading-relaxed italic text-[#F4C2CE] sm:text-2xl"
          style={{ animationDelay: '750ms' }}
        >
          Πρέπει να λύσεις όλους τους γρίφους για να τα βρεις!
        </p>

        {/* Smooth GPU transition ribbon (zero buttons) */}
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
