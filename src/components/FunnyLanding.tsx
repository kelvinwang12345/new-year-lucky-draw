import { useMemo } from 'react';
import { Sparkles } from 'lucide-react';
import { FUNNY_PHOTOS, type FunnyPhoto } from '../config/lotteryConfig';

interface FunnyLandingProps {
  onStart: () => void;
}

interface RandomizedPhoto extends FunnyPhoto {
  tiltDeg: number;
  offsetY: number;
  scale: number;
}

function shuffleWithRandomLayout(photos: FunnyPhoto[]): RandomizedPhoto[] {
  const copy = [...photos];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.map((photo) => ({
    ...photo,
    tiltDeg: Math.round((Math.random() * 12 - 6) * 10) / 10, // -6deg to +6deg (clean on mobile too)
    offsetY: Math.round(Math.random() * 10 - 5), // -5px to +5px
    scale: Math.round((0.97 + Math.random() * 0.06) * 100) / 100, // 0.97 to 1.03
  }));
}

function CollageCard({ photo }: { photo: RandomizedPhoto }) {
  return (
    <div
      className="collage-polaroid"
      style={{
        transform: `translateY(${photo.offsetY}px) rotate(${photo.tiltDeg}deg) scale(${photo.scale})`,
      }}
    >
      <div className="collage-photo-wrap">
        <img src={photo.imageUrl} alt="" loading="eager" decoding="async" />
      </div>
    </div>
  );
}

export function FunnyLanding({ onStart }: FunnyLandingProps) {
  const randomizedPhotos = useMemo(
    () => shuffleWithRandomLayout(FUNNY_PHOTOS),
    []
  );

  // 6 photos above the button (2 neat rows of 3 on mobile!) + 8 photos below
  const topPhotos = randomizedPhotos.slice(0, 6);
  const bottomPhotos = randomizedPhotos.slice(6);

  return (
    <div className="landing-stage">
      <div style={{ textAlign: 'center', marginBottom: 4 }}>
        <div className="top-pill">
          <Sparkles size={16} />
          <span>新年限定・女朋友專屬</span>
        </div>
        <h1 className="hero-title">🧧 新年禮物大抽獎 🧧</h1>
        <p className="hero-subtitle">
          你最鍾意嘅抽獎活動嚟啦！快啲撳中間個掣，迎接今年份新年禮物！
        </p>
      </div>

      {/* Top randomized collage */}
      <div className="collage-grid">
        {topPhotos.map((photo) => (
          <CollageCard key={photo.id} photo={photo} />
        ))}
      </div>

      {/* Animated pointers + Center giant lucky draw button */}
      <div className="center-cta-wrap">
        <div className="cta-pointer-row" aria-hidden="true">
          <span className="cta-pointer-bounce">↘️</span>
          <span className="cta-pointer-bounce">👇</span>
          <span className="cta-pointer-bounce">👇</span>
          <span className="cta-pointer-bounce">↙️</span>
        </div>

        <button type="button" className="mega-draw-btn" onClick={onStart}>
          <span>🎁</span>
          <span>立即入去抽大獎！</span>
          <span>✨</span>
        </button>

        <div className="cta-pointer-row cta-pointer-row-up" aria-hidden="true">
          <span className="cta-pointer-bounce-up">↗️</span>
          <span className="cta-pointer-bounce-up">👆</span>
          <span className="cta-pointer-bounce-up">👆</span>
          <span className="cta-pointer-bounce-up">↖️</span>
        </div>
      </div>

      {/* Bottom randomized collage */}
      <div className="collage-grid">
        {bottomPhotos.map((photo) => (
          <CollageCard key={photo.id} photo={photo} />
        ))}
      </div>
    </div>
  );
}
