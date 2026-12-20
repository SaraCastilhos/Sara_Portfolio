import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CLOUDS = '/images/textures/watercolor-clouds.jpg';
const SPLATTER = '/images/textures/watercolor-splatter.jpg';

interface WatercolorAtmosphereProps {
  /**
   * - 'sides': soft watercolor splatter peeking from left and right edges (Projects)
   * - 'sky': airy sky-blue watercolor clouds drifting softly along the top edge (Skills)
   */
  variant?: 'sides' | 'sky';
  className?: string;
}

/**
 * Subtle GPU-only watercolor wash layers peeking from outside the viewport.
 * Softened saturation/brightness via CSS so the pink stays light & airy
 * alongside the portfolio's original blush rose palette.
 */
export function WatercolorAtmosphere({
  variant = 'sides',
  className = '',
}: WatercolorAtmosphereProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const layerARef = useRef<HTMLDivElement>(null);
  const layerBRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const layerA = layerARef.current;
    const layerB = layerBRef.current;
    if (!root || !layerA) return;

    const host = root.parentElement ?? root;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.to(layerA, {
          yPercent: variant === 'sky' ? 8 : -8,
          ease: 'none',
          scrollTrigger: { trigger: host, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
        });
        if (layerB) {
          gsap.to(layerB, {
            yPercent: 10,
            ease: 'none',
            scrollTrigger: { trigger: host, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
          });
        }
      });

      mm.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
        const ax = gsap.quickTo(layerA, 'x', { duration: 1.1, ease: 'power3.out' });
        const bx = layerB ? gsap.quickTo(layerB, 'x', { duration: 1.3, ease: 'power3.out' }) : null;

        const onMove = (event: PointerEvent) => {
          if (event.pointerType !== 'mouse') return;
          const rect = host.getBoundingClientRect();
          const nx = (event.clientX - rect.left) / rect.width - 0.5;
          ax(nx * -22);
          bx?.(nx * 28);
        };
        const onLeave = () => {
          ax(0);
          bx?.(0);
        };

        host.addEventListener('pointermove', onMove, { passive: true });
        host.addEventListener('pointerleave', onLeave, { passive: true });
        return () => {
          host.removeEventListener('pointermove', onMove);
          host.removeEventListener('pointerleave', onLeave);
        };
      });
    }, root);

    return () => ctx.revert();
  }, [variant]);

  if (variant === 'sky') {
    return (
      <div
        ref={rootRef}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      >
        <div
          ref={layerARef}
          className="watercolor-blend absolute -top-[8%] -right-[4%] -left-[4%] h-[58%] will-change-transform"
        >
          <div className="wash-from-left h-full w-full">
            <div
              className="watercolor-layer h-full w-full"
              style={{
                backgroundImage: `url(${CLOUDS})`,
                backgroundPosition: 'center top',
                maskImage: 'linear-gradient(to bottom, black 0%, black 48%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 48%, transparent 100%)',
              }}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div
        ref={layerARef}
        className="watercolor-blend absolute top-[4%] -left-[22%] h-[46%] w-[46%] will-change-transform"
      >
        <div className="wash-from-left h-full w-full">
          <div
            className="watercolor-layer h-full w-full"
            style={{
              backgroundImage: `url(${SPLATTER})`,
              backgroundPosition: 'right center',
              maskImage: 'radial-gradient(closest-side, black 52%, transparent 100%)',
              WebkitMaskImage: 'radial-gradient(closest-side, black 52%, transparent 100%)',
            }}
          />
        </div>
      </div>

      <div
        ref={layerBRef}
        className="watercolor-blend absolute -right-[20%] bottom-[3%] h-[44%] w-[44%] will-change-transform"
      >
        <div className="wash-from-right h-full w-full">
          <div
            className="watercolor-layer h-full w-full"
            style={{
              backgroundImage: `url(${SPLATTER})`,
              backgroundPosition: 'left center',
              maskImage: 'radial-gradient(closest-side, black 52%, transparent 100%)',
              WebkitMaskImage: 'radial-gradient(closest-side, black 52%, transparent 100%)',
            }}
          />
        </div>
      </div>
    </div>
  );
}
