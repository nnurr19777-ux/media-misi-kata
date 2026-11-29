import { motion, useReducedMotion } from 'motion/react';

interface CharacterImageProps {
  src: string;
  alt: string;
  className?: string;
  idle?: boolean;
  jump?: boolean;
  blend?: boolean;
}

export function CharacterImage({
  src,
  alt,
  className = 'w-28 h-32',
  idle = true,
  jump = false,
  blend = true,
}: CharacterImageProps) {
  const prefersReduced = useReducedMotion();

  const animateProps = prefersReduced
    ? {}
    : jump
      ? {
          y: [0, -18, 0, -10, 0],
          scale: [1, 1.06, 1, 1.03, 1],
        }
      : idle
        ? {
            y: [0, -6, 0],
            scale: [1, 1.015, 1],
          }
        : {};

  const transitionProps = jump
    ? { duration: 0.75, ease: 'easeInOut' as const }
    : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' as const };

  return (
    <motion.div
      animate={animateProps}
      transition={transitionProps}
      className={`relative overflow-hidden select-none pointer-events-none ${className}`}
    >
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        className={`w-full h-[116%] max-w-none object-cover object-top ${
          blend ? 'mix-blend-multiply' : ''
        }`}
      />
    </motion.div>
  );
}
