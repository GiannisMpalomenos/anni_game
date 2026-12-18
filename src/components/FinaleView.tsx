import type { CSSProperties } from 'react';
import { RotateCcw } from 'lucide-react';
import { SITE_CONFIG } from '../data/riddles';

interface FinaleViewProps {
  onRestart: () => void;
}

export function FinaleView({ onRestart }: FinaleViewProps) {
  return (
    <section className="animate-page-enter flex w-full flex-1 flex-col items-center justify-center px-5 py-8 text-center sm:px-12 sm:py-10">
      {/* Lively animated two-gifts & beating heart motion graphic */}
      <div
        className="relative mb-7 flex h-28 w-40 items-center justify-center"
        aria-hidden="true"
      >
        <div className="animate-ambient-breath absolute inset-1 rounded-full bg-[#E11D48]/35 blur-2xl" />

        <svg
          viewBox="0 0 24 24"
          className="animate-micro-heart absolute top-2 left-4 h-3.5 w-3.5 text-[#FDA4AF]"
          style={
            { '--micro-x': '-14px', '--micro-delay': '0s' } as CSSProperties
          }
          fill="currentColor"
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
        <svg
          viewBox="0 0 24 24"
          className="animate-micro-heart absolute top-1 right-4 h-3.5 w-3.5 text-[#FB7185]"
          style={
            { '--micro-x': '14px', '--micro-delay': '-1.1s' } as CSSProperties
          }
          fill="currentColor"
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>

        {/* Two delicate gifts connected by a glowing heart */}
        <svg
          viewBox="0 0 128 84"
          className="animate-heartbeat relative h-24 w-36 drop-shadow-[0_10px_28px_rgba(225,29,72,0.5)]"
          fill="none"
        >
          {/* Left gift */}
          <path
            d="M32 34C26 34 21 30 22 26C23 22 28 23 32 34Z"
            fill="#E11D48"
            fillOpacity="0.25"
            stroke="#FDA4AF"
            strokeWidth="1.5"
          />
          <path
            d="M32 34C38 34 43 30 42 26C41 22 36 23 32 34Z"
            fill="#E11D48"
            fillOpacity="0.25"
            stroke="#FDA4AF"
            strokeWidth="1.5"
          />
          <rect
            x="14"
            y="34"
            width="36"
            height="8"
            rx="2.5"
            fill="#261019"
            stroke="#FDA4AF"
            strokeWidth="1.5"
          />
          <rect
            x="17"
            y="42"
            width="30"
            height="28"
            rx="2.5"
            fill="#E11D48"
            fillOpacity="0.18"
            stroke="#FFF5F7"
            strokeWidth="1.5"
          />
          <line
            x1="32"
            y1="34"
            x2="32"
            y2="70"
            stroke="#FDA4AF"
            strokeWidth="1.4"
          />

          {/* Right gift */}
          <path
            d="M96 34C90 34 85 30 86 26C87 22 92 23 96 34Z"
            fill="#E11D48"
            fillOpacity="0.25"
            stroke="#FDA4AF"
            strokeWidth="1.5"
          />
          <path
            d="M96 34C102 34 107 30 106 26C105 22 100 23 96 34Z"
            fill="#E11D48"
            fillOpacity="0.25"
            stroke="#FDA4AF"
            strokeWidth="1.5"
          />
          <rect
            x="78"
            y="34"
            width="36"
            height="8"
            rx="2.5"
            fill="#261019"
            stroke="#FDA4AF"
            strokeWidth="1.5"
          />
          <rect
            x="81"
            y="42"
            width="30"
            height="28"
            rx="2.5"
            fill="#E11D48"
            fillOpacity="0.18"
            stroke="#FFF5F7"
            strokeWidth="1.5"
          />
          <line
            x1="96"
            y1="34"
            x2="96"
            y2="70"
            stroke="#FDA4AF"
            strokeWidth="1.4"
          />

          {/* Center floating heart between the two gifts */}
          <path
            d="M64 38C64 38 54 31.5 54 24.5C54 20.5 57.2 17.5 61 17.5C62.8 17.5 64 18.5 64 19.8C64 18.5 65.2 17.5 67 17.5C70.8 17.5 74 20.5 74 24.5C74 31.5 64 38 64 38Z"
            fill="#FB7185"
            stroke="#FFF5F7"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <h2 className="animate-intro-reveal max-w-2xl font-serif text-3xl leading-[1.2] font-normal text-balance text-[#FFF5F7] sm:text-5xl">
        {SITE_CONFIG.finaleTitle}
      </h2>

      <div
        className="mx-auto my-6 h-px w-24 bg-gradient-to-r from-transparent via-[#FDA4AF]/60 to-transparent"
        aria-hidden="true"
      />

      <p
        className="animate-intro-reveal inline-flex items-center gap-2.5 font-serif text-2xl italic text-[#F4C2CE] sm:text-3xl"
        style={{ animationDelay: '180ms' }}
      >
        <span>{SITE_CONFIG.finaleMessage}</span>
        <svg
          viewBox="0 0 24 24"
          className="animate-heartbeat h-6 w-6 text-[#FB7185]"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      </p>

      <div className="mt-10 flex w-full justify-center">
        <button
          type="button"
          onClick={onRestart}
          className="inline-flex min-h-[50px] w-full max-w-xs cursor-pointer items-center justify-center gap-2 rounded-lg border border-rose-200/25 bg-white/[0.06] px-7 py-3.5 text-sm font-medium text-[#FFF5F7] backdrop-blur-sm transition-colors hover:border-rose-200/50 hover:bg-white/[0.12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDA4AF] whitespace-nowrap shrink-0 sm:w-auto sm:max-w-none"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>Ξανά από την αρχή</span>
        </button>
      </div>
    </section>
  );
}
