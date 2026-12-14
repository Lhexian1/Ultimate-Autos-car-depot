import { motion, useReducedMotion } from 'motion/react';

const NAV_EASE = [0.22, 1, 0.36, 1] as const;

export function MorphingMenuIcon({
  isOpen,
  className = 'w-5 h-5',
}: {
  isOpen: boolean;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  const duration = prefersReducedMotion ? 0.01 : 0.28;

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <motion.line
        initial={false}
        animate={
          isOpen
            ? { x1: 6, y1: 6, x2: 18, y2: 18 }
            : { x1: 4, y1: 6.5, x2: 20, y2: 6.5 }
        }
        transition={{ duration, ease: NAV_EASE }}
      />
      <motion.line
        initial={false}
        animate={
          isOpen
            ? { x1: 12, y1: 12, x2: 12, y2: 12, opacity: 0 }
            : { x1: 4, y1: 12, x2: 20, y2: 12, opacity: 1 }
        }
        transition={{ duration: duration * 0.75, ease: NAV_EASE }}
      />
      <motion.line
        initial={false}
        animate={
          isOpen
            ? { x1: 6, y1: 18, x2: 18, y2: 6 }
            : { x1: 4, y1: 17.5, x2: 20, y2: 17.5 }
        }
        transition={{ duration, ease: NAV_EASE }}
      />
    </svg>
  );
}

export function AnimatedSearchIcon({
  isOpen,
  className = 'w-4 h-4',
}: {
  isOpen: boolean;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  const duration = prefersReducedMotion ? 0.01 : 0.24;

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <motion.circle
        cx="11"
        cy="11"
        r="7"
        initial={false}
        animate={isOpen ? { scale: 0.88, opacity: 0.25 } : { scale: 1, opacity: 1 }}
        transition={{ duration, ease: NAV_EASE }}
      />
      <motion.line
        initial={false}
        animate={
          isOpen
            ? { x1: 6, y1: 6, x2: 18, y2: 18 }
            : { x1: 20, y1: 20, x2: 16, y2: 16 }
        }
        transition={{ duration, ease: NAV_EASE }}
      />
      <motion.line
        initial={false}
        animate={
          isOpen
            ? { x1: 18, y1: 6, x2: 6, y2: 18, opacity: 1 }
            : { x1: 12, y1: 12, x2: 12, y2: 12, opacity: 0 }
        }
        transition={{ duration, ease: NAV_EASE }}
      />
    </svg>
  );
}

export function AnimatedWishlistIcon({
  hasItems,
  className = 'w-4 h-4',
}: {
  hasItems: boolean;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  const duration = prefersReducedMotion ? 0.01 : 0.25;

  return (
    <motion.svg
      viewBox="0 0 24 24"
      fill={hasItems ? '#C8A45D' : 'none'}
      stroke={hasItems ? '#C8A45D' : 'currentColor'}
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      whileHover={prefersReducedMotion ? undefined : { scale: 1.12 }}
      transition={{ duration, ease: NAV_EASE }}
      aria-hidden="true"
    >
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </motion.svg>
  );
}

export function AnimatedChevronIcon({
  isOpen,
  direction = 'down',
  className = 'w-3.5 h-3.5',
}: {
  isOpen: boolean;
  direction?: 'down' | 'right';
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  const duration = prefersReducedMotion ? 0.01 : 0.22;

  return (
    <motion.svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      animate={{
        rotate: direction === 'down' ? (isOpen ? 180 : 0) : isOpen ? 90 : 0,
      }}
      transition={{ duration, ease: NAV_EASE }}
      aria-hidden="true"
    >
      <path d={direction === 'down' ? 'm6 9 6 6 6-6' : 'm9 18 6-6-6-6'} />
    </motion.svg>
  );
}
