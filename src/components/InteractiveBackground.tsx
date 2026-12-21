import React, { useEffect, useRef, useState } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
}

export const InteractiveBackground: React.FC<{ theme: 'dark' | 'light' }> = ({ theme }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const [isDesktopInteractive, setIsDesktopInteractive] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    setIsDesktopInteractive(finePointer);

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const pointer = { x: -1000, y: -1000 };

    const count = Math.min(36, Math.max(18, Math.floor(width / 44)));
    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      radius: 1.1 + Math.random() * 1.4,
      alpha: 0.18 + Math.random() * 0.28,
    }));

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!finePointer) return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      if (spotlightRef.current) {
        spotlightRef.current.style.transform = `translate3d(${e.clientX - 240}px, ${e.clientY - 240}px, 0)`;
        spotlightRef.current.style.opacity = '1';
      }
    };

    const onMouseLeave = () => {
      pointer.x = -1000;
      pointer.y = -1000;
      if (spotlightRef.current) {
        spotlightRef.current.style.opacity = '0';
      }
    };

    window.addEventListener('resize', onResize);
    if (finePointer) {
      window.addEventListener('mousemove', onMouseMove, { passive: true });
      document.addEventListener('mouseleave', onMouseLeave);
    }

    let rafId = 0;
    const rgb = theme === 'dark' ? '184, 169, 255' : '109, 84, 214';
    const maxLinkDist = 128;
    const pointerLinkDist = 148;
    let frame = 0;

    const render = () => {
      frame += 0.015;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (finePointer && pointer.x > 0) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130 && dist > 1) {
            p.x += (dx / dist) * 0.4;
            p.y += (dy / dist) * 0.4;
          }
          if (dist < pointerLinkDist) {
            const lineAlpha = (1 - dist / pointerLinkDist) * (theme === 'dark' ? 0.18 : 0.14);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(${rgb}, ${lineAlpha.toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < maxLinkDist * maxLinkDist) {
            const dist = Math.sqrt(distSq);
            const lineAlpha = (1 - dist / maxLinkDist) * (theme === 'dark' ? 0.13 : 0.1);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${rgb}, ${lineAlpha.toFixed(3)})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }

        const pulse = 0.85 + 0.15 * Math.sin(frame + i * 0.7);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${(p.alpha * pulse).toFixed(3)})`;
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      if (finePointer) {
        window.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('mouseleave', onMouseLeave);
      }
    };
  }, [theme]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Subtle particle canvas */}
      <canvas ref={canvasRef} className="w-full h-full opacity-80" />

      {/* Mouse-following spotlight effect (desktop fine pointer only) */}
      {isDesktopInteractive && (
        <div
          ref={spotlightRef}
          className="fixed top-0 left-0 w-[480px] h-[480px] rounded-full transition-opacity duration-300 will-change-transform"
          style={{
            opacity: 0,
            background:
              theme === 'dark'
                ? 'radial-gradient(circle, rgba(184,169,255,0.085) 0%, rgba(184,169,255,0.02) 42%, transparent 72%)'
                : 'radial-gradient(circle, rgba(109,84,214,0.07) 0%, rgba(109,84,214,0.015) 42%, transparent 72%)',
          }}
        />
      )}
    </div>
  );
};
