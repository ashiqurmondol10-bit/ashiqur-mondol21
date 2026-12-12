import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { portfolioConfig, type SkillItem } from '../data/portfolio';
import { TechIcon } from './TechIcons';
import { CornerGlints } from './CornerGlints';
import { LiquidGlassLens } from './LiquidGlassLens';

type SkillFilter = 'All' | SkillItem['category'];

const SKILL_FILTERS: SkillFilter[] = ['All', 'Frontend', 'Backend & Data', 'Infrastructure'];

const SKILL_WORKFLOWS: Record<string, string> = {
  react: 'Component architectures, smooth Motion transitions, accessible modals, and fast Vite SPAs.',
  nextjs: 'Server-rendered React apps, App Router, SEO metadata, and edge-cached dynamic routes.',
  python: 'Backend APIs, FFmpeg media automation scripts, data pipelines, and async background workers.',
  django: 'Structured admin portals, ORM models, secure auth, and scalable Python web platforms.',
  fastapi: 'High-throughput async REST APIs, Pydantic validation, and signed storage microservices.',
  laravel: 'REST APIs, Sanctum auth, queued media jobs, Eloquent query tuning, and Blade/SPA backends.',
  php: 'Clean object-oriented PHP 8+, custom integrations, webhook handlers, and server-side security.',
  nodejs: 'Express APIs, Vite build tooling, SSR utilities, and full-stack TypeScript workflows.',
  javascript: 'Modern ESNext logic, async streams, browser storage, and zero-dependency performance.',
  wordpress: 'Lightweight custom themes, WooCommerce optimization, and bloated-plugin removal.',
  mysql: 'Normalized schemas, composite indexing, migrations, and reliable automated backups.',
  tailwind: 'Responsive mobile-first design systems, glassmorphism surfaces, and clean layout tokens.',
  cloudflare: 'Zero-egress R2 object storage, presigned uploads, DNS routing, and edge cache rules.',
  vps: 'Ubuntu/Debian provisioning, Nginx FastCGI, PHP-FPM, Uvicorn, SSL, and UFW firewalls.',
  git: 'Clean branching workflows, release tagging, and automated Cloudflare Pages / VPS deploys.',
};

interface SkillsSectionProps {
  onInquireSkill: (skillName: string) => void;
}

export function SkillsSection({ onInquireSkill }: SkillsSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [filter, setFilter] = useState<SkillFilter>('All');
  const [selectedSkillId, setSelectedSkillId] = useState<string>('react');

  const filteredSkills =
    filter === 'All'
      ? portfolioConfig.skills
      : portfolioConfig.skills.filter((skill) => skill.category === filter);

  const activeSkill =
    filteredSkills.find((s) => s.id === selectedSkillId) ?? filteredSkills[0] ?? portfolioConfig.skills[0];

  const isOddLastOnMobile = filteredSkills.length % 2 === 1;

  return (
    <section id="skills" className="py-14 sm:py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[28px] sm:rounded-[34px] p-5 sm:p-8 lg:p-10 bg-[#0c1220]/90 backdrop-blur-xl border border-white/[0.15] shadow-[0_28px_72px_-24px_rgba(0,0,0,0.88),inset_0_1px_0_0_rgba(255,255,255,0.14)]">
          <CornerGlints accent="violet" />

          {/* Header + Responsive Filter Bar */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7 sm:mb-9">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-wider text-sky-300 uppercase mb-2">
                Frameworks &amp; Stack
              </p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-white [text-wrap:balance]">
                React, Python, Laravel &amp; Full-Stack Ecosystem
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter technologies by discipline"
              className="relative z-0 inline-flex flex-wrap items-center gap-1 p-1 rounded-2xl sm:rounded-full bg-[#070b14]/95 border border-white/[0.16] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)] self-start lg:self-auto max-w-full"
            >
              {SKILL_FILTERS.map((item) => {
                const selected = filter === item;
                return (
                  <button
                    key={item}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    onClick={() => setFilter(item)}
                    className={`relative px-3.5 sm:px-4 py-2 sm:py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                      selected
                        ? 'text-white'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {selected && <LiquidGlassLens layoutId="skills-filter-lens" />}
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Balanced 2-col (phone), 3-col (tablet), 5-col (desktop) Squircle Tiles */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-5">
            {filteredSkills.map((skill, index) => {
              const isSelected = activeSkill?.id === skill.id;
              const isLastOdd = isOddLastOnMobile && index === filteredSkills.length - 1;
              return (
                <motion.button
                  key={skill.id}
                  type="button"
                  onClick={() => setSelectedSkillId(skill.id)}
                  aria-pressed={isSelected}
                  layout={!prefersReducedMotion}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.35,
                    delay: prefersReducedMotion ? 0 : index * 0.025,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`group rounded-[22px] sm:rounded-[24px] px-3 py-5 sm:px-4 sm:py-6 transition-all duration-200 hover:-translate-y-0.5 flex items-center justify-center text-center gap-3 min-h-[112px] sm:min-h-[132px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                    isLastOdd ? 'col-span-2 sm:col-span-1 flex-row sm:flex-col' : 'flex-col'
                  } ${
                    isSelected
                      ? 'bg-gradient-to-b from-blue-500/[0.24] to-[#11192e] border border-sky-300/55 shadow-[0_16px_36px_-14px_rgba(59,130,246,0.38),inset_0_1px_0_0_rgba(255,255,255,0.25)]'
                      : 'bg-[#111829]/90 hover:bg-[#172036] border border-white/[0.14] hover:border-white/[0.28] shadow-[0_14px_32px_-16px_rgba(0,0,0,0.72),inset_0_1px_0_0_rgba(255,255,255,0.14)]'
                  }`}
                >
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#090e1b] border border-white/[0.14] flex items-center justify-center transition-transform duration-200 group-hover:scale-105 shrink-0">
                    <TechIcon id={skill.id} className="w-7 h-7 sm:w-8 sm:h-8" />
                  </div>

                  <div className={isLastOdd ? 'text-left sm:text-center min-w-0' : 'w-full min-w-0'}>
                    <h3 className="font-display text-sm sm:text-[15px] font-semibold text-white tracking-tight truncate">
                      {skill.name}
                    </h3>
                    <p className="mt-1 text-xs text-slate-300 leading-snug line-clamp-1 hidden lg:block">
                      {skill.note}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Interactive Skill Workflow Detail Bar */}
          {activeSkill && (
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSkill.id}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                transition={{ duration: 0.18 }}
                className="mt-6 pt-5 border-t border-white/[0.12] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#090e1b] border border-white/[0.16] flex items-center justify-center shrink-0">
                    <TechIcon id={activeSkill.id} className="w-6 h-6" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
                      <span className="font-display text-sm font-semibold text-white">
                        {activeSkill.name}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="text-sky-300 font-medium">{activeSkill.category}</span>
                    </div>
                    <p className="mt-1 text-sm text-slate-200 leading-relaxed">
                      {SKILL_WORKFLOWS[activeSkill.id] ?? activeSkill.note}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onInquireSkill(activeSkill.name)}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[42px] rounded-full text-xs font-semibold text-white bg-white/[0.1] hover:bg-white/[0.18] border border-white/[0.2] whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <span>Discuss {activeSkill.name}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
                </button>
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </div>
    </section>
  );
}
