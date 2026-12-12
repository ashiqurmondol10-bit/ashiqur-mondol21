import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Check, Clock, Layers } from 'lucide-react';
import { portfolioConfig } from '../data/portfolio';
import { CornerGlints } from './CornerGlints';
import { MagneticButton } from './MagneticButton';

interface ProcessEstimatorSectionProps {
  selectedArchetypeId: string;
  onSelectArchetypeId: (id: string) => void;
  onApplyEstimate: (prefill: { subject: string; message: string }) => void;
}

export function ProcessEstimatorSection({
  selectedArchetypeId,
  onSelectArchetypeId,
  onApplyEstimate,
}: ProcessEstimatorSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  const currentArchetype =
    portfolioConfig.estimatorArchetypes.find((a) => a.id === selectedArchetypeId) ??
    portfolioConfig.estimatorArchetypes[0];

  const [selectedStack, setSelectedStack] = useState<string>(currentArchetype.defaultStackId);
  const [selectedModuleIds, setSelectedModuleIds] = useState<string[]>(['vps-deploy']);

  useEffect(() => {
    setSelectedStack(currentArchetype.defaultStackId);
  }, [currentArchetype.id, currentArchetype.defaultStackId]);

  const toggleModule = (id: string) => {
    setSelectedModuleIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const activeModules = portfolioConfig.estimatorModules.filter((m) =>
    selectedModuleIds.includes(m.id)
  );
  const extraWeeksTotal = activeModules.reduce((sum, item) => sum + item.extraWeeks, 0);
  const minWeeks = Math.ceil(currentArchetype.baseWeeksMin + extraWeeksTotal);
  const maxWeeks = Math.ceil(currentArchetype.baseWeeksMax + extraWeeksTotal);

  const combinedDeliverables = [
    ...currentArchetype.baseDeliverables,
    ...activeModules.map((m) => m.deliverable),
  ];

  const handleSendScope = () => {
    const moduleNames =
      activeModules.length > 0 ? activeModules.map((m) => m.label).join(', ') : 'Core modules only';
    const message = [
      `Platform Type: ${currentArchetype.label}`,
      `Preferred Stack: ${selectedStack}`,
      `Selected Add-Ons: ${moduleNames}`,
      `Estimated Sprint Window: ${minWeeks}–${maxWeeks} Weeks`,
      '',
      'Additional requirements / target launch date:',
    ].join('\n');

    onApplyEstimate({
      subject: `Project Scope: ${currentArchetype.label} (${selectedStack})`,
      message,
    });
  };

  return (
    <section id="estimator" className="py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Part 1: Structured 5-Stage Agency Delivery Lifecycle */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-sky-300 uppercase mb-2">
                Delivery Lifecycle
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white [text-wrap:balance]">
                From discovery to hardened VPS launch in structured sprints.
              </h2>
            </div>
            <p className="text-sm text-slate-300 max-w-sm leading-relaxed">
              Clear milestones, weekly builds, and transparent source code handoff.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
            {portfolioConfig.processSteps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.35,
                  delay: prefersReducedMotion ? 0 : index * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="rounded-2xl p-5 bg-[#0c1220]/92 border border-white/[0.15] flex flex-col justify-between gap-3"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-sky-300 tabular-nums">
                    {step.number}
                  </span>
                  <h3 className="mt-2 font-display text-base font-semibold text-white">
                    {step.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{step.summary}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Part 2: Interactive Project Scope & Timeline Estimator */}
        <div className="relative overflow-hidden rounded-[32px] p-6 sm:p-8 lg:p-10 bg-[#0c1220]/92 backdrop-blur-xl border border-white/[0.16] shadow-[0_28px_72px_-24px_rgba(0,0,0,0.88),inset_0_1px_0_0_rgba(255,255,255,0.14)]">
          <CornerGlints accent="blue" />

          <div className="mb-8 max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-sky-300 uppercase mb-2">
              Project Scope Estimator
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white [text-wrap:balance]">
              Configure your platform requirements &amp; preview timeline.
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Controls */}
            <div className="lg:col-span-7 space-y-7">
              {/* Step 1: Platform Type */}
              <div>
                <p className="text-sm font-semibold text-white mb-3">
                  1. Choose Platform Archetype
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {portfolioConfig.estimatorArchetypes.map((arch) => {
                    const active = arch.id === currentArchetype.id;
                    return (
                      <button
                        key={arch.id}
                        type="button"
                        onClick={() => onSelectArchetypeId(arch.id)}
                        aria-pressed={active}
                        className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                          active
                            ? 'bg-blue-600/25 border-sky-400 text-white shadow-[0_6px_18px_-6px_rgba(59,130,246,0.5)]'
                            : 'bg-[#070b14] border-white/[0.16] text-slate-200 hover:border-white/[0.3] hover:text-white'
                        }`}
                      >
                        {arch.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Preferred Stack */}
              <div>
                <p className="text-sm font-semibold text-white mb-3">
                  2. Preferred Framework Stack
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {portfolioConfig.estimatorStacks.map((stack) => {
                    const active = stack === selectedStack;
                    return (
                      <button
                        key={stack}
                        type="button"
                        onClick={() => setSelectedStack(stack)}
                        aria-pressed={active}
                        className={`px-3.5 py-2 rounded-xl text-xs font-mono font-medium border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                          active
                            ? 'bg-sky-500/20 border-sky-400 text-sky-200'
                            : 'bg-[#070b14] border-white/[0.16] text-slate-300 hover:border-white/[0.3] hover:text-white'
                        }`}
                      >
                        {stack}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Add-on Modules */}
              <div>
                <p className="text-sm font-semibold text-white mb-3">
                  3. Select Automation &amp; Infrastructure Modules
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {portfolioConfig.estimatorModules.map((mod) => {
                    const checked = selectedModuleIds.includes(mod.id);
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => toggleModule(mod.id)}
                        aria-pressed={checked}
                        className={`flex items-center justify-between gap-3 px-4 py-3 rounded-xl border text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                          checked
                            ? 'bg-[#121e38] border-sky-400/60 text-white'
                            : 'bg-[#070b14] border-white/[0.15] text-slate-200 hover:border-white/[0.28]'
                        }`}
                      >
                        <span className="text-xs sm:text-sm font-medium">{mod.label}</span>
                        <span
                          className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                            checked
                              ? 'bg-blue-500 border-sky-300 text-white'
                              : 'border-white/25 bg-transparent'
                          }`}
                        >
                          {checked && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Scope Summary Panel */}
            <div className="lg:col-span-5 rounded-2xl p-6 bg-[#070b14] border border-white/[0.16] space-y-5">
              <div>
                <p className="text-xs font-medium text-sky-300">{currentArchetype.label}</p>
                <p className="mt-1.5 text-sm text-slate-200 leading-relaxed">
                  {currentArchetype.summary}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/[0.1]">
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-300 mb-1">
                    <Clock className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
                    <span>Estimated Window</span>
                  </div>
                  <p className="font-display text-xl font-bold text-white tabular-nums">
                    {minWeeks}–{maxWeeks} Weeks
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-300 mb-1">
                    <Layers className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
                    <span>Target Stack</span>
                  </div>
                  <p className="font-mono text-xs sm:text-sm font-semibold text-sky-200 leading-snug">
                    {selectedStack}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.1]">
                <p className="text-xs font-semibold text-white mb-2.5">
                  Included Engineering Deliverables
                </p>
                <ul className="space-y-2">
                  {combinedDeliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-slate-200">
                      <Check className="w-4 h-4 text-sky-300 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2">
                <MagneticButton
                  onClick={handleSendScope}
                  className="w-full px-5 py-3 min-h-[44px] rounded-full text-sm font-semibold text-white bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-400 hover:to-indigo-400 border border-white/25 shadow-[0_12px_28px_-10px_rgba(59,130,246,0.65)]"
                >
                  <span>Send Scope to Inquiry</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
