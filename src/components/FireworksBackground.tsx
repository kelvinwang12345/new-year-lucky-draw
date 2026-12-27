import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  color: string;
  size: number;
}

const COLORS = [
  '#FDE047', // champagne gold
  '#F59E0B', // warm amber
  '#F472B6', // rose pink
  '#38BDF8', // electric sky
  '#C084FC', // violet
  '#FFFBEB', // sparkle white
];

export function FireworksBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const particles: Particle[] = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    resize();
    window.addEventListener('resize', resize);

    const spawnBurst = () => {
      const cx = width * (0.12 + Math.random() * 0.76);
      const cy = height * (0.1 + Math.random() * 0.45);
      const primaryColor = COLORS[Math.floor(Math.random() * COLORS.length)];
      const secondaryColor = COLORS[Math.floor(Math.random() * COLORS.length)];
      const count = 28 + Math.floor(Math.random() * 18);

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
        const speed = 1.2 + Math.random() * 3.4;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 0.95,
          decay: 0.011 + Math.random() * 0.012,
          color: i % 3 === 0 ? secondaryColor : primaryColor,
          size: 1.6 + Math.random() * 2,
        });
      }
    };

    // Launch a couple of initial bursts so the sky is alive immediately
    spawnBurst();
    const initialSecond = window.setTimeout(spawnBurst, 450);

    let lastBurst = performance.now();

    const tick = (now: number) => {
      // Soft trail fade
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0, 0, 0, 0.16)';
      ctx.fillRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';

      if (now - lastBurst > 1350 + Math.random() * 900) {
        spawnBurst();
        lastBurst = now;
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.985;
        p.vy = p.vy * 0.985 + 0.035; // gentle gravity
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      animId = window.requestAnimationFrame(tick);
    };

    animId = window.requestAnimationFrame(tick);

    return () => {
      window.clearTimeout(initialSecond);
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="fireworks-canvas" aria-hidden="true" />;
}
