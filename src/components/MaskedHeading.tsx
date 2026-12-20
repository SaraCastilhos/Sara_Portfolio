import { useEffect, useRef, useState, type ElementType, type ReactNode } from 'react';
import { motion, useInView } from 'motion/react';

interface MaskedHeadingProps {
  children: ReactNode;
  as?: 'h2' | 'h3';
  className?: string;
  delay?: number;
}

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

export function MaskedHeading({
  children,
  as = 'h2',
  className = '',
  delay = 0,
}: MaskedHeadingProps) {
  const Tag = as as ElementType;
  const containerRef = useRef<HTMLElement>(null);
  const inView = useInView(containerRef, { once: true, amount: 'some' });
  const [fallbackVisible, setFallbackVisible] = useState(false);

  const visible = inView || fallbackVisible;

  useEffect(() => {
    if (visible) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setFallbackVisible(true);
      return;
    }

    const checkVisibility = () => {
      const el = containerRef.current;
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

  return (
    <Tag
      ref={containerRef}
      className={`block overflow-hidden pb-[0.1em] -mb-[0.1em] ${className}`}
    >
      <motion.span
        initial={{ y: '104%', opacity: 0.2 }}
        animate={visible ? { y: '0%', opacity: 1 } : { y: '104%', opacity: 0.2 }}
        transition={{ duration: 0.72, delay, ease: EXPO_OUT }}
        className="inline-block will-change-transform"
      >
        {children}
      </motion.span>
    </Tag>
  );
}
