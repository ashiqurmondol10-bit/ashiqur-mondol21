import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { portfolioConfig } from '../data/portfolio';
import { CornerGlints } from './CornerGlints';

interface ServicesSectionProps {
  onEstimateSolution: (archetypeId: string) => void;
}

export function ServicesSection({ onEstimateSolution }: ServicesSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="solutions" className="py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-sky-300 uppercase mb-2">
              Agency Solutions
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white [text-wrap:balance]">
              Automated commerce, order bots, and full-stack software built to run 24/7.
            </h2>
          </div>
          <p className="text-sm text-slate-300 max-w-sm leading-relaxed">
            Every system is custom engineered for security, high concurrency, and zero-bloat speed.
          </p>
        </div>

        {/* Asymmetric Bento Grid (01 spans 2 columns on tablet/desktop) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {portfolioConfig.services.map((service, index) => (
            <motion.article
              key={service.number}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.42,
                delay: prefersReducedMotion ? 0 : index * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`group relative overflow-hidden rounded-[26px] p-6 sm:p-7 backdrop-blur-xl border transition-colors duration-200 shadow-[0_20px_48px_-24px_rgba(0,0,0,0.85),inset_0_1px_0_0_rgba(255,255,255,0.14)] flex flex-col justify-between gap-6 ${
                service.featuredSpan
                  ? 'sm:col-span-2 lg:col-span-2 bg-gradient-to-br from-[#0f1930]/95 via-[#0c1220]/95 to-[#0c1220]/95 border-sky-400/30 hover:border-sky-400/45'
                  : 'bg-[#0c1220]/92 hover:bg-[#11192c]/95 border-white/[0.15] hover:border-white/[0.24]'
              }`}
            >
              <CornerGlints accent={index % 2 === 0 ? 'blue' : 'violet'} />
              <div>
                <div className="flex items-baseline justify-between gap-4 mb-3.5">
                  <span className="font-mono text-xs font-semibold text-sky-300 tabular-nums">
                    {service.number}
                  </span>
                  {service.featuredSpan && (
                    <span className="text-xs font-medium text-sky-300">
                      Flagship Agency System
                    </span>
                  )}
                </div>

                <h3 className="font-display text-lg sm:text-xl font-semibold text-white tracking-tight mb-2.5">
                  {service.title}
                </h3>

                <p className="text-sm sm:text-[15px] text-slate-200 leading-relaxed max-w-2xl">
                  {service.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.1] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="text-xs text-slate-300 leading-relaxed">
                  {service.deliverables.map((item, idx) => (
                    <span key={item}>
                      {item}
                      {idx < service.deliverables.length - 1 && (
                        <span className="mx-2 text-slate-500" aria-hidden="true">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onEstimateSolution(service.estimatorArchetypeId)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded py-1"
                >
                  <span>Estimate scope</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
