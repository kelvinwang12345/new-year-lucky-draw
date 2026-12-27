import { useState } from 'react';
import type { WheelSlice } from './config/lotteryConfig';
import { FireworksBackground } from './components/FireworksBackground';
import { MusicToggle } from './components/MusicToggle';
import { FunnyLanding } from './components/FunnyLanding';
import { GrandPrizeStage } from './components/GrandPrizeStage';
import { ErrorModal } from './components/ErrorModal';
import { QuizStage } from './components/QuizStage';
import { PenaltyStage } from './components/PenaltyStage';

type Stage =
  | 'landing'
  | 'fakeout-wheel'
  | 'quiz'
  | 'penalty-wheel'
  | 'real-wheel';

export default function App() {
  const [stage, setStage] = useState<Stage>('landing');
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [penaltyVoucher, setPenaltyVoucher] = useState<WheelSlice | null>(null);

  const handleQuizComplete = (wrongCount: number) => {
    if (wrongCount > 0) {
      setStage('penalty-wheel');
    } else {
      setPenaltyVoucher(null);
      setStage('real-wheel');
    }
  };

  const handlePenaltyDone = (penalty: WheelSlice) => {
    setPenaltyVoucher(penalty);
    setStage('real-wheel');
  };

  const handleReplay = () => {
    setPenaltyVoucher(null);
    setShowErrorModal(false);
    setStage('landing');
  };

  return (
    <div className="festive-shell">
      {/* Live animated Western New Year fireworks sky */}
      <FireworksBackground />

      {/* Floating New Year's Eve background music toggle */}
      <MusicToggle />

      {/* Subtle floating sparkles / fireworks accents */}
      <span className="floating-sparkle sparkle-1" aria-hidden="true">
        🎆
      </span>
      <span className="floating-sparkle sparkle-2" aria-hidden="true">
        🥂
      </span>
      <span className="floating-sparkle sparkle-3" aria-hidden="true">
        ✨
      </span>
      <span className="floating-sparkle sparkle-4" aria-hidden="true">
        🎇
      </span>

      <main className="app-container">
        {stage === 'landing' && (
          <FunnyLanding onStart={() => setStage('fakeout-wheel')} />
        )}

        {stage === 'fakeout-wheel' && (
          <GrandPrizeStage
            key="fakeout"
            mode="fakeout"
            penaltyVoucher={null}
            onTriggerFakeoutError={() => setShowErrorModal(true)}
            onReplay={handleReplay}
          />
        )}

        {stage === 'quiz' && <QuizStage onComplete={handleQuizComplete} />}

        {stage === 'penalty-wheel' && (
          <PenaltyStage onPenaltyDone={handlePenaltyDone} />
        )}

        {stage === 'real-wheel' && (
          <GrandPrizeStage
            key="real"
            mode="real"
            penaltyVoucher={penaltyVoucher}
            onTriggerFakeoutError={() => {}}
            onReplay={handleReplay}
          />
        )}
      </main>

      {showErrorModal && (
        <ErrorModal
          onStartQuiz={() => {
            setShowErrorModal(false);
            setStage('quiz');
          }}
        />
      )}
    </div>
  );
}
