import { useMemo, useState } from 'react';
import { Ticket } from 'lucide-react';
import { PENALTY_SLICES, type WheelSlice } from '../config/lotteryConfig';
import { LuckyWheel, computeSlices } from './LuckyWheel';

interface PenaltyStageProps {
  onPenaltyDone: (penalty: WheelSlice) => void;
}

export function PenaltyStage({ onPenaltyDone }: PenaltyStageProps) {
  const computed = useMemo(() => computeSlices(PENALTY_SLICES), []);
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [wonPenalty, setWonPenalty] = useState<WheelSlice | null>(null);

  const handleSpinPenalty = () => {
    if (spinning || wonPenalty) return;
    setSpinning(true);

    // Pick uniformly among the 3 penalty vouchers
    const targetSlice = computed[Math.floor(Math.random() * computed.length)];
    const margin = 16;
    const randomAngleInSlice =
      targetSlice.startAngle +
      margin +
      Math.random() * (targetSlice.sweepAngle - margin * 2);

    const extraSpins = (5 + Math.floor(Math.random() * 2)) * 360;
    const finalRotation = extraSpins + (360 - randomAngleInSlice);

    setRotation(finalRotation);

    window.setTimeout(() => {
      setSpinning(false);
      setWonPenalty(targetSlice);
    }, 4300);
  };

  return (
    <div className="stage-card">
      <div
        className="top-pill"
        style={{ background: 'linear-gradient(135deg, #7C3AED, #DB2777)' }}
      >
        <Ticket size={16} />
        <span>小懲罰環節（只抽一次！）</span>
      </div>

      <h2
        style={{
          fontSize: '1.6rem',
          fontWeight: 900,
          color: '#581C87',
          textAlign: 'center',
        }}
      >
        😈 懲罰兌換券轉盤
      </h2>

      <p style={{ textAlign: 'center', color: '#4B5563', fontSize: '0.95rem' }}>
        抽中邊張，男朋友將來就可以隨時攞出嚟兌換一次！抽完呢次就即刻解鎖新年大獎！
      </p>

      <LuckyWheel
        slices={PENALTY_SLICES}
        rotation={rotation}
        transitionDurationMs={spinning ? 4200 : 0}
        centerEmoji="罰"
      />

      {!wonPenalty ? (
        <button
          type="button"
          className="primary-btn penalty-btn"
          disabled={spinning}
          onClick={handleSpinPenalty}
        >
          <span>{spinning ? '⏳' : '🎡'}</span>
          <span>{spinning ? '命運轉動中...' : '開始抽懲罰兌換券！'}</span>
        </button>
      ) : (
        <div className="voucher-ticket penalty">
          <span
            style={{
              fontSize: '0.82rem',
              fontWeight: 900,
              letterSpacing: '0.08em',
              color: '#7E22CE',
              textTransform: 'uppercase',
            }}
          >
            ★ 官方認證・男朋友專用懲罰兌換券 ★
          </span>
          <div style={{ fontSize: '3.2rem', lineHeight: 1 }}>
            {wonPenalty.emoji}
          </div>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#581C87' }}>
            {wonPenalty.label}
          </h3>
          <p
            style={{
              fontSize: '0.95rem',
              color: '#4C1D95',
              lineHeight: 1.6,
              maxWidth: 420,
            }}
          >
            {wonPenalty.description}
          </p>
          <div className="voucher-meta">
            <span className="voucher-chip">有效期：永久有效</span>
            <span className="voucher-chip">📸 記得截圖交畀男朋友</span>
          </div>

          <button
            type="button"
            className="primary-btn"
            style={{ marginTop: 10 }}
            onClick={() => onPenaltyDone(wonPenalty)}
          >
            <span>🎁</span>
            <span>收好懲罰券，去抽新年大獎！</span>
          </button>
        </div>
      )}
    </div>
  );
}
