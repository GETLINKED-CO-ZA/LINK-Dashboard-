'use client';
import { useEffect, useRef } from 'react';

// Change this number to make the animation faster or slower (3000 = 3 seconds).
export const FILL_MS = 3000;

export default function LiquidFill({ name, x }: { name: string; x: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    let width = 0, height = 0, frame = 0, start = 0;
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    // Back to front: gold, red, then deep wine.
    const layers = [
      { delay: 0, duration: .74, top: '#f0d293', bottom: '#b9893f', phase: 0, speed: 3.1 },
      { delay: .08, duration: .76, top: '#b54535', bottom: '#7b1c1c', phase: 2.2, speed: -3.7 },
      { delay: .17, duration: .76, top: '#5a1620', bottom: '#0b121c', phase: 4.1, speed: 2.8 },
    ];
    const ease = (t: number) => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const clamp = (t: number) => Math.max(0, Math.min(1, t));

    const draw = (now: number) => {
      if (!start) start = now;
      const t = clamp((now - start) / FILL_MS);
      const seconds = (now - start) / 1000;
      ctx.clearRect(0, 0, width, height);

      for (const layer of layers) {
        const p = ease(clamp((t - layer.delay) / layer.duration));
        if (p <= 0) continue;
        const wave = Math.min(46, height * .055);
        const level = height + wave - p * (height + wave * 2);
        const surface = (px: number) => {
          const main = Math.sin(px / width * Math.PI * 2.4 + seconds * layer.speed + layer.phase);
          const ripple = Math.sin(px / width * Math.PI * 5.2 - seconds * layer.speed * 1.4);
          // A swell that rises under the card you tapped, then settles.
          const swell = Math.exp(-Math.pow((px - x) / (width * .18), 2)) * Math.sin(Math.PI * p) * wave * 2;
          return level + main * wave * .7 + ripple * wave * .3 - swell;
        };
        const fill = ctx.createLinearGradient(0, Math.max(level, 0), 0, height);
        fill.addColorStop(0, layer.top);
        fill.addColorStop(1, layer.bottom);
        ctx.fillStyle = fill;
        ctx.beginPath();
        ctx.moveTo(0, height);
        for (let px = 0; px < width + 8; px += 8) ctx.lineTo(px, surface(px));
        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fill();
      }

      // Bubbles floating up inside the front layer.
      const front = height * (1 - ease(clamp((t - .17) / .76)));
      ctx.strokeStyle = 'rgba(255,255,255,.32)';
      ctx.lineWidth = 1.2;
      for (let i = 0; i < 18; i++) {
        const bx = ((i * 137.5) % 100) / 100 * width + Math.sin(seconds * 2 + i) * 8;
        const by = height + 30 - ((seconds * (90 + (i % 5) * 35) + i * 71) % (height + 60));
        if (by < front + 60) continue;
        ctx.beginPath();
        ctx.arc(bx, by, 3 + (i % 4) * 3, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (t < 1) frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);

    return () => { cancelAnimationFrame(frame); window.removeEventListener('resize', resize); };
  }, [x]);

  return <div className="liquid" role="status">
    <canvas ref={ref} aria-hidden="true" />
    <p>Opening <strong>{name}</strong></p>
  </div>;
}
