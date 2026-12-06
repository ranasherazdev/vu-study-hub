'use client';

import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const ring = ringRef.current;
    if (!ring) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let isVisible = false;
    let rafId: number;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!isVisible) {
        isVisible = true;
        ringX = mouseX;
        ringY = mouseY;
        ring.style.opacity = '1';
      }

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest('a, button, input, select, [role="button"]')
      );

      if (isInteractive) {
        ring.style.width = '44px';
        ring.style.height = '44px';
        ring.style.borderColor = 'rgba(37, 99, 235, 0.6)';
        ring.style.backgroundColor = 'rgba(59, 130, 246, 0.1)';
      } else {
        ring.style.width = '28px';
        ring.style.height = '28px';
        ring.style.borderColor = 'rgba(29, 78, 216, 0.45)';
        ring.style.backgroundColor = 'rgba(37, 99, 235, 0.05)';
      }
    };

    const handleMouseLeave = () => {
      isVisible = false;
      ring.style.opacity = '0';
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      style={{
        width: '28px',
        height: '28px',
        opacity: 0,
        borderColor: 'rgba(29, 78, 216, 0.45)',
        backgroundColor: 'rgba(37, 99, 235, 0.05)',
      }}
      className="pointer-events-none fixed left-0 top-0 z-[9999] hidden rounded-full border transition-[width,height,background-color,border-color,opacity] duration-150 ease-out md:block"
    />
  );
}
