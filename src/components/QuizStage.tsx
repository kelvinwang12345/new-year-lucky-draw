import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { CheckCircle2, XCircle, ArrowRight, Timer } from 'lucide-react';
import {
  QUIZ_QUESTIONS,
  QUIZ_TIME_LIMIT_SECONDS,
} from '../config/lotteryConfig';

interface QuizStageProps {
  onComplete: (wrongCount: number) => void;
}

const LETTERS = ['A', 'B', 'C', 'D'];

export function QuizStage({ onComplete }: QuizStageProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [timedOut, setTimedOut] = useState(false);
  const [timeLeft, setTimeLeft] = useState(QUIZ_TIME_LIMIT_SECONDS);
  const [wrongCount, setWrongCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const total = QUIZ_QUESTIONS.length;
  const isAnswered = selectedIndex !== null || timedOut;
  const isCorrect =
    selectedIndex !== null && selectedIndex === currentQuestion?.correctIndex;

  // Countdown timer: 15s per question
  useEffect(() => {
    if (finished || isAnswered) return;

    if (timeLeft <= 0) {
      setTimedOut(true);
      setWrongCount((prev) => prev + 1);
      return;
    }

    const timerId = window.setTimeout(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => window.clearTimeout(timerId);
  }, [timeLeft, finished, isAnswered]);

  // Auto-advance to next question when time runs out
  useEffect(() => {
    if (!timedOut || finished) return;

    const advanceId = window.setTimeout(() => {
      if (currentIndex + 1 < total) {
        setCurrentIndex((prev) => prev + 1);
        setSelectedIndex(null);
        setTimedOut(false);
        setTimeLeft(QUIZ_TIME_LIMIT_SECONDS);
      } else {
        setFinished(true);
      }
    }, 1300);

    return () => window.clearTimeout(advanceId);
  }, [timedOut, finished, currentIndex, total]);

  const handleSelectOption = (optionIndex: number) => {
    if (isAnswered) return;
    setSelectedIndex(optionIndex);

    if (optionIndex === currentQuestion.correctIndex) {
      confetti({
        particleCount: 35,
        spread: 55,
        origin: { y: 0.65 },
      });
    } else {
      setWrongCount((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < total) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedIndex(null);
      setTimedOut(false);
      setTimeLeft(QUIZ_TIME_LIMIT_SECONDS);
    } else {
      setFinished(true);
    }
  };

  if (finished) {
    const perfect = wrongCount === 0;
    return (
      <div className="stage-card">
        <div style={{ fontSize: '3.6rem', lineHeight: 1 }}>
          {perfect ? '🏆' : '😈'}
        </div>
        <h2
          style={{
            fontSize: '1.65rem',
            fontWeight: 900,
            color: perfect ? '#86EFAC' : '#FDA4AF',
            textAlign: 'center',
          }}
        >
          {perfect
            ? '全對通關！！神級女朋友！'
            : `哎呀～答錯咗 ${wrongCount} 題！`}
        </h2>
        <p
          style={{
            textAlign: 'center',
            color: '#CBD5E1',
            lineHeight: 1.65,
            maxWidth: 460,
          }}
        >
          {perfect
            ? '一題都冇錯！系統驗證極速通過，成功免除所有懲罰，立即進入真正嘅新年大獎抽獎！'
            : '根據規定，只要有一題答錯（或者超時），就要先抽一張「小懲罰兌換券」～放心，懲罰只抽一次，抽完即刻可以去抽新年大獎！'}
        </p>

        <button
          type="button"
          className={`primary-btn ${perfect ? '' : 'penalty-btn'}`}
          onClick={() => onComplete(wrongCount)}
        >
          <span>{perfect ? '🎰' : '🎟️'}</span>
          <span>
            {perfect ? '直接去抽新年大獎！' : '認命去抽小懲罰兌換券（只抽一次）'}
          </span>
        </button>
      </div>
    );
  }

  const progressPercent = ((currentIndex + (isAnswered ? 1 : 0)) / total) * 100;
  const timerPercent = (timeLeft / QUIZ_TIME_LIMIT_SECONDS) * 100;
  const isUrgent = timeLeft <= 5 && !isAnswered;

  return (
    <div className="stage-card">
      <div
        style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '0.9rem',
          fontWeight: 800,
          color: '#FDE047',
        }}
      >
        <span>🧠 小問答比賽</span>
        <span>
          第 {currentIndex + 1} / {total} 題
          {wrongCount > 0 ? `（已錯 ${wrongCount} 題）` : ''}
        </span>
      </div>

      <div className="quiz-progress-track">
        <div
          className="quiz-progress-fill"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* 15-second Countdown Timer */}
      <div className={`quiz-timer-box ${isUrgent ? 'urgent' : ''}`}>
        <div className="quiz-timer-header">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Timer size={18} />
            <span>限時作答</span>
          </span>
          <span className="quiz-timer-seconds">
            {timedOut ? '時間到！' : `${timeLeft} 秒`}
          </span>
        </div>
        <div className="quiz-timer-track">
          <div
            className="quiz-timer-fill"
            style={{ width: `${timerPercent}%` }}
          />
        </div>
      </div>

      <h2
        style={{
          fontSize: '1.28rem',
          fontWeight: 900,
          color: '#F8FAFC',
          textAlign: 'center',
          lineHeight: 1.5,
          margin: '4px 0',
        }}
      >
        {currentQuestion.question}
      </h2>

      <div
        style={{
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        {currentQuestion.options.map((option, idx) => {
          let stateClass = '';
          if (isAnswered) {
            if (idx === currentQuestion.correctIndex) {
              stateClass = 'correct';
            } else if (idx === selectedIndex) {
              stateClass = 'wrong';
            }
          }

          return (
            <button
              key={option}
              type="button"
              disabled={isAnswered}
              className={`quiz-option-btn ${stateClass}`}
              onClick={() => handleSelectOption(idx)}
            >
              <span className="quiz-option-letter">{LETTERS[idx] ?? idx + 1}</span>
              <span style={{ flex: 1 }}>{option}</span>
              {isAnswered && idx === currentQuestion.correctIndex && (
                <CheckCircle2 size={22} color="#16A34A" />
              )}
              {isAnswered &&
                idx === selectedIndex &&
                idx !== currentQuestion.correctIndex && (
                  <XCircle size={22} color="#DC2626" />
                )}
            </button>
          );
        })}
      </div>

      {timedOut && (
        <div
          style={{
            width: '100%',
            padding: '14px 16px',
            borderRadius: 16,
            background: '#FEF2F2',
            border: '2px solid #EF4444',
            textAlign: 'center',
          }}
        >
          <p style={{ fontWeight: 900, color: '#B91C1C', fontSize: '1rem' }}>
            ⏰ 時間到！15 秒內未作答自動當錯，正跳去下一題...
          </p>
        </div>
      )}

      {selectedIndex !== null && !timedOut && (
        <div
          style={{
            width: '100%',
            padding: '14px 16px',
            borderRadius: 16,
            background: isCorrect ? '#F0FDF4' : '#FEF2F2',
            border: `1.5px solid ${isCorrect ? '#86EFAC' : '#FECACA'}`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 12,
            textAlign: 'center',
          }}
        >
          <p
            style={{
              fontWeight: 800,
              color: isCorrect ? '#166534' : '#991B1B',
              fontSize: '0.98rem',
            }}
          >
            {isCorrect
              ? currentQuestion.rightFeedback
              : currentQuestion.wrongFeedback}
          </p>
          <button type="button" className="primary-btn" onClick={handleNext}>
            <span>{currentIndex + 1 < total ? '下一題' : '睇下問答結果'}</span>
            <ArrowRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
}
