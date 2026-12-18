import type { CSSProperties } from 'react';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/riddles';

interface CoverViewProps {
  onStart: () => void;
}

export function CoverView({ onStart }: CoverViewProps) {
  return (
    <section className="animate-page-enter flex w-full flex-1 items-center justify-center px-5 py-8 sm:px-12 sm:py-10">
      <div className="flex w-full max-w-3xl flex-col items-center text-center">
        {/* Animated double-heart motion graphic */}
        <div
          className="relative mb-6 flex h-24 w-28 items-center justify-center"
          aria-hidden="true"
        >
          {/* Soft glow behind hearts */}
          <div className="animate-ambient-breath absolute inset-2 rounded-full bg-[#E11D48]/30 blur-xl" />

          {/* Rising micro-hearts */}
          <svg
            viewBox="0 0 24 24"
            className="animate-micro-heart absolute top-2 left-4 h-3.5 w-3.5 text-[#FDA4AF]"
            style={
              { '--micro-x': '-10px', '--micro-delay': '0s' } as CSSProperties
            }
            fill="currentColor"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
          <svg
            viewBox="0 0 24 24"
            className="animate-micro-heart absolute top-1 right-4 h-3 w-3 text-[#FB7185]"
            style={
              {
                '--micro-x': '12px',
                '--micro-delay': '-1.1s',
              } as CSSProperties
            }
            fill="currentColor"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
          <svg
            viewBox="0 0 24 24"
            className="animate-micro-heart absolute top-4 left-1/2 h-2.5 w-2.5 -translate-x-1/2 text-[#FFF5F7]"
            style={
              {
                '--micro-x': '4px',
                '--micro-delay': '-2.2s',
              } as CSSProperties
            }
            fill="currentColor"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>

          {/* Main beating double-heart */}
          <svg
            viewBox="0 0 64 56"
            className="animate-heartbeat relative h-16 w-16 drop-shadow-[0_6px_18px_rgba(225,29,72,0.45)]"
            fill="none"
          >
            <path
              d="M37 46C37 46 56 34.5 56 21C56 13.8 50.4 8.5 43.8 8.5C39.8 8.5 36.5 10.6 34.8 13.6"
              stroke="#FDA4AF"
              strokeOpacity="0.7"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M27 48C27 48 8 36 8 22C8 14.5 13.8 9 20.8 9C24.8 9 28.2 11 30 14C31.8 11 35.2 9 39.2 9C46.2 9 52 14.5 52 22C52 36 33 48 33 48"
              fill="#E11D48"
              fillOpacity="0.28"
              stroke="#FFF5F7"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <h1 className="font-serif text-3xl leading-[1.18] font-normal tracking-tight text-balance text-[#FFF5F7] sm:text-4xl lg:text-[3.1rem]">
          {SITE_CONFIG.coverTitle}
        </h1>

        {SITE_CONFIG.coverDescription && (
          <>
            <div
              className="my-6 h-px w-24 bg-gradient-to-r from-transparent via-[#FDA4AF]/60 to-transparent"
              aria-hidden="true"
            />
            <p className="max-w-xl text-base leading-relaxed text-[#F4C2CE] sm:text-lg">
              {SITE_CONFIG.coverDescription}
            </p>
          </>
        )}

        <div className="mt-8 flex w-full flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onStart}
            className="group inline-flex min-h-[50px] w-full max-w-xs cursor-pointer items-center justify-center gap-3 rounded-lg bg-[#E11D48] px-9 py-3.5 text-base font-semibold tracking-wide text-[#FFF5F7] shadow-[0_10px_30px_-8px_rgba(225,29,72,0.65)] transition-all duration-200 hover:bg-[#BE123C] hover:shadow-[0_14px_34px_-6px_rgba(225,29,72,0.8)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDA4AF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#180A10] active:scale-[0.99] whitespace-nowrap shrink-0 sm:w-auto sm:max-w-none"
          >
            <span>{SITE_CONFIG.startButtonLabel}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
