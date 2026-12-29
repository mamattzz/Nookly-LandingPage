import React from 'react';
import { motion, useReducedMotion, type Transition } from 'motion/react';

export const NOOKLY_EASE = [0.23, 1, 0.32, 1] as const;

export const SPRING_CRISP: Transition = {
  type: 'spring',
  bounce: 0,
  duration: 0.34,
};

export const SPRING_PILL: Transition = {
  type: 'spring',
  bounce: 0.14,
  duration: 0.36,
};

export const SPRING_SHEET: Transition = {
  type: 'spring',
  bounce: 0.08,
  duration: 0.38,
};

export const SPRING_POP: Transition = {
  type: 'spring',
  stiffness: 420,
  damping: 26,
};

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  distance?: number;
  className?: string;
}

/**
 * One-shot viewport entrance honoring prefers-reduced-motion.
 * Clickable from frame 0; never animates layout properties.
 */
export function Reveal({
  children,
  delay = 0,
  distance = 12,
  className,
}: RevealProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={
        reduced
          ? { duration: 0.16, ease: NOOKLY_EASE }
          : { duration: 0.42, delay, ease: NOOKLY_EASE }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}
