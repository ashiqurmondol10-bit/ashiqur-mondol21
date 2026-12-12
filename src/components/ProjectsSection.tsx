import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Code2, Eye, FileCode2, Layers } from 'lucide-react';
import { portfolioConfig, type ProjectItem } from '../data/portfolio';
import { CornerGlints } from './CornerGlints';
import { LiquidGlassLens } from './LiquidGlassLens';

type FilterCategory = 'All' | ProjectItem['category'];

const CATEGORIES: FilterCategory[] = ['All', 'Top-Up & Bots', 'Full Stack', 'Media & Infra'];

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem, initialTab?: 'overview' | 'files' | 'flow') => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleProjects =
    activeCategory === 'All'
      ? portfolioConfig.projects
      : portfolioConfig.projects.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-sky-300 uppercase mb-2">
              Projects
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white [text-wrap:balance]">
              Architecture blueprints and inspectable project files.
            </h2>
          </div>

          {/* Interactive category filter controls with Liquid Glass lens */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="relative z-0 inline-flex flex-wrap items-center gap-1 p-1 rounded-2xl sm:rounded-full bg-[#070b14]/95 border border-white/[0.16] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)] self-start lg:self-auto max-w-full"
          >
            {CATEGORIES.map((category) => {
              const selected = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(category)}
                  className={`relative px-3.5 sm:px-4 py-2 sm:py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                    selected
                      ? 'text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {selected && <LiquidGlassLens layoutId="projects-filter-lens" />}
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleProjects.map((project, index) => {
            const hasThumbnail = Boolean(project.thumbnail) && !failedImages[project.id];

            return (
              <motion.article
                key={project.id}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: prefersReducedMotion ? 0 : index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative rounded-[30px] overflow-hidden bg-[#0c1220]/90 hover:bg-[#11192c]/95 backdrop-blur-xl border border-white/[0.15] hover:border-white/[0.25] transition-colors duration-200 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.88),inset_0_1px_0_0_rgba(255,255,255,0.14)] flex flex-col"
              >
                <CornerGlints accent={index % 2 === 0 ? 'blue' : 'violet'} />
                {/* Thumbnail Preview */}
                <button
                  type="button"
                  onClick={() => onSelectProject(project, 'overview')}
                  aria-label={`Inspect ${project.title} details`}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#090F20] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-400"
                >
                  {hasThumbnail && project.thumbnail ? (
                    <img
                      src={project.thumbnail}
                      alt={`${project.title} interface preview`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  ) : (
                    /* Bespoke architectural schematic fallback */
                    <div className="w-full h-full p-6 sm:p-8 flex flex-col justify-between bg-gradient-to-br from-[#0D1630] via-[#091024] to-[#060913]">
                      <div className="flex items-center justify-between text-xs font-mono text-slate-300">
                        <span>wp-fastcgi-edge.conf</span>
                        <span>Cloudflare + Nginx</span>
                      </div>
                      <div className="my-auto py-4">
                        <div className="grid grid-cols-3 gap-3 items-center text-center">
                          <div className="p-3 rounded-xl border border-white/[0.14] bg-white/[0.04]">
                            <Layers className="w-5 h-5 text-sky-300 mx-auto mb-1.5" aria-hidden="true" />
                            <p className="text-xs font-medium text-slate-100">Edge Cache</p>
                          </div>
                          <div className="p-3 rounded-xl border border-blue-400/35 bg-blue-500/[0.12]">
                            <Code2 className="w-5 h-5 text-blue-300 mx-auto mb-1.5" aria-hidden="true" />
                            <p className="text-xs font-medium text-white">FastCGI PHP</p>
                          </div>
                          <div className="p-3 rounded-xl border border-white/[0.14] bg-white/[0.04]">
                            <Eye className="w-5 h-5 text-indigo-300 mx-auto mb-1.5" aria-hidden="true" />
                            <p className="text-xs font-medium text-slate-100">Clean Theme</p>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-xs text-slate-300 border-t border-white/[0.1] pt-3">
                        <span>Zero page-builder overhead</span>
                        <span className="font-mono text-sky-300">Architecture</span>
                      </div>
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-[#060913]/75 via-transparent to-transparent pointer-events-none" />
                </button>

                {/* Content */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-6">
                  <div>
                    {/* Quiet unboxed metadata line */}
                    <div className="flex items-center gap-2 text-xs text-slate-300 mb-2">
                      <span className="text-sky-300 font-semibold">{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.status}</span>
                    </div>

                    <h3 className="font-display text-xl font-semibold text-white tracking-tight">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-sm sm:text-[15px] text-slate-200 leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  <div className="space-y-4">
                    {/* Unboxed tech stack metadata */}
                    <p className="text-xs font-mono text-slate-300 leading-relaxed">
                      {project.stack.join(' · ')}
                    </p>

                    <div className="pt-4 border-t border-white/[0.1] flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project, 'overview')}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold text-white bg-white/[0.1] hover:bg-white/[0.18] border border-white/[0.18] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                        >
                          <span>Inspect Overview</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
                        </button>

                        <button
                          type="button"
                          onClick={() => onSelectProject(project, 'files')}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold text-sky-200 hover:text-white bg-blue-500/[0.16] hover:bg-blue-500/[0.28] border border-sky-400/35 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                        >
                          <FileCode2 className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
                          <span>Project Files ({project.files.length})</span>
                        </button>
                      </div>

                      <div className="flex items-center gap-3 text-xs font-medium">
                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-sky-300 hover:text-white transition-colors"
                          >
                            <span>Live Demo</span>
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        ) : null}

                        {project.sourceUrl ? (
                          <a
                            href={project.sourceUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-slate-200 hover:text-white transition-colors"
                          >
                            <span>GitHub</span>
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
