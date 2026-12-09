import React, { useEffect, useRef } from 'react';

interface Flake {
  x: number;
  y: number;
  r: number;
  speed: number;
  drift: number;
  phase: number;
  opacity: number;
}

/**
 * Full-screen, non-interactive snowfall overlay drawn on a single <canvas>.
 * - Flakes have a faint blue-grey halo so they stay visible on white sections.
 * - Pauses automatically in hidden tabs (requestAnimationFrame) and is disabled
 *   entirely when the visitor prefers reduced motion.
 */
export const Snowfall: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduceMotion.matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let flakes: Flake[] = [];
    let frameId = 0;
    let lastTime = performance.now();

    const createFlake = (randomY: boolean): Flake => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -10,
      r: 1.2 + Math.random() * 2.8,
      speed: 25 + Math.random() * 45, // px per second
      drift: 10 + Math.random() * 20, // horizontal sway amplitude
      phase: Math.random() * Math.PI * 2,
      opacity: 0.55 + Math.random() * 0.4,
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.max(35, Math.min(110, Math.round(width / 14)));
      flakes = Array.from({ length: count }, () => createFlake(true));
    };

    const draw = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      for (const f of flakes) {
        f.y += f.speed * dt;
        f.phase += dt * 0.9;
        const x = f.x + Math.sin(f.phase) * f.drift;

        if (f.y - f.r > height) {
          f.y = -f.r;
          f.x = Math.random() * width;
        }

        // soft blue-grey halo (keeps flakes visible on white backgrounds)
        ctx.beginPath();
        ctx.arc(x, f.y, f.r + 0.9, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(120, 145, 180, ${f.opacity * 0.28})`;
        ctx.fill();

        // white flake core
        ctx.beginPath();
        ctx.arc(x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${f.opacity})`;
        ctx.fill();
      }

      frameId = requestAnimationFrame(draw);
    };

    resize();
    frameId = requestAnimationFrame(draw);
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-40 pointer-events-none"
    />
  );
};
