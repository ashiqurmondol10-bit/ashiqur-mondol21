import { motion, useReducedMotion } from 'motion/react';
import { portfolioConfig } from '../data/portfolio';

export function StatsStrip() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section aria-label="Developer overview metrics" className="pb-12 sm:pb-16 lg:pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-[24px] sm:rounded-[28px] overflow-hidden bg-[#0c1220]/94 backdrop-blur-xl border border-white/[0.15] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85),inset_0_1px_0_0_rgba(255,255,255,0.14)]"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.1]">
            {portfolioConfig.stats.map((stat) => (
              <div
                key={stat.id}
                className="px-4 py-4 sm:px-6 sm:py-6 bg-[#0d1322] flex flex-col justify-between gap-1.5"
              >
                <span className="text-xs font-medium text-sky-300">
                  {stat.label}
                </span>
                <span className="font-display text-lg sm:text-xl font-semibold tracking-tight text-white tabular-nums">
                  {stat.value}
                </span>
                <span className="text-xs text-slate-300">{stat.detail}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
