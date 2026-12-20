import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useInView } from 'motion/react';

interface RevealProps {
  children: ReactNode;
  delayMs?: number;
  className?: string;
  y?: number;
}

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

export function Reveal({ children, delayMs = 0, className = '', y = 18 }: RevealProps) {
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

  return (
    <div ref={wrapperRef} className={className}>
      <motion.div
        initial={{ opacity: 0, y }}
        animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y }}
        transition={{
          duration: 0.54,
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
