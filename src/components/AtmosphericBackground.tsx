import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';

export function AtmosphericBackground() {
  const prefersReducedMotion = useReducedMotion();
  const [isPointerFine, setIsPointerFine] = useState(false);

  const mouseX = useMotionValue(-600);
  const mouseY = useMotionValue(-600);
  const smoothX = useSpring(mouseX, { stiffness: 85, damping: 24, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 85, damping: 24, mass: 0.5 });

  useEffect(() => {
    if (typeof window === 'undefined' || prefersReducedMotion) return;
    const mq = window.matchMedia('(pointer: fine)');
    setIsPointerFine(mq.matches);
    if (!mq.matches) return;

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - 300);
      mouseY.set(e.clientY - 300);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [mouseX, mouseY, prefersReducedMotion]);

  return (
    <div
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none bg-[#050812]"
      aria-hidden="true"
    >
      {/* Spatial dark obsidian-navy & subtle indigo-violet depth field */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 90% 60% at 50% 0%, rgba(28, 42, 78, 0.52) 0%, rgba(9, 13, 24, 0.92) 62%, #04060e 100%), radial-gradient(circle at 18% 38%, rgba(37, 99, 235, 0.16), transparent 48%), radial-gradient(circle at 82% 32%, rgba(139, 92, 246, 0.14), transparent 48%)',
        }}
      />

      {/* Blurred spatial depth wings behind glass windows */}
      <div className="absolute -left-24 top-0 bottom-0 w-[26vw] bg-gradient-to-r from-[#0d1527]/75 via-[#0d182b]/35 to-transparent blur-2xl" />
      <div className="absolute -right-24 top-0 bottom-0 w-[26vw] bg-gradient-to-l from-[#12162e]/70 via-[#0e1529]/30 to-transparent blur-2xl" />

      {/* Subtle cursor-reactive spatial light on desktop */}
      {isPointerFine && !prefersReducedMotion && (
        <motion.div
          className="fixed top-0 left-0 w-[600px] h-[600px] rounded-full opacity-28 will-change-transform"
          style={{
            x: smoothX,
            y: smoothY,
            background:
              'radial-gradient(circle, rgba(96, 165, 250, 0.11) 0%, rgba(139, 92, 246, 0.04) 42%, transparent 72%)',
          }}
        />
      )}

      {/* Luminous Refractive Glass Sphere (electric blue & violet plasma orb) */}
      <motion.div
        animate={prefersReducedMotion ? undefined : { y: [0, -14, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[11%] right-[-8%] sm:right-[4%] w-52 h-52 sm:w-72 sm:h-72 rounded-full opacity-55"
      >
        {/* Outer cobalt/violet aura */}
        <div
          className="absolute -inset-6 rounded-full blur-2xl opacity-60"
          style={{
            background:
              'radial-gradient(circle, rgba(59, 130, 246, 0.28) 0%, rgba(139, 92, 246, 0.18) 48%, transparent 72%)',
          }}
        />
        {/* Glass orb body */}
        <div
          className="relative w-full h-full rounded-full border border-white/20 overflow-hidden shadow-[inset_0_2px_18px_rgba(255,255,255,0.34),inset_0_-18px_34px_rgba(59,130,246,0.38),0_24px_60px_rgba(37,99,235,0.22)]"
          style={{
            background:
              'radial-gradient(circle at 50% 78%, rgba(147, 197, 253, 0.45) 0%, rgba(59, 130, 246, 0.2) 28%, rgba(15, 23, 42, 0.88) 68%, rgba(6, 9, 19, 0.98) 100%)',
          }}
        >
          {/* Internal refractive violet & blue plasma ribbons */}
          <div
            className="absolute inset-3 rounded-full border border-violet-300/30 rotate-12 opacity-70"
            style={{
              background:
                'conic-gradient(from 140deg at 50% 50%, transparent 0deg, rgba(168, 85, 247, 0.28) 55deg, transparent 130deg, rgba(56, 189, 248, 0.3) 230deg, transparent 320deg)',
            }}
          />
          <div className="absolute inset-6 rounded-full border-t border-l border-white/35 -rotate-12 opacity-70" />
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-20 h-10 rounded-full bg-sky-300/40 blur-lg" />
        </div>
      </motion.div>

      {/* Secondary refractive glass facet & orb */}
      <motion.div
        animate={prefersReducedMotion ? undefined : { y: [0, 14, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        className="absolute bottom-[14%] left-[-6%] sm:left-[3%] w-36 h-36 sm:w-44 sm:h-44 rounded-full border border-white/[0.1] bg-gradient-to-tr from-indigo-500/[0.1] via-sky-400/[0.04] to-white/[0.06] opacity-45"
      />
      <motion.div
        animate={prefersReducedMotion ? undefined : { y: [0, -10, 0], rotate: [12, 22, 12] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
        className="hidden md:block absolute top-[54%] right-[6%] w-20 h-20 rounded-2xl rotate-12 border border-white/[0.1] bg-gradient-to-br from-violet-400/[0.09] via-white/[0.03] to-transparent opacity-40"
      />
    </div>
  );
}
