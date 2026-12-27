import { useMemo, useState } from 'react';
import confetti from 'canvas-confetti';
import { Gift, RotateCcw, Sparkles } from 'lucide-react';
import { GRAND_PRIZE_SLICES, type WheelSlice } from '../config/lotteryConfig';
import { LuckyWheel, computeSlices } from './LuckyWheel';

interface GrandPrizeStageProps {
  mode: 'fakeout' | 'real';
  penaltyVoucher: WheelSlice | null;
  onTriggerFakeoutError: () => void;
  onReplay: () => void;
}

export function GrandPrizeStage({
  mode,
  penaltyVoucher,
  onTriggerFakeoutError,
  onReplay,
}: GrandPrizeStageProps) {
  const computed = useMemo(() => computeSlices(GRAND_PRIZE_SLICES), []);
  const [rotation, setRotation] = useState(0);
  const [durationMs, setDurationMs] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [shaking, setShaking] = useState(false);
  const [wonPrize, setWonPrize] = useState<WheelSlice | null>(null);

  const handleSpin = () => {
    if (spinning || wonPrize) return;

    // Stage 1: Fake-out prank! Slightly jerks the wheel then abruptly throws a system error
    if (mode === 'fakeout') {
      setSpinning(true);
      setDurationMs(340);
      setRotation(42);

      window.setTimeout(() => {
        setShaking(true);
        setSpinning(false);
        window.setTimeout(() => {
          setShaking(false);
          onTriggerFakeoutError();
        }, 380);
      }, 360);
      return;
    }

    // Stage 4: Real Grand Prize draw — 100% rigged so "沒有中獎" (canWin: false) is NEVER picked!
    const eligibleSlices = computed.filter((s) => s.canWin);
    const chosen =
      eligibleSlices[Math.floor(Math.random() * eligibleSlices.length)];

    const safeMargin = Math.min(8, chosen.sweepAngle * 0.22);
    const targetAngleInSlice =
      chosen.startAngle +
      safeMargin +
      Math.random() * (chosen.sweepAngle - safeMargin * 2);

    const extraSpins = (6 + Math.floor(Math.random() * 3)) * 360;
    const currentBase = Math.floor(rotation / 360) * 360;
    const finalRotation = currentBase + extraSpins + (360 - targetAngleInSlice);

    setSpinning(true);
    setDurationMs(5200);
    setRotation(finalRotation);

    window.setTimeout(() => {
      setSpinning(false);
      setWonPrize(chosen);

      // Festive double confetti burst!
      confetti({
        particleCount: 110,
        spread: 80,
        origin: { y: 0.55 },
      });
      window.setTimeout(() => {
        confetti({
          particleCount: 80,
          spread: 110,
          origin: { y: 0.45 },
        });
      }, 350);
    }, 5300);
  };

  return (
    <div className={`stage-card ${shaking ? 'shake-screen' : ''}`}>
      <div className="top-pill">
        <Sparkles size={16} />
        <span>
          {mode === 'fakeout'
            ? '新年終極大抽獎'
            : '驗證通過・真正嘅新年大獎轉盤！'}
        </span>
      </div>

      <h2
        style={{
          fontSize: 'clamp(1.45rem, 4vw, 1.9rem)',
          fontWeight: 900,
          color: '#FEF08A',
          textAlign: 'center',
          textShadow: '0 2px 12px rgba(250, 204, 21, 0.35)',
        }}
      >
        {wonPrize ? '🎉 恭喜晒！中大獎呀！！ 🎉' : '🎆 新年禮物幸運大轉盤'}
      </h2>

      {!wonPrize && (
        <p
          style={{
            textAlign: 'center',
            color: '#CBD5E1',
            fontSize: '0.94rem',
            lineHeight: 1.55,
          }}
        >
          {mode === 'fakeout'
            ? '睇落「沒有中獎」好似好大格⋯⋯唔知你今日運氣點呢？撳掣試下先！'
            : '辛苦晒過晒關！深呼吸，準備好就撳掣抽出你今年份新年禮物啦！'}
        </p>
      )}

      <LuckyWheel
        slices={GRAND_PRIZE_SLICES}
        rotation={rotation}
        transitionDurationMs={durationMs}
        centerEmoji="✨"
      />

      {/* Prize legend */}
      {!wonPrize && (
        <div className="prize-legend">
          {GRAND_PRIZE_SLICES.map((item) => (
            <span key={item.id} className="prize-legend-item">
              <span
                className="prize-dot"
                style={{ backgroundColor: item.color }}
              />
              <span>
                {item.emoji} {item.label}
              </span>
            </span>
          ))}
        </div>
      )}

      {!wonPrize ? (
        <button
          type="button"
          className="primary-btn"
          disabled={spinning}
          onClick={handleSpin}
        >
          <Gift size={20} />
          <span>{spinning ? '好緊張呀⋯轉緊⋯' : '立即旋轉抽大獎！'}</span>
        </button>
      ) : (
        <div className="voucher-ticket prize">
          <span
            style={{
              fontSize: '0.84rem',
              fontWeight: 900,
              letterSpacing: '0.08em',
              color: '#B45309',
            }}
          >
            ★ {wonPrize.badge ?? '新年大獎'}・官方兌換證書 ★
          </span>

          <div style={{ fontSize: '3.8rem', lineHeight: 1 }}>
            {wonPrize.emoji}
          </div>

          <h3 style={{ fontSize: '1.75rem', fontWeight: 900, color: '#991B1B' }}>
            {wonPrize.label}
          </h3>

          <p
            style={{
              fontSize: '1rem',
              color: '#451A03',
              lineHeight: 1.65,
              maxWidth: 440,
            }}
          >
            {wonPrize.description}
          </p>

          <div className="voucher-meta">
            <span className="voucher-chip">🥂 Happy New Year！</span>
            <span className="voucher-chip">📸 截圖即刻搵男朋友兌換！</span>
          </div>

          {penaltyVoucher && (
            <div
              style={{
                width: '100%',
                marginTop: 12,
                padding: '12px 14px',
                borderRadius: 14,
                background: 'rgba(237, 233, 254, 0.8)',
                border: '1.5px dashed #A855F7',
                fontSize: '0.88rem',
                color: '#581C87',
              }}
            >
              <strong>😈 附帶戰利品（懲罰兌換券）：</strong>
              {penaltyVoucher.emoji} {penaltyVoucher.label}
            </div>
          )}

          <button
            type="button"
            className="ghost-btn"
            style={{ marginTop: 10 }}
            onClick={onReplay}
          >
            <RotateCcw size={15} />
            <span>由頭再玩一次</span>
          </button>
        </div>
      )}
    </div>
  );
}
