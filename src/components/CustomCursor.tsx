'use client';

import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const wrapper = wrapperRef.current;
    const ring = ringRef.current;
    if (!wrapper || !ring) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let isVisible = false;
    let isHovered = false;
    let rafId: number;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!isVisible) {
        isVisible = true;
        ringX = mouseX;
        ringY = mouseY;
        wrapper.style.opacity = '1';
      }

      const target = e.target as HTMLElement | null;
      const hoveringInteractive = Boolean(
        target?.closest('a, button, input, select, textarea, [role="button"]')
      );

      if (hoveringInteractive !== isHovered) {
        isHovered = hoveringInteractive;
        if (isHovered) {
          ring.style.transform = 'scale(1.5)';
          ring.style.borderColor = 'rgba(37, 99, 235, 0.7)';
          ring.style.backgroundColor = 'rgba(59, 130, 246, 0.12)';
        } else {
          ring.style.transform = 'scale(1)';
          ring.style.borderColor = 'rgba(29, 78, 216, 0.45)';
          ring.style.backgroundColor = 'rgba(37, 99, 235, 0.05)';
        }
      }
    };

    const handleMouseLeave = () => {
      isVisible = false;
      wrapper.style.opacity = '0';
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      wrapper.style.transform = `translate3d(${ringX - 14}px, ${ringY - 14}px, 0)`;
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
      ref={wrapperRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '28px',
        height: '28px',
        opacity: 0,
        pointerEvents: 'none',
        zIndex: 9999,
        willChange: 'transform',
      }}
      className="hidden md:block"
    >
      <div
        ref={ringRef}
        style={{
          width: '100%',
          height: '100%',
          borderRadius: '9999px',
          border: '1.5px solid rgba(29, 78, 216, 0.45)',
          backgroundColor: 'rgba(37, 99, 235, 0.05)',
          pointerEvents: 'none',
          transition:
            'transform 150ms ease-out, background-color 150ms ease-out, border-color 150ms ease-out',
        }}
      />
    </div>
  );
}
