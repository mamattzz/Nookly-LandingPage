import { motion, useReducedMotion } from 'motion/react';
import type { PetKey } from '../i18n/content';

export type MochiMood = 'idle' | 'calm' | 'sleep' | 'happy';

interface MochiSvgProps {
  pet: PetKey;
  mood: MochiMood;
  size?: number;
  className?: string;
}

/**
 * Minimal, calm vector Mochi Pet Companion inspired by MochiPetCompanion.kt.
 * Renders cleanly at any DPR with zero heavy bitmaps and respects prefers-reduced-motion.
 */
export function MochiSvg({ pet, mood, size = 64, className }: MochiSvgProps) {
  const reduced = useReducedMotion();

  const palette = {
    owl: { body: '#EDE5DA', belly: '#FBF8F3', ear: '#B08D72', cheek: '#E5A89C', ink: '#3F342C' },
    capybara: { body: '#D9BEA2', belly: '#EFE0CE', ear: '#9C7B5C', cheek: '#E3A494', ink: '#3B2F25' },
    cat: { body: '#F2ECE4', belly: '#FFFFFF', ear: '#D6A692', cheek: '#E8AEB2', ink: '#3B3230' },
    dog: { body: '#EBD7BD', belly: '#FAF3E8', ear: '#B58962', cheek: '#E5A69A', ink: '#3D3026' },
  }[pet];

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      animate={
        reduced
          ? undefined
          : mood === 'happy'
            ? { scaleX: [1, 1.07, 0.96, 1], scaleY: [1, 0.93, 1.05, 1] }
            : { y: [0, -1.5, 0] }
      }
      transition={
        mood === 'happy'
          ? { duration: 0.42, ease: [0.23, 1, 0.32, 1] }
          : { duration: 4.2, repeat: Infinity, ease: 'easeInOut' }
      }
    >
      {/* Subtle ground shadow */}
      <ellipse cx="40" cy="69" rx="22" ry="4" fill="currentColor" opacity="0.1" />

      {/* Ears / head silhouettes per companion */}
      {pet === 'owl' && (
        <>
          <path d="M22 28L18 16L31 23Z" fill={palette.ear} stroke={palette.ink} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M58 28L62 16L49 23Z" fill={palette.ear} stroke={palette.ink} strokeWidth="2.2" strokeLinejoin="round" />
        </>
      )}
      {pet === 'capybara' && (
        <>
          <circle cx="22" cy="24" r="6" fill={palette.ear} stroke={palette.ink} strokeWidth="2.2" />
          <circle cx="58" cy="24" r="6" fill={palette.ear} stroke={palette.ink} strokeWidth="2.2" />
          {/* Tiny yuzu on head */}
          <circle cx="40" cy="14" r="5.5" fill="#E6A93B" stroke={palette.ink} strokeWidth="1.8" />
          <path d="M40 9C42.5 7 45 7.5 46 9.5C43.5 10.5 41.5 10.5 40 9Z" fill="#5B8F56" />
        </>
      )}
      {pet === 'cat' && (
        <>
          <path d="M20 30L18 14L33 22Z" fill={palette.body} stroke={palette.ink} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M60 30L62 14L47 22Z" fill={palette.body} stroke={palette.ink} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M22 26L21 18L29 22Z" fill={palette.ear} />
          <path d="M58 26L59 18L51 22Z" fill={palette.ear} />
        </>
      )}
      {pet === 'dog' && (
        <>
          <ellipse cx="17" cy="36" rx="6.5" ry="12" transform="rotate(14 17 36)" fill={palette.ear} stroke={palette.ink} strokeWidth="2.2" />
          <ellipse cx="63" cy="36" rx="6.5" ry="12" transform="rotate(-14 63 36)" fill={palette.ear} stroke={palette.ink} strokeWidth="2.2" />
        </>
      )}

      {/* Plump mochi body */}
      <path
        d="M16 47C16 29 25 20 40 20C55 20 64 29 64 47C64 60 55 67 40 67C25 67 16 60 16 47Z"
        fill={palette.body}
        stroke={palette.ink}
        strokeWidth="2.4"
      />

      {/* Soft belly patch */}
      <ellipse cx="40" cy="54" rx="14" ry="9" fill={palette.belly} opacity="0.88" />

      {/* Cheeks */}
      <ellipse cx="26" cy="46" rx="4.2" ry="2.6" fill={palette.cheek} opacity="0.7" />
      <ellipse cx="54" cy="46" rx="4.2" ry="2.6" fill={palette.cheek} opacity="0.7" />

      {/* Eyes by mood */}
      {mood === 'sleep' && (
        <>
          <path d="M27 40C29 42.5 32 42.5 34 40" stroke={palette.ink} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M46 40C48 42.5 51 42.5 53 40" stroke={palette.ink} strokeWidth="2.2" strokeLinecap="round" />
          {/* Cozy tiny z */}
          <text
            x="61"
            y="25"
            fill={palette.ink}
            fontSize="9"
            fontWeight="600"
            opacity="0.7"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            z
          </text>
          <text
            x="67"
            y="18"
            fill={palette.ink}
            fontSize="7"
            fontWeight="500"
            opacity="0.5"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            z
          </text>
        </>
      )}

      {mood === 'happy' && (
        <>
          <path d="M27 41C29 37.5 32 37.5 34 41" stroke={palette.ink} strokeWidth="2.3" strokeLinecap="round" />
          <path d="M46 41C48 37.5 51 37.5 53 41" stroke={palette.ink} strokeWidth="2.3" strokeLinecap="round" />
        </>
      )}

      {mood === 'calm' && (
        <>
          <path d="M27 39.5H34" stroke={palette.ink} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M46 39.5H53" stroke={palette.ink} strokeWidth="2.2" strokeLinecap="round" />
        </>
      )}

      {mood === 'idle' && (
        <>
          <circle cx="30.5" cy="39.5" r="2.7" fill={palette.ink} />
          <circle cx="49.5" cy="39.5" r="2.7" fill={palette.ink} />
          <circle cx="31.3" cy="38.6" r="0.9" fill="#FFFFFF" />
          <circle cx="50.3" cy="38.6" r="0.9" fill="#FFFFFF" />
        </>
      )}

      {/* Nose / beak */}
      {pet === 'owl' ? (
        <path d="M37.5 43L40 46.5L42.5 43Z" fill="#D49557" stroke={palette.ink} strokeWidth="1.5" strokeLinejoin="round" />
      ) : pet === 'capybara' ? (
        <g>
          <ellipse cx="40" cy="44" rx="5.5" ry="3.8" fill={palette.ear} opacity="0.45" />
          <path d="M38 43.5L40 45L42 43.5" stroke={palette.ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ) : (
        <path d="M37.5 44C38.5 45.8 39.5 45.8 40 44.5C40.5 45.8 41.5 45.8 42.5 44" stroke={palette.ink} strokeWidth="1.9" strokeLinecap="round" />
      )}
    </motion.svg>
  );
}
