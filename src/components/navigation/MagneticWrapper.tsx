import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { calculateMagneticOffset } from '../../utils/navigation';

interface MagneticWrapperProps {
  children: ReactNode;
  maxPull?: number;
  className?: string;
}

export function MagneticWrapper({
  children,
  maxPull = 5,
  className = '',
}: MagneticWrapperProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isCoarsePointer, setIsCoarsePointer] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 280, damping: 22, mass: 0.35 });
  const y = useSpring(rawY, { stiffness: 280, damping: 22, mass: 0.35 });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(pointer: coarse)');
    setIsCoarsePointer(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsCoarsePointer(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const disabled = Boolean(prefersReducedMotion) || isCoarsePointer;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const offset = calculateMagneticOffset(e.clientX, e.clientY, rect, maxPull, disabled);
    rawX.set(offset.x);
    rawY.set(offset.y);
  };

  const resetOffset = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const hasDisplayOverride = className
    .split(/\s+/)
    .some((token) =>
      ['hidden', 'block', 'inline-block', 'flex', 'grid', 'inline-grid'].includes(token)
    );

  return (
    <motion.div
      ref={containerRef}
      style={disabled ? undefined : { x, y }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetOffset}
      onBlur={resetOffset}
      className={`${hasDisplayOverride ? '' : 'inline-flex '}items-center ${className}`.trim()}
    >
      {children}
    </motion.div>
  );
}
