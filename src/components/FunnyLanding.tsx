import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { FUNNY_PHOTOS, type FunnyPhoto } from '../config/lotteryConfig';

interface FunnyLandingProps {
  onStart: () => void;
}

const POINTER_ICON: Record<FunnyPhoto['pointerDirection'], string> = {
  'down-right': '↘️',
  down: '👇',
  'down-left': '↙️',
  'up-right': '↗️',
  up: '👆',
  'up-left': '↖️',
};

function PolaroidCard({ photo, index }: { photo: FunnyPhoto; index: number }) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(photo.imageUrl) && !imgFailed;

  return (
    <div
      className="polaroid-card"
      style={{ transform: `rotate(${photo.tiltDeg}deg)` }}
    >
      <span
        className={`pointer-badge pointer-${photo.pointerDirection}`}
        aria-hidden="true"
      >
        {POINTER_ICON[photo.pointerDirection]}
      </span>
      <div
        className="polaroid-photo-wrap"
        style={{ background: photo.fallbackBg }}
      >
        {showImage ? (
          <img
            src={photo.imageUrl}
            alt={photo.caption}
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div className="polaroid-fallback">
            <span className="polaroid-fallback-emoji" role="img" aria-label="funny">
              {photo.fallbackEmoji}
            </span>
            <span className="polaroid-fallback-tag">搞笑相 #{index + 1}</span>
          </div>
        )}
      </div>
      <p className="polaroid-caption">{photo.caption}</p>
    </div>
  );
}

export function FunnyLanding({ onStart }: FunnyLandingProps) {
  const topPhotos = FUNNY_PHOTOS.slice(0, 3);
  const bottomPhotos = FUNNY_PHOTOS.slice(3, 6);

  return (
    <div className="landing-stage">
      <div style={{ textAlign: 'center', marginBottom: 4 }}>
        <div className="top-pill">
          <Sparkles size={16} />
          <span>新年限定・女朋友專屬</span>
        </div>
        <h1 className="hero-title">🧧 新年禮物大抽獎 🧧</h1>
        <p className="hero-subtitle">
          你最鍾意嘅抽獎活動嚟啦！周圍啲「自己」都指住中間個掣叫你快啲撳，準備好迎接今年份新年禮物未？
        </p>
      </div>

      {/* Top row of funny photos pointing DOWN toward the draw button */}
      <div className="photo-row">
        {topPhotos.map((photo, idx) => (
          <PolaroidCard key={photo.id} photo={photo} index={idx} />
        ))}
      </div>

      {/* Center giant lucky draw button */}
      <div className="center-cta-wrap">
        <button type="button" className="mega-draw-btn" onClick={onStart}>
          <span>🎁</span>
          <span>立即入去抽大獎！</span>
          <span>✨</span>
        </button>
      </div>

      {/* Bottom row of funny photos pointing UP toward the draw button */}
      <div className="photo-row">
        {bottomPhotos.map((photo, idx) => (
          <PolaroidCard key={photo.id} photo={photo} index={idx + 3} />
        ))}
      </div>
    </div>
  );
}
