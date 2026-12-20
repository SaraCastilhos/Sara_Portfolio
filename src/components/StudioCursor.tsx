import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

/**
 * Mouse-only contextual cursor pill.
 * Stays hidden during normal browsing and smoothly appears only when hovering
 * elements annotated with [data-cursor="..."] (e.g., "Detalhes ↗", "Ver no ar ↗").
 * Uses gsap.quickTo for zero-rerender 60fps tracking; disabled on touch & reduced motion.
 */
export function StudioCursor() {
  const pillRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    const mqPointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateEnabled = () => {
      setEnabled(mqPointer.matches && !mqMotion.matches);
    };
    updateEnabled();

    mqPointer.addEventListener('change', updateEnabled);
    mqMotion.addEventListener('change', updateEnabled);
    return () => {
      mqPointer.removeEventListener('change', updateEnabled);
      mqMotion.removeEventListener('change', updateEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const pill = pillRef.current;
    if (!pill) return;

    const pillX = gsap.quickTo(pill, 'x', { duration: 0.22, ease: 'power3.out' });
    const pillY = gsap.quickTo(pill, 'y', { duration: 0.22, ease: 'power3.out' });

    let wasActive = false;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') {
        wasActive = false;
        setLabel(null);
        return;
      }

      const cursorEl =
        e.target instanceof Element ? e.target.closest<HTMLElement>('[data-cursor]') : null;
      const nextLabel = cursorEl?.getAttribute('data-cursor') || null;

      const targetX = e.clientX + 16;
      const targetY = e.clientY + 18;

      if (nextLabel && !wasActive) {
        gsap.set(pill, { x: targetX, y: targetY });
        wasActive = true;
      } else if (nextLabel) {
        pillX(targetX);
        pillY(targetY);
      } else {
        wasActive = false;
      }

      setLabel((prev) => (prev === nextLabel ? prev : nextLabel));
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') setPressed(true);
    };
    const onPointerUp = () => setPressed(false);
    const onHide = () => {
      wasActive = false;
      setLabel(null);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('scroll', onHide, { passive: true });
    document.documentElement.addEventListener('mouseleave', onHide);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('scroll', onHide);
      document.documentElement.removeEventListener('mouseleave', onHide);
    };
  }, [enabled]);

  if (!enabled) return null;

  const isShown = Boolean(label);

  return (
    <div
      ref={pillRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[60] will-change-transform"
    >
      <div
        className={`flex h-7 items-center justify-center rounded-full border border-[var(--accent-rose)]/70 bg-[var(--btn-blue-bg)]/95 px-3 text-[11px] font-semibold tracking-[0.02em] text-white shadow-lg backdrop-blur-md transition-[opacity,transform] duration-150 ease-out ${
          isShown
            ? pressed
              ? 'scale-95 opacity-100'
              : 'scale-100 opacity-100'
            : 'scale-90 opacity-0'
        }`}
      >
        <span className="whitespace-nowrap">{label}</span>
      </div>
    </div>
  );
}
