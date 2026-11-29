import { motion, useReducedMotion } from 'motion/react';

export function ParallaxSky() {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
    >
      {/* Soft drifting cloud 1 */}
      <motion.svg
        viewBox="0 0 180 80"
        className="absolute top-12 left-[6%] w-40 opacity-55"
        animate={{ x: [0, 36, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M35 65h105a22 22 0 0 0 4-43A32 32 0 0 0 82 14a26 26 0 0 0-47 16 18 18 0 0 0 0 35z"
          fill="#FFFFFF"
        />
      </motion.svg>

      {/* Soft drifting cloud 2 */}
      <motion.svg
        viewBox="0 0 180 80"
        className="absolute top-24 right-[10%] w-48 opacity-45"
        animate={{ x: [0, -40, 0] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M35 65h105a22 22 0 0 0 4-43A32 32 0 0 0 82 14a26 26 0 0 0-47 16 18 18 0 0 0 0 35z"
          fill="#FFFFFF"
        />
      </motion.svg>

      {/* Floating leaf 1 */}
      <motion.svg
        viewBox="0 0 40 40"
        className="absolute top-[30%] left-[4%] w-9 opacity-60"
        animate={{ y: [0, 18, 0], rotate: [0, 14, -8, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M8 32C8 14 20 6 34 6c0 14-8 26-26 26z"
          fill="#81C784"
        />
      </motion.svg>

      {/* Floating leaf 2 */}
      <motion.svg
        viewBox="0 0 40 40"
        className="absolute bottom-[20%] right-[5%] w-10 opacity-55"
        animate={{ y: [0, -16, 0], rotate: [0, -16, 10, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M8 32C8 14 20 6 34 6c0 14-8 26-26 26z"
          fill="#81C784"
        />
      </motion.svg>
    </div>
  );
}
