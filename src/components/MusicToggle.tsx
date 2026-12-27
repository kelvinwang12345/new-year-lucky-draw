import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const userMutedRef = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.65;

    // Try autoplay on desktop; on iPhone this will silently reject until user taps
    audio.play().catch(() => {
      // Waiting for first user tap
    });

    // Auto-start music on the first tap anywhere ELSE on the page (never interfering with the toggle button itself)
    const handleFirstTap = (e: Event) => {
      if (userMutedRef.current) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest('.music-toggle-btn')) return;

      const el = audioRef.current;
      if (!el || !el.paused) return;
      el.play().catch(() => {});
    };

    window.addEventListener('click', handleFirstTap);
    window.addEventListener('touchend', handleFirstTap, { passive: true });

    return () => {
      window.removeEventListener('click', handleFirstTap);
      window.removeEventListener('touchend', handleFirstTap);
    };
  }, []);

  const handleToggle = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      userMutedRef.current = true;
      audio.pause();
    } else {
      userMutedRef.current = false;
      audio.play().catch(() => {});
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/audio/new-year-bgm.mp3"
        loop
        preload="auto"
        playsInline
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        className={`music-toggle-btn ${playing ? 'playing' : 'paused'}`}
        onClick={handleToggle}
        aria-label={playing ? '關閉背景音樂' : '開啟背景音樂'}
      >
        {playing ? <Volume2 size={17} /> : <VolumeX size={17} />}
        <span>{playing ? '音樂開緊 🎵' : '開啟跨年音樂 🎵'}</span>
      </button>
    </>
  );
}
