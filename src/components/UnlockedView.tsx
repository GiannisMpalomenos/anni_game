import type { CSSProperties } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import type { RiddleItem } from '../data/riddles';

interface UnlockedViewProps {
  riddle: RiddleItem;
  hasNextRiddle: boolean;
  onNext: () => void;
  onReviewRiddle: () => void;
}

export function UnlockedView({
  riddle,
  hasNextRiddle,
  onNext,
  onReviewRiddle,
}: UnlockedViewProps) {
  return (
    <section className="animate-page-enter flex w-full flex-1 items-center justify-center px-5 py-8 sm:px-12 sm:py-10">
      <div className="flex w-full max-w-2xl flex-col items-center text-center">
        {/* Animated celebration heart emblem */}
        <div
          className="relative mb-6 flex h-28 w-28 items-center justify-center"
          aria-hidden="true"
        >
          <div className="animate-ambient-breath absolute inset-0 rounded-full bg-[#E11D48]/30 blur-xl" />

          <svg
            viewBox="0 0 24 24"
            className="animate-micro-heart absolute top-1 left-3 h-4 w-4 text-[#FDA4AF]"
            style={
              { '--micro-x': '-12px', '--micro-delay': '0s' } as CSSProperties
            }
            fill="currentColor"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
          <svg
            viewBox="0 0 24 24"
            className="animate-micro-heart absolute top-2 right-2 h-3.5 w-3.5 text-[#FB7185]"
            style={
              {
                '--micro-x': '14px',
                '--micro-delay': '-1.3s',
              } as CSSProperties
            }
            fill="currentColor"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>

          <svg
            viewBox="0 0 64 64"
            className="animate-heartbeat relative h-20 w-20 drop-shadow-[0_8px_22px_rgba(225,29,72,0.5)]"
            fill="none"
          >
            <path
              d="M32 54C32 54 10 40.5 10 24C10 15.5 16.8 9 24.8 9C29.4 9 33.4 11.2 32 14.5C30.6 11.2 34.6 9 39.2 9C47.2 9 54 15.5 54 24C54 40.5 32 54 32 54Z"
              fill="#E11D48"
              fillOpacity="0.35"
              stroke="#FFF5F7"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M24 31L29.5 36.5L41 25"
              stroke="#FFF5F7"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div className="flex items-center gap-2 text-xs font-medium tracking-[0.16em] uppercase text-[#FDA4AF]">
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Ο κωδικός επιβεβαιώθηκε · {riddle.chapterLabel}</span>
        </div>

        <h2 className="font-serif mt-4 text-3xl leading-tight font-normal text-balance text-[#FFF5F7] sm:text-4xl">
          {riddle.successTitle}
        </h2>

        <p className="mt-4 max-w-lg text-base leading-relaxed text-[#F4C2CE] sm:text-lg">
          {riddle.successMessage}
        </p>

        <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <button
            type="button"
            onClick={onNext}
            className="inline-flex min-h-[50px] w-full max-w-xs cursor-pointer items-center justify-center gap-2.5 rounded-lg bg-[#E11D48] px-8 py-3.5 text-sm font-semibold tracking-wide text-[#FFF5F7] shadow-[0_10px_30px_-8px_rgba(225,29,72,0.65)] transition-all duration-200 hover:bg-[#BE123C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDA4AF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#180A10] whitespace-nowrap shrink-0 sm:w-auto sm:max-w-none"
          >
            <span>
              {hasNextRiddle ? 'Επόμενος Γρίφος' : 'Τελική Σελίδα'}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onReviewRiddle}
            className="inline-flex min-h-[50px] w-full max-w-xs cursor-pointer items-center justify-center gap-2 rounded-lg border border-rose-200/25 bg-white/[0.05] px-6 py-3.5 text-sm font-medium text-[#F4C2CE] backdrop-blur-sm transition-colors hover:border-rose-200/50 hover:text-[#FFF5F7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDA4AF] whitespace-nowrap shrink-0 sm:w-auto sm:max-w-none"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Πίσω στον γρίφο</span>
          </button>
        </div>
      </div>
    </section>
  );
}
