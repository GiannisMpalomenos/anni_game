import { useCallback, useState } from 'react';
import { CoverView } from './components/CoverView';
import { FinaleTransitionView } from './components/FinaleTransitionView';
import { FinaleView } from './components/FinaleView';
import { HeartMotionLayer } from './components/HeartMotionLayer';
import { IntroView } from './components/IntroView';
import { RiddleView } from './components/RiddleView';
import { UnlockedView } from './components/UnlockedView';
import { RIDDLES } from './data/riddles';
import { playUnlockChime } from './utils/riddleMatcher';

type GameStage =
  | 'intro'
  | 'cover'
  | 'riddle'
  | 'unlocked'
  | 'finale-transition'
  | 'complete';

export default function App() {
  const [stage, setStage] = useState<GameStage>('intro');
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  const activeRiddle = RIDDLES[currentIndex] ?? RIDDLES[0];
  const hasNextRiddle = currentIndex < RIDDLES.length - 1;

  const handleIntroComplete = useCallback(() => {
    setStage('cover');
  }, []);

  const handleFinaleTransitionComplete = useCallback(() => {
    setStage('complete');
  }, []);

  const handleStartFromBeginning = () => {
    setCurrentIndex(0);
    setStage('riddle');
  };

  const handleSolved = () => {
    playUnlockChime();
    setStage('unlocked');
  };

  const handleNext = () => {
    if (hasNextRiddle) {
      setCurrentIndex((prev) => prev + 1);
      setStage('riddle');
    } else {
      setStage('finale-transition');
    }
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setStage('cover');
  };

  return (
    <div className="romantic-backdrop safe-area-shell relative flex min-h-[100dvh] w-full flex-col overflow-x-hidden">
      <HeartMotionLayer
        celebrate={
          stage === 'unlocked' ||
          stage === 'finale-transition' ||
          stage === 'complete'
        }
      />

      {/* Full-screen main stage */}
      <main className="relative z-10 flex w-full flex-1 flex-col">
        {stage === 'intro' && <IntroView onComplete={handleIntroComplete} />}

        {stage === 'cover' && <CoverView onStart={handleStartFromBeginning} />}

        {stage === 'riddle' && activeRiddle && (
          <RiddleView
            riddle={activeRiddle}
            riddleIndex={currentIndex}
            onSolved={handleSolved}
          />
        )}

        {stage === 'unlocked' && activeRiddle && (
          <UnlockedView
            riddle={activeRiddle}
            hasNextRiddle={hasNextRiddle}
            onNext={handleNext}
            onReviewRiddle={() => setStage('riddle')}
          />
        )}

        {stage === 'finale-transition' && (
          <FinaleTransitionView onComplete={handleFinaleTransitionComplete} />
        )}

        {stage === 'complete' && <FinaleView onRestart={handleReset} />}
      </main>
    </div>
  );
}
