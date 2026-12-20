import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useInView } from 'motion/react';

interface RevealProps {
  children: ReactNode;
  delayMs?: number;
  className?: string;
  y?: number;
  /** Direction from which the element enters ('left'/'right' slide in from outside). */
  direction?: 'up' | 'left' | 'right';
  distance?: number;
}

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

export function Reveal({
  children,
  delayMs = 0,
  className = '',
  y = 18,
  direction = 'up',
  distance = 48,
}: RevealProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inView = useInView(wrapperRef, { once: true, amount: 'some' });
  const [fallbackVisible, setFallbackVisible] = useState(false);

  const visible = inView || fallbackVisible;

  useEffect(() => {
    if (visible) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setFallbackVisible(true);
      return;
    }

    const checkVisibility = () => {
      const el = wrapperRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 60;
      if (rect.top <= window.innerHeight + 40 || atBottom) {
        setFallbackVisible(true);
      }
    };

    checkVisibility();
    window.addEventListener('scroll', checkVisibility, { passive: true });
    window.addEventListener('resize', checkVisibility, { passive: true });
    return () => {
      window.removeEventListener('scroll', checkVisibility);
      window.removeEventListener('resize', checkVisibility);
    };
  }, [visible]);

  const hidden =
    direction === 'left'
      ? { opacity: 0, x: -distance, y: 0 }
      : direction === 'right'
        ? { opacity: 0, x: distance, y: 0 }
        : { opacity: 0, x: 0, y };
  const shown = { opacity: 1, x: 0, y: 0 };

  return (
    <div ref={wrapperRef} className={className}>
      <motion.div
        initial={hidden}
        animate={visible ? shown : hidden}
        transition={{
          duration: direction === 'up' ? 0.54 : 0.76,
          delay: delayMs / 1000,
          ease: EXPO_OUT,
        }}
        className="h-full"
      >
        {children}
      </motion.div>
    </div>
  );
}
