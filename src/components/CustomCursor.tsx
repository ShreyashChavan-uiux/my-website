"use client";

import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const [mounted, setMounted] = useState(false);
  const [shouldShow, setShouldShow] = useState(false);
  const posRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const targetPos = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const animationFrameId = useRef<number>(0);

  // Check if we should show custom cursor (not touch device, not reduced motion)
  useEffect(() => {
    const isTouchDevice = 'ontouchstart' in window || (navigator.maxTouchPoints ?? 0) > 0;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setShouldShow(!isTouchDevice && !prefersReduced);
    setMounted(true);
  }, []);

  // Setup mouse tracking with RAF (no React re-renders)
  useEffect(() => {
    if (!shouldShow) return;

    const lerp = 0.15;

    const animate = () => {
      // Smooth lerp for spring-like lag
      posRef.current.x = posRef.current.x + (targetPos.current.x - posRef.current.x) * lerp;
      posRef.current.y = posRef.current.y + (targetPos.current.y - posRef.current.y) * lerp;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${posRef.current.x}px, ${posRef.current.y}px, 0)`;
      }

      animationFrameId.current = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      targetPos.current = { x: e.clientX, y: e.clientY };
    };

    // Start the animation loop
    animationFrameId.current = requestAnimationFrame(animate);

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
        animationFrameId.current = 0;
      }
    };
  }, [shouldShow]);

  // Handle cursor state changes via data-cursor attribute on elements
  useEffect(() => {
    if (!shouldShow) return;

    const handleMouseEnter = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const dataCursor = target.getAttribute('data-cursor');

      if (cursorRef.current) {
        if (dataCursor) {
          cursorRef.current.className = 'custom-cursor active';
          cursorRef.current.setAttribute('data-type', 'label');
          // Set label content
          const labelEl = cursorRef.current.querySelector('[data-cursor-label]');
          if (labelEl) {
            (labelEl as HTMLElement).setAttribute('data-cursor-label', dataCursor);
          }
        } else if (target.tagName === 'A' || target.tagName === 'BUTTON' || target.hasAttribute('role')) {
          cursorRef.current.className = 'custom-cursor active';
          cursorRef.current.setAttribute('data-type', 'link');
        } else {
          cursorRef.current.className = 'custom-cursor';
          cursorRef.current.removeAttribute('data-type');
        }
      }
    };

    const handleMouseLeave = () => {
      if (cursorRef.current) {
        cursorRef.current.className = 'custom-cursor';
        cursorRef.current.removeAttribute('data-type');
      }
    };

    document.addEventListener('mouseover', handleMouseEnter);
    document.addEventListener('mouseout', handleMouseLeave);

    return () => {
      document.removeEventListener('mouseover', handleMouseEnter);
      document.removeEventListener('mouseout', handleMouseLeave);
    };
  }, [shouldShow]);

  // Hide cursor for reduced motion devices
  if (!mounted || !shouldShow) {
    return null;
  }

  return (
    <div
      ref={cursorRef}
      className="custom-cursor"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '8px',
        height: '8px',
        backgroundColor: 'var(--accent)',
        borderRadius: 'var(--radius-none)',
        pointerEvents: 'none',
        zIndex: 9999,
        transform: 'translate3d(0, 0, 0)',
      }}
    >
      <style>{`
        .custom-cursor.active[data-type="link"] {
          width: 24px;
          height: 24px;
          border: 2px solid var(--accent);
          background: transparent;
          border-radius: var(--radius-none);
        }

        .custom-cursor.active[data-type="label"] {
          width: auto;
          padding: 4px 12px;
          background-color: var(--accent);
          color: var(--accent-fg);
          font-size: 12px;
          font-weight: 500;
          border-radius: var(--radius-full);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .custom-cursor.active[data-type="label"]::after {
          content: attr(data-cursor-label);
        }
      `}</style>
    </div>
  );
}