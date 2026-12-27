import { useMemo } from 'react';
import { Sparkles } from 'lucide-react';
import { FUNNY_PHOTOS, type FunnyPhoto } from '../config/lotteryConfig';

interface FunnyLandingProps {
  onStart: () => void;
}

interface RingPhoto extends FunnyPhoto {
  leftPercent: number;
  topPercent: number;
  tiltDeg: number;
}

function buildCircularPhotos(photos: FunnyPhoto[]): RingPhoto[] {
  const shuffled = [...photos];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  const total = shuffled.length;
  const radiusPercent = 41.5;

  return shuffled.map((photo, index) => {
    const angleDeg = (index / total) * 360 - 90; // start at 12 o'clock
    const rad = (angleDeg * Math.PI) / 180;
    const leftPercent = 50 + radiusPercent * Math.cos(rad);
    const topPercent = 50 + radiusPercent * Math.sin(rad);
    // Subtle playful tilt tangent-ish around the ring
    const tiltDeg = Math.round((Math.random() * 14 - 7) * 10) / 10;

    return {
      ...photo,
      leftPercent,
      topPercent,
      tiltDeg,
    };
  });
}

export function FunnyLanding({ onStart }: FunnyLandingProps) {
  const ringPhotos = useMemo(() => buildCircularPhotos(FUNNY_PHOTOS), []);

  return (
    <div className="landing-stage">
      <div style={{ textAlign: 'center', marginBottom: 4 }}>
        <div className="top-pill">
          <Sparkles size={16} />
          <span>2027 Happy New Year・女朋友專屬</span>
        </div>
        <h1 className="hero-title">🎆 新年禮物大抽獎 🎇</h1>
        <p className="hero-subtitle">
          煙花倒數準備好未？快啲撳正中間個掣，抽出你今年份新年禮物！🥂✨
        </p>
      </div>

      {/* Circular Ring of all 14 photos surrounding the central draw button */}
      <div className="photo-ring-stage">
        <div className="photo-ring-glow" aria-hidden="true" />

        {ringPhotos.map((photo) => (
          <div
            key={photo.id}
            className="ring-polaroid"
            style={{
              left: `${photo.leftPercent.toFixed(2)}%`,
              top: `${photo.topPercent.toFixed(2)}%`,
              transform: `translate(-50%, -50%) rotate(${photo.tiltDeg}deg)`,
            }}
          >
            <div className="ring-photo-wrap">
              <img src={photo.imageUrl} alt="" loading="eager" decoding="async" />
            </div>
          </div>
        ))}

        {/* Center Draw Button surrounded by the 14 photos */}
        <div className="ring-center-cta">
          <button type="button" className="mega-draw-btn" onClick={onStart}>
            <span className="mega-draw-emoji">🎁</span>
            <span className="mega-draw-text">立即抽大獎</span>
            <span className="mega-draw-sub">✨ 按此開始 ✨</span>
          </button>
        </div>
      </div>
    </div>
  );
}
