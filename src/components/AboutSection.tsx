import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Laptop } from 'lucide-react';
import { portfolioConfig } from '../data/portfolio';
import { CornerGlints } from './CornerGlints';

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-sky-300 uppercase mb-2">
            About Me
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white [text-wrap:balance]">
            {portfolioConfig.about.heading}
          </h2>
        </div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-[32px] bg-[#0c1220]/90 backdrop-blur-xl border border-white/[0.15] shadow-[0_28px_72px_-24px_rgba(0,0,0,0.88),inset_0_1px_0_0_rgba(255,255,255,0.14)] overflow-hidden"
        >
          <CornerGlints accent="violet" />
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left: Workspace Photograph */}
            <div className="lg:col-span-5 relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:min-h-full bg-[#090F20]">
              {!imgError ? (
                <img
                  src={portfolioConfig.workspaceImageUrl}
                  alt="Ashiqur Rahman's dark-mode software engineering workspace"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full lg:absolute lg:inset-0 object-cover"
                />
              ) : (
                <div className="w-full h-full min-h-[260px] flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#0F172A] to-[#080E1E]">
                  <Laptop className="w-10 h-10 text-sky-300/80 mb-3" aria-hidden="true" />
                  <p className="font-display text-base font-medium text-white">Engineering Desk</p>
                  <p className="text-xs text-slate-300 mt-1">Dhaka, Bangladesh</p>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#060913]/85 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#090E1D]/60 pointer-events-none" />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-slate-200">
                <span className="font-medium">Workspace · {portfolioConfig.location}</span>
                <span className="font-mono text-slate-300">Full Stack &amp; Infra</span>
              </div>
            </div>

            {/* Right: Bio, Philosophy & Specializations */}
            <div className="lg:col-span-7 p-6 sm:p-9 lg:p-11 flex flex-col justify-between gap-8">
              <div className="space-y-4 text-[15px] sm:text-base text-slate-200 leading-[1.68]">
                {portfolioConfig.about.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="pt-6 border-t border-white/[0.1]">
                <h3 className="font-display text-sm font-semibold text-white mb-1.5">
                  {portfolioConfig.about.philosophyTitle}
                </h3>
                <p className="text-sm sm:text-[15px] text-slate-200/95 leading-relaxed">
                  {portfolioConfig.about.philosophyBody}
                </p>
              </div>

              <div className="pt-6 border-t border-white/[0.1]">
                <h3 className="font-display text-sm font-semibold text-white mb-4">
                  What I Build &amp; Manage
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-slate-200">
                  {portfolioConfig.specializations.map((spec) => (
                    <li key={spec} className="flex items-baseline gap-2.5">
                      <span className="text-sky-300 font-mono text-xs font-semibold" aria-hidden="true">
                        /
                      </span>
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
