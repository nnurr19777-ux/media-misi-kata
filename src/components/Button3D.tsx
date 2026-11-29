import { motion, useReducedMotion } from 'motion/react';
import { ReactNode } from 'react';

interface Button3DProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'yellow' | 'sky' | 'green' | 'orange' | 'purple' | 'cream';
  className?: string;
  disabled?: boolean;
  pulse?: boolean;
  type?: 'button' | 'submit';
  ariaLabel?: string;
}

const VARIANT_STYLES: Record<NonNullable<Button3DProps['variant']>, string> = {
  yellow:
    'bg-[#FFD54F] text-[#2D3047] border-2 border-[#E6A800] shadow-[0_6px_0_#D99B00] active:shadow-[0_2px_0_#D99B00]',
  sky:
    'bg-[#4FC3F7] text-[#2D3047] border-2 border-[#0288D1] shadow-[0_6px_0_#0288D1] active:shadow-[0_2px_0_#0288D1]',
  green:
    'bg-[#81C784] text-[#2D3047] border-2 border-[#2E7D32] shadow-[0_6px_0_#388E3C] active:shadow-[0_2px_0_#388E3C]',
  orange:
    'bg-[#FF8A65] text-[#2D3047] border-2 border-[#D84315] shadow-[0_6px_0_#D84315] active:shadow-[0_2px_0_#D84315]',
  purple:
    'bg-[#B39DDB] text-[#2D3047] border-2 border-[#5E35B1] shadow-[0_6px_0_#5E35B1] active:shadow-[0_2px_0_#5E35B1]',
  cream:
    'bg-[#FFF8E1] text-[#2D3047] border-2 border-[#D4C494] shadow-[0_6px_0_#C2B078] active:shadow-[0_2px_0_#C2B078]',
};

export function Button3D({
  children,
  onClick,
  variant = 'yellow',
  className = '',
  disabled = false,
  pulse = false,
  type = 'button',
  ariaLabel,
}: Button3DProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.button
      type={type}
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={onClick}
      whileHover={disabled || prefersReduced ? undefined : { scale: 1.05 }}
      whileTap={disabled || prefersReduced ? undefined : { y: 4, scale: 0.98 }}
      animate={
        pulse && !disabled && !prefersReduced
          ? { scale: [1, 1.04, 1] }
          : undefined
      }
      transition={
        pulse && !disabled && !prefersReduced
          ? { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }
          : { duration: 0.15 }
      }
      className={`min-h-[64px] px-7 py-3 rounded-2xl font-display font-bold text-2xl tracking-wide inline-flex items-center justify-center gap-3 cursor-pointer select-none transition-colors whitespace-nowrap shrink-0 focus-visible:outline-4 focus-visible:outline-[#2D3047] disabled:opacity-50 disabled:cursor-not-allowed ${VARIANT_STYLES[variant]} ${className}`}
    >
      {children}
    </motion.button>
  );
}
