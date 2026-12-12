import { motion } from 'motion/react';

interface LiquidGlassLensProps {
  layoutId: string;
  className?: string;
}

/**
 * Apple Liquid Glass refractive sliding capsule lens.
 * Features a dark translucent core surrounded by crisp top/bottom specular bevels.
 */
export function LiquidGlassLens({ layoutId, className = '' }: LiquidGlassLensProps) {
  return (
    <motion.span
      layoutId={layoutId}
      transition={{ type: 'spring', stiffness: 400, damping: 32, mass: 0.8 }}
      aria-hidden="true"
      className={`absolute inset-0 -z-10 rounded-full border border-white/35 bg-gradient-to-b from-white/[0.18] via-[#090d17]/88 to-white/[0.09] shadow-[0_8px_22px_-4px_rgba(0,0,0,0.82),inset_0_1.5px_2px_rgba(255,255,255,0.62),inset_0_-1.5px_2px_rgba(255,255,255,0.22),inset_1px_0_2px_rgba(147,197,253,0.3)] backdrop-blur-md ${className}`}
    />
  );
}
