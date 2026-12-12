import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  FileCode2,
  FolderOpen,
  Upload,
  X,
} from 'lucide-react';
import type { ProjectFileItem, ProjectItem } from '../data/portfolio';
import { LiquidGlassLens } from './LiquidGlassLens';

type ModalTab = 'overview' | 'files' | 'flow';

interface ProjectModalProps {
  project: ProjectItem | null;
  initialTab?: ModalTab;
  onClose: () => void;
}

function detectLanguageFromName(filename: string): string {
  const ext = filename.split('.').pop()?.toLowerCase() ?? '';
  switch (ext) {
    case 'php':
      return 'php';
    case 'py':
      return 'python';
    case 'ts':
    case 'tsx':
      return 'tsx';
    case 'js':
    case 'jsx':
      return 'javascript';
    case 'conf':
      return 'nginx';
    case 'sql':
      return 'sql';
    case 'json':
      return 'json';
    case 'css':
      return 'css';
    case 'html':
      return 'html';
    default:
      return 'text';
  }
}

export function ProjectModal({ project, initialTab = 'overview', onClose }: ProjectModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const localFileInputRef = useRef<HTMLInputElement>(null);

  const [activeTab, setActiveTab] = useState<ModalTab>(initialTab);
  const [selectedFileIndex, setSelectedFileIndex] = useState(0);
  const [localFilesByProject, setLocalFilesByProject] = useState<Record<string, ProjectFileItem[]>>({});
  const [copiedCode, setCopiedCode] = useState(false);
  const [fileUploadNotice, setFileUploadNotice] = useState<string | null>(null);

  useEffect(() => {
    setActiveTab(initialTab);
    setSelectedFileIndex(0);
    setCopiedCode(false);
    setFileUploadNotice(null);
  }, [project?.id, initialTab]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  const flowSteps = project?.flowSteps ?? [];
  const baseFiles = project?.files ?? [];
  const customFiles = project ? localFilesByProject[project.id] ?? [] : [];
  const allFiles = [...baseFiles, ...customFiles];
  const activeFile = allFiles[selectedFileIndex] ?? allFiles[0] ?? null;

  const handleCopyCode = async () => {
    if (!activeFile) return;
    try {
      await navigator.clipboard.writeText(activeFile.content);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      // Ignore clipboard restriction
    }
  };

  const handleLoadLocalFiles = (e: ChangeEvent<HTMLInputElement>) => {
    if (!project) return;
    const selected = Array.from(e.target.files ?? []);
    if (selected.length === 0) return;

    setFileUploadNotice(null);

    selected.forEach((file) => {
      if (file.size > 512 * 1024) {
        setFileUploadNotice(`Skipped "${file.name}" (exceeds 512 KB text preview limit).`);
        return;
      }

      const reader = new FileReader();
      reader.onload = () => {
        const text = typeof reader.result === 'string' ? reader.result : '';
        if (!text) return;

        const nextItem: ProjectFileItem = {
          path: `local/${file.name}`,
          language: detectLanguageFromName(file.name),
          summary: `Loaded locally (${Math.max(1, Math.round(file.size / 1024))} KB)`,
          content: text,
        };

        setLocalFilesByProject((prev) => {
          const existing = prev[project.id] ?? [];
          const updated = [...existing, nextItem];
          setSelectedFileIndex(baseFiles.length + updated.length - 1);
          return { ...prev, [project.id]: updated };
        });
      };
      reader.readAsText(file);
    });

    e.target.value = '';
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[28px] bg-[#0a0f1d]/98 backdrop-blur-2xl border border-white/[0.16] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.92),inset_0_1px_0_0_rgba(255,255,255,0.14)] p-5 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/[0.08] hover:bg-white/[0.16] border border-white/[0.16] flex items-center justify-center text-slate-100 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="pr-12">
              <div className="flex items-center gap-2 text-xs text-slate-300 mb-2">
                <span className="text-sky-300 font-semibold">{project.category}</span>
                <span aria-hidden="true">·</span>
                <span>{project.status}</span>
              </div>

              <h3 id="project-modal-title" className="font-display text-2xl font-semibold text-white tracking-tight">
                {project.title}
              </h3>
            </div>

            {/* Segmented Mode Switch: Overview | Project Files | Architecture Flow */}
            <div
              role="tablist"
              aria-label="Project inspection view"
              className="relative z-0 mt-6 inline-flex flex-wrap items-center gap-1 p-1 rounded-2xl sm:rounded-full bg-[#060a14] border border-white/[0.16]"
            >
              <button
                role="tab"
                type="button"
                aria-selected={activeTab === 'overview'}
                onClick={() => setActiveTab('overview')}
                className={`relative px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  activeTab === 'overview'
                    ? 'text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {activeTab === 'overview' && <LiquidGlassLens layoutId="modal-view-lens" />}
                Overview
              </button>

              <button
                role="tab"
                type="button"
                aria-selected={activeTab === 'files'}
                onClick={() => setActiveTab('files')}
                className={`relative inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  activeTab === 'files'
                    ? 'text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {activeTab === 'files' && <LiquidGlassLens layoutId="modal-view-lens" />}
                <FileCode2 className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
                <span>Project Files ({allFiles.length})</span>
              </button>

              {flowSteps.length > 0 && (
                <button
                  role="tab"
                  type="button"
                  aria-selected={activeTab === 'flow'}
                  onClick={() => setActiveTab('flow')}
                  className={`relative px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    activeTab === 'flow'
                      ? 'text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {activeTab === 'flow' && <LiquidGlassLens layoutId="modal-view-lens" />}
                  Architecture Flow
                </button>
              )}
            </div>

            {activeTab === 'overview' && (
              <div className="mt-6 space-y-6">
                {project.thumbnail && (
                  <div className="rounded-2xl overflow-hidden border border-white/[0.12] bg-[#060913]">
                    <img
                      src={project.thumbnail}
                      alt={`${project.title} interface preview`}
                      referrerPolicy="no-referrer"
                      className="w-full max-h-[340px] object-cover"
                    />
                  </div>
                )}

                <div>
                  <h4 className="font-display text-sm font-semibold text-white mb-1.5">Overview</h4>
                  <p className="text-sm sm:text-[15px] text-slate-200 leading-relaxed">{project.summary}</p>
                </div>

                <div>
                  <h4 className="font-display text-sm font-semibold text-white mb-1.5">
                    Architecture Notes
                  </h4>
                  <p className="text-sm sm:text-[15px] text-slate-200 leading-relaxed">
                    {project.architectureNote}
                  </p>
                </div>

                <div>
                  <h4 className="font-display text-sm font-semibold text-white mb-2.5">
                    Engineering Highlights
                  </h4>
                  <ul className="space-y-2">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                        <CheckCircle2 className="w-4 h-4 text-sky-300 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'files' && (
              <div className="mt-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs sm:text-sm text-slate-300 flex items-center gap-2">
                    <FolderOpen className="w-4 h-4 text-sky-300 shrink-0" aria-hidden="true" />
                    <span>Browse project source files or open local files to preview cleanly.</span>
                  </p>

                  <div>
                    <input
                      ref={localFileInputRef}
                      type="file"
                      multiple
                      accept=".php,.py,.ts,.tsx,.js,.jsx,.json,.conf,.css,.html,.md,.txt,.sql,.yml,.yaml,.sh"
                      onChange={handleLoadLocalFiles}
                      className="sr-only"
                    />
                    <button
                      type="button"
                      onClick={() => localFileInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold text-white bg-white/[0.08] hover:bg-white/[0.16] border border-white/[0.18] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                    >
                      <Upload className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
                      <span>Open Local File</span>
                    </button>
                  </div>
                </div>

                {fileUploadNotice && (
                  <p className="text-xs text-amber-300" role="status">
                    {fileUploadNotice}
                  </p>
                )}

                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
                  {/* Left File Tree List */}
                  <div className="md:col-span-4 rounded-2xl bg-[#060a14] border border-white/[0.14] p-2.5 space-y-1.5 max-h-[380px] overflow-y-auto">
                    {allFiles.map((file, idx) => {
                      const isSelected = idx === selectedFileIndex;
                      return (
                        <button
                          key={`${file.path}-${idx}`}
                          type="button"
                          onClick={() => {
                            setSelectedFileIndex(idx);
                            setCopiedCode(false);
                          }}
                          className={`w-full text-left rounded-xl p-3 transition-colors border ${
                            isSelected
                              ? 'bg-[#121c33] border-sky-400/45 text-white'
                              : 'bg-transparent hover:bg-white/[0.05] border-transparent text-slate-200'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-xs font-medium truncate">
                              {file.path}
                            </span>
                            <span className="font-mono text-[11px] uppercase text-sky-300 shrink-0">
                              {file.language}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-slate-300 line-clamp-2 leading-snug">
                            {file.summary}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  {/* Right Code Viewer */}
                  <div className="md:col-span-8 rounded-2xl bg-[#050811] border border-white/[0.15] overflow-hidden flex flex-col">
                    {activeFile ? (
                      <>
                        <div className="flex items-center justify-between gap-3 px-4 py-2.5 bg-[#0b1120] border-b border-white/[0.12]">
                          <div className="min-w-0">
                            <p className="font-mono text-xs font-medium text-white truncate">
                              {activeFile.path}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={handleCopyCode}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-100 hover:text-white bg-white/[0.08] hover:bg-white/[0.16] border border-white/[0.14] shrink-0 transition-colors"
                          >
                            {copiedCode ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Copy Code</span>
                              </>
                            )}
                          </button>
                        </div>

                        <div className="p-4 overflow-x-auto max-h-[340px] overflow-y-auto">
                          <pre className="font-mono text-[13px] leading-6 text-slate-100">
                            <code>
                              {activeFile.content.split('\n').map((line, lineIdx) => (
                                <div key={lineIdx} className="flex gap-4">
                                  <span className="w-7 text-right select-none text-slate-500 shrink-0 tabular-nums">
                                    {lineIdx + 1}
                                  </span>
                                  <span className="whitespace-pre">{line || ' '}</span>
                                </div>
                              ))}
                            </code>
                          </pre>
                        </div>
                      </>
                    ) : (
                      <div className="p-8 text-center text-sm text-slate-300">
                        No files attached to this project yet.
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'flow' && (
              <div className="mt-6 space-y-3">
                <p className="text-xs sm:text-sm text-slate-300">
                  End-to-end request and delivery pipeline for this architecture:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {flowSteps.map((step, idx) => (
                    <div
                      key={step.stage}
                      className="relative rounded-2xl p-4 bg-[#0d1424] border border-white/[0.14] flex flex-col justify-between gap-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-semibold text-sky-300">
                          {step.stage}
                        </span>
                        {idx < flowSteps.length - 1 && (
                          <ArrowRight className="w-3.5 h-3.5 text-slate-400 hidden sm:inline" aria-hidden="true" />
                        )}
                      </div>
                      <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{step.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-6 pt-4 border-t border-white/[0.1]">
              <p className="text-xs font-mono text-slate-300 mb-4">
                Stack: {project.stack.join(' · ')}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-colors"
                  >
                    <span>Open Live Demo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="text-xs text-slate-300">
                    Edit project URLs &amp; files inside{' '}
                    <code className="font-mono text-sky-300">src/data/portfolio.ts</code>.
                  </span>
                )}

                {project.sourceUrl && (
                  <a
                    href={project.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold text-slate-100 bg-white/[0.08] hover:bg-white/[0.16] border border-white/[0.16] transition-colors"
                  >
                    <span>View Source Code</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
