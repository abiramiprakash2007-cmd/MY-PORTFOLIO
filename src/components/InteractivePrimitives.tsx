import React, { useEffect, useRef, useState } from 'react';

/**
 * Lightweight canvas particle system rendering subtle floating neon motes
 * across Aurora Green, Royal Neon Blue, Crimson Red, and Lemon Yellow.
 * Respects prefers-reduced-motion and visibility changes.
 */
export const NeonParticlesCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const colors = [
      'rgba(57, 255, 136, 0.45)',  // Aurora Green
      'rgba(57, 255, 136, 0.3)',
      'rgba(40, 123, 255, 0.42)',  // Royal Neon Blue
      'rgba(255, 49, 88, 0.32)',   // Crimson Red
      'rgba(249, 248, 113, 0.28)', // Lemon Yellow
    ];

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particleCount = Math.min(36, Math.max(18, Math.floor(width / 48)));
    const particles = Array.from({ length: particleCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -0.12 - Math.random() * 0.25,
      radius: 1.1 + Math.random() * 1.8,
      color: colors[i % colors.length],
    }));

    let rafId = 0;
    const render = () => {
      if (document.hidden) {
        rafId = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.y < -10) p.y = height + 10;
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.color;
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      rafId = requestAnimationFrame(render);
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize, { passive: true });
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-85 no-print"
      aria-hidden="true"
    />
  );
};

/**
 * Interactive dark glass card with cursor-following ambient neon glow
 * and subtle 3D perspective tilt on hover.
 */
interface InteractiveCardProps {
  children: React.ReactNode;
  className?: string;
  accent?: 'green' | 'red' | 'blue' | 'yellow';
  tiltEnabled?: boolean;
}

const glowMap: Record<'green' | 'red' | 'blue' | 'yellow', string> = {
  green: 'rgba(57, 255, 136, 0.2)',
  red: 'rgba(255, 49, 88, 0.2)',
  blue: 'rgba(40, 123, 255, 0.22)',
  yellow: 'rgba(249, 248, 113, 0.16)',
};

const borderHoverMap: Record<'green' | 'red' | 'blue' | 'yellow', string> = {
  green: 'hover:border-[#39FF88]/55',
  red: 'hover:border-[#FF3158]/55',
  blue: 'hover:border-[#287BFF]/55',
  yellow: 'hover:border-[#F9F871]/55',
};

export const InteractiveCard: React.FC<InteractiveCardProps> = ({
  children,
  className = '',
  accent = 'green',
  tiltEnabled = true,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !cardRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = cardRef.current.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    setCoords({ x: px, y: py, active: true });

    if (tiltEnabled) {
      const rotateY = ((px - 50) / 50) * 3.2;
      const rotateX = -((py - 50) / 50) * 3.2;
      cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
    }
  };

  const handlePointerLeave = () => {
    setCoords((prev) => ({ ...prev, active: false }));
    if (cardRef.current) {
      cardRef.current.style.transform = '';
    }
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`card-dark relative overflow-hidden ${borderHoverMap[accent]} ${className}`}
      style={{ willChange: tiltEnabled ? 'transform' : undefined }}
    >
      {/* Cursor-following ambient spotlight */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${coords.x}% ${coords.y}%, ${glowMap[accent]}, transparent 70%)`,
        }}
        aria-hidden="true"
      />
      <div className="relative z-10 h-full flex flex-col justify-between">{children}</div>
    </div>
  );
};

/**
 * Lightweight IntersectionObserver scroll reveal wrapper.
 */
interface RevealSectionProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

export const RevealSection: React.FC<RevealSectionProps> = ({
  children,
  className = '',
  delayMs = 0,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal-base ${visible ? 'reveal-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      {children}
    </div>
  );
};

/**
 * Utility to spawn a CSS ripple inside any clickable button/link element.
 */
export const triggerButtonRipple = (e: React.MouseEvent<HTMLElement>) => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const target = e.currentTarget;
  const rect = target.getBoundingClientRect();
  const ripple = document.createElement('span');
  ripple.className = 'neon-ripple';
  ripple.style.left = `${e.clientX - rect.left}px`;
  ripple.style.top = `${e.clientY - rect.top}px`;
  target.appendChild(ripple);
  window.setTimeout(() => ripple.remove(), 580);
};
