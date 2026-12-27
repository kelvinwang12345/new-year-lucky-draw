import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { newYearMusic } from '../utils/newYearMusic';

export function MusicToggle() {
  const [playing, setPlaying] = useState(false);
  const userMutedRef = useRef(false);

  useEffect(() => {
    let mounted = true;

    // Try autoplay immediately (works on desktop if permitted)
    newYearMusic.start().then((ok) => {
      if (mounted && ok) setPlaying(true);
    });

    // Unlock & auto-start on the very first user tap/click (iOS Safari / mobile Chrome)
    const handleFirstInteraction = () => {
      if (userMutedRef.current || newYearMusic.isPlaying()) return;
      newYearMusic.start().then((ok) => {
        if (mounted && ok) setPlaying(true);
      });
    };

    window.addEventListener('pointerdown', handleFirstInteraction, { passive: true });
    window.addEventListener('keydown', handleFirstInteraction, { passive: true });

    return () => {
      mounted = false;
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
    };
  }, []);

  const handleToggle = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (playing) {
      userMutedRef.current = true;
      newYearMusic.stop();
      setPlaying(false);
    } else {
      userMutedRef.current = false;
      const ok = await newYearMusic.start();
      setPlaying(ok);
    }
  };

  return (
    <button
      type="button"
      className={`music-toggle-btn ${playing ? 'playing' : 'paused'}`}
      onClick={handleToggle}
      aria-label={playing ? '關閉背景音樂' : '開啟背景音樂'}
    >
      {playing ? <Volume2 size={17} /> : <VolumeX size={17} />}
      <span>{playing ? '音樂開緊 🎵' : '開啟跨年音樂 🎵'}</span>
    </button>
  );
}
