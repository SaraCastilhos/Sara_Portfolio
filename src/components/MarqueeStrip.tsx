import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react';

interface MarqueeStripProps {
  items: string[];
  ariaLabel: string;
}

function wrapPercent(min: number, max: number, v: number) {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
}

export function MarqueeStrip({ items, ariaLabel }: MarqueeStripProps) {
  const repeated = [...items, ...items];
  const baseX = useMotionValue(0);
  const pausedRef = useRef(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 380,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 3.2], {
    clamp: false,
  });
  const directionRef = useRef(1);

  const x = useTransform(baseX, (v) => `${wrapPercent(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (reducedMotion || pausedRef.current) return;

    const vf = velocityFactor.get();
    if (vf < -0.15) {
      directionRef.current = -1;
    } else if (vf > 0.15) {
      directionRef.current = 1;
    }

    // Calm cruise speed + responsive scroll velocity acceleration
    const baseSpeed = 2.6; // % per second
    const boost = Math.min(Math.abs(vf), 6) * 2.1;
    const moveBy = directionRef.current * (baseSpeed + boost) * (delta / 1000);
    baseX.set(baseX.get() - moveBy);
  });

  if (reducedMotion) {
    return (
      <div
        aria-label={ariaLabel}
        className="relative border-y border-[var(--border-strong)] bg-[var(--bg-surface)]/80 py-3.5 transition-colors duration-200"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-4">
          {items.map((label, idx) => (
            <span
              key={label}
              className={
                idx % 2 === 1
                  ? 'font-serif-display text-[15px] italic text-[var(--ink-primary)]'
                  : 'font-mono-tech text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--ink-secondary)]'
              }
            >
              {label}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      aria-label={ariaLabel}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') pausedRef.current = true;
      }}
      onPointerLeave={() => {
        pausedRef.current = false;
      }}
      onFocus={() => {
        pausedRef.current = true;
      }}
      onBlur={() => {
        pausedRef.current = false;
      }}
      className="relative overflow-hidden border-y border-[var(--border-strong)] bg-[var(--bg-surface)]/85 py-3.5 transition-colors duration-200"
    >
      <div className="marquee-viewport">
        <motion.div
          style={{ x }}
          className="flex w-max will-change-transform"
        >
          {repeated.map((label, idx) => {
            const isItalic = idx % 2 === 1;
            const duplicate = idx >= items.length;
            return (
              <div
                key={`${label}-${idx}`}
                aria-hidden={duplicate || undefined}
                className="flex shrink-0 items-center gap-7 pr-7 sm:gap-9 sm:pr-9"
              >
                <span
                  className={
                    isItalic
                      ? 'font-serif-display text-[15px] font-normal italic tracking-[-0.01em] text-[var(--ink-primary)] sm:text-base'
                      : 'font-mono-tech text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--ink-secondary)] sm:text-xs'
                  }
                >
                  {label}
                </span>
                <span
                  aria-hidden="true"
                  className={`h-1.5 w-1.5 rotate-45 border ${
                    idx % 2 === 0
                      ? 'border-[var(--accent-rose)] bg-[var(--accent-rose)]/80'
                      : 'border-[var(--accent-blue)] bg-transparent'
                  }`}
                />
              </div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}
