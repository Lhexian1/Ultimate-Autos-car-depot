import { useEffect, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useLocation } from 'react-router-dom';
import { smoothScrollToElement } from '../../utils/navigation';

const EASE_LUXURY = [0.22, 1, 0.36, 1] as const;

export function PageTransition({ children }: { children: ReactNode }) {
  const { pathname, hash } = useLocation();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const cleanHash = hash.replace(/^#/, '').trim();
    if (!cleanHash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    let cancelled = false;
    let attempts = 0;
    let timerId: number | null = null;

    const tryScroll = () => {
      if (cancelled) return;
      const scrolled = smoothScrollToElement(cleanHash, 76, Boolean(prefersReducedMotion));
      if (!scrolled && attempts < 20) {
        attempts += 1;
        timerId = window.setTimeout(tryScroll, 40);
      }
    };

    timerId = window.setTimeout(tryScroll, prefersReducedMotion ? 10 : 80);
    return () => {
      cancelled = true;
      if (timerId !== null) window.clearTimeout(timerId);
    };
  }, [pathname, hash, prefersReducedMotion]);

  if (prefersReducedMotion) {
    return <div key={pathname}>{children}</div>;
  }

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.16, ease: EASE_LUXURY }}
    >
      {children}
    </motion.div>
  );
}
