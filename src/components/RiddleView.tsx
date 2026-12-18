import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
} from 'react';
import {
  AlertCircle,
  HelpCircle,
  ImageOff,
  KeyRound,
  Unlock,
} from 'lucide-react';
import type { RiddleItem } from '../data/riddles';
import { isCodeValid } from '../utils/riddleMatcher';

interface RiddleViewProps {
  riddle: RiddleItem;
  riddleIndex: number;
  onSolved: () => void;
}

export function RiddleView({
  riddle,
  riddleIndex,
  onSolved,
}: RiddleViewProps) {
  const [codeInput, setCodeInput] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isShaking, setIsShaking] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [imgError, setImgError] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setCodeInput('');
    setErrorMessage(null);
    setShowHint(false);
    setImgError(false);
    if (window.matchMedia?.('(pointer: fine)').matches) {
      inputRef.current?.focus();
    }
  }, [riddle.id]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!codeInput.trim()) {
      setErrorMessage('Γράψε έναν κωδικό.');
      triggerShake();
      inputRef.current?.focus();
      return;
    }

    if (isCodeValid(codeInput, riddle.acceptedCodes)) {
      setErrorMessage(null);
      onSolved();
      return;
    }

    setErrorMessage('Λάθος κωδικός. Δοκίμασε ξανά.');
    triggerShake();
    inputRef.current?.focus();
  };

  const triggerShake = () => {
    setIsShaking(false);
    requestAnimationFrame(() => {
      setIsShaking(true);
    });
  };

  const isInstagramArrow = riddle.variant === 'instagram-arrow';
  const isTikTokRepostCaps = riddle.variant === 'tiktok-repost-caps';
  const isInstagramPersonCircle =
    riddle.variant === 'instagram-person-circle';
  const isPortraitFriendFirstname =
    riddle.variant === 'portrait-friend-firstname';

  return (
    <section className="animate-page-enter flex w-full flex-1 items-center justify-center px-5 py-7 sm:px-12 sm:py-10">
      <div className="flex w-full max-w-3xl flex-col items-center text-center">
        {/* Minimal riddle index */}
        <p className="mb-4 text-xs font-medium tracking-[0.22em] uppercase text-[#FDA4AF] tabular-nums sm:mb-5">
          Γρίφος {String(riddleIndex + 1).padStart(2, '0')}
        </p>

        {/* Portrait + subtle visual cue (friends icon + first name highlighted / surname faded) */}
        {isPortraitFriendFirstname ? (
          <div className="animate-intro-reveal flex flex-col items-center justify-center gap-7 sm:flex-row sm:gap-10">
            {/* Vertical 3:4 portrait frame */}
            <div className="relative flex items-center justify-center">
              <div
                className="animate-ambient-breath absolute -inset-3 rounded-2xl bg-[#E11D48]/25 blur-2xl"
                aria-hidden="true"
              />
              <div className="relative aspect-[3/4] w-36 overflow-hidden rounded-xl border-2 border-rose-200/35 bg-[#12070C] shadow-[0_14px_40px_rgba(225,29,72,0.35)] sm:w-44">
                {!imgError && riddle.imageSrc ? (
                  <img
                    src={riddle.imageSrc}
                    alt={riddle.imageAlt ?? riddle.title}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center text-[#F4C2CE]">
                    <ImageOff
                      className="h-8 w-8 text-[#FDA4AF]"
                      aria-hidden="true"
                    />
                    <span className="text-xs">{riddle.title}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Subtle non-obvious visual cues: friends circle + first-name-only dashes */}
            <div
              className="flex flex-col items-center gap-5 sm:items-start"
              aria-hidden="true"
            >
              {/* Subtle two-friends silhouette emblem */}
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-rose-200/30 bg-[#E11D48]/15">
                  <svg
                    viewBox="0 0 28 24"
                    className="h-6 w-7 text-[#FFF5F7]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="10" cy="8.5" r="3.5" />
                    <path d="M3.5 20c0-3.2 2.9-5.5 6.5-5.5s6.5 2.3 6.5 5.5" />
                    <circle
                      cx="19"
                      cy="9.5"
                      r="2.8"
                      stroke="#FDA4AF"
                    />
                    <path
                      d="M17.5 14.8c2.6.2 5 2 5 5.2"
                      stroke="#FDA4AF"
                    />
                  </svg>
                </div>
                <span className="font-serif text-lg italic text-[#F4C2CE]/75">
                  · · ·
                </span>
              </div>

              {/* First word (7 active dashes) vs skipped second word (faded line) */}
              <div className="flex flex-col items-center gap-3 sm:items-start">
                <div className="flex items-center gap-1.5">
                  {Array.from({ length: 7 }).map((_, idx) => (
                    <span
                      key={idx}
                      className="h-[2.5px] w-4 rounded-full bg-[#FFF5F7] shadow-[0_0_8px_rgba(253,164,175,0.5)]"
                    />
                  ))}
                </div>
                <div className="flex items-center gap-1.5 opacity-25">
                  <span className="h-[2px] w-24 rounded-full bg-[#F4C2CE]" />
                </div>
              </div>
            </div>
          </div>
        ) : isInstagramPersonCircle ? (
          <div className="animate-intro-reveal flex flex-col items-center gap-7">
            <div className="flex items-center justify-center gap-4">
              {/* Instagram logo */}
              <div
                className="flex h-15 w-15 items-center justify-center rounded-2xl border border-rose-200/35 bg-gradient-to-br from-[#E11D48]/35 via-[#FB7185]/20 to-[#F59E0B]/20 shadow-[0_10px_28px_rgba(225,29,72,0.35)]"
                aria-label="Instagram"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-7 w-7 text-[#FFF5F7]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </div>

              <span className="font-serif text-xl text-[#FDA4AF]" aria-hidden="true">
                +
              </span>

              {/* Person head / profile silhouette */}
              <div
                className="flex h-15 w-15 items-center justify-center rounded-2xl border border-rose-200/35 bg-[#E11D48]/20 shadow-[0_10px_28px_rgba(225,29,72,0.3)]"
                aria-label="Όνομα ατόμου"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-7 w-7 text-[#FFF5F7]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="8.5" r="4" />
                  <path d="M5 20c0-3.5 3.1-6 7-6s7 2.5 7 6" />
                </svg>
              </div>
            </div>

            {/* Phrase with hand-drawn white marker circle around "Πάντως" */}
            <h2 className="max-w-2xl font-serif text-2xl leading-[1.6] font-normal text-[#FFF5F7] sm:text-4xl">
              «
              <span className="relative inline-block px-2 py-0.5">
                <span className="relative z-10">Πάντως</span>
                <svg
                  viewBox="0 0 140 62"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute -inset-x-2.5 -inset-y-1.5 z-0 h-[calc(100%+12px)] w-[calc(100%+20px)] overflow-visible"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M22 14 C56 3, 118 5, 130 27 C139 46, 102 57, 62 56 C22 55, 5 42, 10 24 C14 11, 44 7, 84 9"
                    stroke="#FFFFFF"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="animate-hand-circle"
                  />
                </svg>
              </span>
              , σήμερα θα έχει ήλιο έξω»
            </h2>
          </div>
        ) : isTikTokRepostCaps ? (
          <div className="animate-intro-reveal flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8">
            {/* TikTok Repost two-arrows icon */}
            <div
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-rose-200/35 bg-[#E11D48]/20 shadow-[0_10px_28px_rgba(225,29,72,0.35)]"
              aria-label="Repost"
            >
              <svg
                viewBox="0 0 24 24"
                className="animate-heartbeat h-8 w-8 text-[#FFF5F7]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <g transform="rotate(90 12 12)">
                  <path d="M17 2l4 4-4 4" />
                  <path d="M3 11v-1a4 4 0 0 1 4-4h14" />
                  <path d="M7 22l-4-4 4-4" />
                  <path d="M21 13v1a4 4 0 0 1-4 4H3" />
                </g>
              </svg>
            </div>

            <div
              className="hidden h-10 w-px bg-rose-200/20 sm:block"
              aria-hidden="true"
            />

            {/* Aa with capital A circled */}
            <div
              className="flex items-center gap-1 font-serif text-3xl text-[#FFF5F7] sm:text-4xl"
              aria-label="Κεφαλαία γράμματα"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#FDA4AF] bg-[#E11D48]/15 font-serif text-3xl leading-none text-[#FFF5F7]">
                A
              </span>
              <span className="text-[#F4C2CE]">a</span>
            </div>

            <div
              className="hidden h-10 w-px bg-rose-200/20 sm:block"
              aria-hidden="true"
            />

            {/* Date */}
            {riddle.prompt && (
              <span className="font-serif text-3xl tracking-wide text-[#FFF5F7] tabular-nums sm:text-4xl">
                {riddle.prompt}
              </span>
            )}
          </div>
        ) : isInstagramArrow ? (
          /* Variant 2: Instagram icon with arrow pointing to the phrase */
          <div className="animate-intro-reveal flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5">
            {/* Instagram icon badge */}
            <div
              className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-rose-200/35 bg-gradient-to-br from-[#E11D48]/35 via-[#FB7185]/20 to-[#F59E0B]/20 shadow-[0_10px_28px_rgba(225,29,72,0.35)]"
              aria-label="Instagram"
            >
              <svg
                viewBox="0 0 24 24"
                className="animate-heartbeat h-8 w-8 text-[#FFF5F7]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </div>

            {/* Arrow pointing down on mobile */}
            <svg
              viewBox="0 0 28 48"
              className="h-11 w-7 shrink-0 text-[#FDA4AF] sm:hidden"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M14 2V44M14 44L6 35M14 44L22 35"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {/* Arrow pointing right on tablet/desktop */}
            <svg
              viewBox="0 0 64 28"
              className="hidden h-7 w-16 shrink-0 text-[#FDA4AF] sm:block"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2 14H60M60 14L50 6M60 14L50 22"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {/* Target phrase */}
            <h2 className="max-w-md font-serif text-2xl leading-[1.32] font-normal text-balance text-[#FFF5F7] sm:text-left sm:text-3xl">
              «{riddle.prompt}»
            </h2>
          </div>
        ) : riddle.imageSrc ? (
          /* Variant 3: Circular image riddle medallion */
          <div className="animate-intro-reveal relative mb-2 flex items-center justify-center">
            <div
              className="animate-ambient-breath absolute -inset-4 rounded-full bg-[#E11D48]/30 blur-2xl"
              aria-hidden="true"
            />
            <div className="relative h-44 w-44 overflow-hidden rounded-full border-2 border-rose-200/35 bg-[#12070C] shadow-[0_14px_40px_rgba(225,29,72,0.35)] sm:h-56 sm:w-56">
              {!imgError ? (
                <img
                  src={riddle.imageSrc}
                  alt={riddle.imageAlt ?? riddle.title}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full scale-[1.06] object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center text-[#F4C2CE]">
                  <ImageOff
                    className="h-8 w-8 text-[#FDA4AF]"
                    aria-hidden="true"
                  />
                  <span className="text-xs">{riddle.title}</span>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Variant 4: Animated heart-keyhole motion graphic */
          <div
            className="relative mb-5 flex h-24 w-28 items-center justify-center"
            aria-hidden="true"
          >
            <div className="animate-ambient-breath absolute inset-2 rounded-full bg-[#E11D48]/30 blur-xl" />

            <svg
              viewBox="0 0 24 24"
              className="animate-micro-heart absolute top-2 left-4 h-3.5 w-3.5 text-[#FDA4AF]"
              style={
                {
                  '--micro-x': '-10px',
                  '--micro-delay': '0s',
                } as CSSProperties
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
                  '--micro-delay': '-1.2s',
                } as CSSProperties
              }
              fill="currentColor"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>

            <svg
              viewBox="0 0 64 60"
              className="animate-heartbeat relative h-16 w-16 drop-shadow-[0_6px_18px_rgba(225,29,72,0.5)]"
              fill="none"
            >
              <path
                d="M32 53C32 53 10 39.5 10 23.5C10 15.5 16.5 9.5 24.5 9.5C29 9.5 32 11.8 32 14.8C32 11.8 35 9.5 39.5 9.5C47.5 9.5 54 15.5 54 23.5C54 39.5 32 53 32 53Z"
                fill="#E11D48"
                fillOpacity="0.28"
                stroke="#FFF5F7"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <circle cx="32" cy="27" r="3.5" fill="#FFF5F7" />
              <path d="M30.5 30L29.5 37H34.5L33.5 30" fill="#FFF5F7" />
            </svg>
          </div>
        )}

        {/* Default text riddle prompt */}
        {!isInstagramArrow &&
          !isTikTokRepostCaps &&
          !isInstagramPersonCircle &&
          !isPortraitFriendFirstname &&
          riddle.prompt && (
          <h2
            className="animate-intro-reveal mt-3 max-w-xl font-serif text-2xl leading-[1.35] font-normal text-balance text-[#FFF5F7] sm:text-4xl"
            style={{ animationDelay: '60ms' }}
          >
            «{riddle.prompt}»
          </h2>
        )}

        {/* Dates sequence riddle */}
        {riddle.dates && riddle.dates.length > 0 && (
          <div
            className="animate-intro-reveal mt-2 grid w-full max-w-2xl grid-cols-2 gap-x-4 gap-y-2.5 sm:mt-3 sm:grid-cols-4 sm:gap-x-6 sm:gap-y-3"
            style={{ animationDelay: '60ms' }}
          >
            {riddle.dates.map((dateStr, idx) => (
              <span
                key={`${riddle.id}-date-${idx}`}
                className="border-b border-rose-200/15 pb-1.5 font-serif text-base tracking-wide text-[#FFE4E9] tabular-nums sm:pb-2 sm:text-xl"
              >
                {dateStr}
              </span>
            ))}
          </div>
        )}

        {/* Sleek centered code input form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="animate-intro-reveal mt-7 w-full max-w-md sm:mt-9"
          style={{ animationDelay: '160ms' }}
        >
          <div
            className={`flex flex-col gap-3 sm:flex-row sm:items-stretch ${
              isShaking ? 'animate-gentle-shake' : ''
            }`}
            onAnimationEnd={() => setIsShaking(false)}
          >
            <div className="relative flex-1">
              <KeyRound
                className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#FDA4AF]"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                id={`riddle-code-${riddle.id}`}
                aria-label="Κωδικός γρίφου"
                type="text"
                value={codeInput}
                onChange={(e) => {
                  setCodeInput(e.target.value);
                  if (errorMessage) {
                    setErrorMessage(null);
                  }
                }}
                placeholder="Κωδικός..."
                autoComplete="off"
                autoCapitalize="none"
                autoCorrect="off"
                enterKeyHint="go"
                spellCheck={false}
                aria-invalid={Boolean(errorMessage)}
                aria-describedby={
                  errorMessage ? `riddle-error-${riddle.id}` : undefined
                }
                className={`min-h-[50px] w-full rounded-lg border bg-white/[0.07] py-3 pr-4 pl-11 text-base text-[#FFF5F7] placeholder:text-rose-200/45 backdrop-blur-sm transition-all duration-200 focus:bg-white/[0.11] focus-visible:outline-none focus-visible:ring-2 ${
                  errorMessage
                    ? 'border-[#FB7185] focus-visible:ring-[#FB7185]/40'
                    : 'border-rose-200/25 focus-visible:border-[#FDA4AF] focus-visible:ring-[#E11D48]/35 focus-visible:shadow-[0_0_24px_rgba(225,29,72,0.3)]'
                }`}
              />
            </div>

            <button
              type="submit"
              className="inline-flex min-h-[50px] cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#E11D48] px-7 py-3 text-sm font-semibold tracking-wide text-[#FFF5F7] shadow-[0_10px_30px_-8px_rgba(225,29,72,0.65)] transition-all duration-200 hover:bg-[#BE123C] hover:shadow-[0_14px_34px_-6px_rgba(225,29,72,0.8)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDA4AF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#180A10] active:scale-[0.99] whitespace-nowrap shrink-0"
            >
              <Unlock className="h-4 w-4" aria-hidden="true" />
              <span>Άνοιξε</span>
            </button>
          </div>

          {errorMessage && (
            <p
              id={`riddle-error-${riddle.id}`}
              role="alert"
              className="mt-3 flex items-center justify-center gap-2 text-sm font-medium text-[#FDA4AF]"
            >
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{errorMessage}</span>
            </p>
          )}
        </form>

        {/* Minimal optional hint toggle */}
        {riddle.hint && (
          <div className="mt-5 flex flex-col items-center">
            <button
              type="button"
              onClick={() => setShowHint((prev) => !prev)}
              aria-expanded={showHint}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded px-3 py-2 text-xs font-medium text-[#F4C2CE]/75 transition-colors hover:text-[#FFF5F7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDA4AF] whitespace-nowrap shrink-0"
            >
              <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{showHint ? 'Απόκρυψη' : 'Βοήθεια'}</span>
            </button>

            {showHint && (
              <p className="mt-2 rounded-lg border border-rose-200/20 bg-[#261019]/85 px-4 py-2 text-xs text-[#F4C2CE] sm:text-sm">
                {riddle.hint}
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
