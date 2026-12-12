import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Download, Printer, X } from 'lucide-react';
import { portfolioConfig } from '../data/portfolio';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvModal({ open, onClose }: CvModalProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handleDownloadTextCv = () => {
    const content = [
      `${portfolioConfig.founderName} (${portfolioConfig.brand})`,
      `${portfolioConfig.role} · ${portfolioConfig.location}`,
      `Email: ${portfolioConfig.emailAddress}`,
      '',
      'PROFILE',
      portfolioConfig.heroIntro,
      ...portfolioConfig.about.paragraphs,
      '',
      'SPECIALIZATIONS',
      ...portfolioConfig.specializations.map((s) => `- ${s}`),
      '',
      'TECHNICAL STACK',
      portfolioConfig.skills.map((s) => s.name).join(' · '),
      '',
      'SOLUTIONS',
      ...portfolioConfig.services.map((s) => `${s.number} ${s.title}: ${s.description}`),
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Ashiq_Studio_Profile.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-modal-title"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0a0f1d]/98 backdrop-blur-2xl border border-white/[0.16] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9),inset_0_1px_0_0_rgba(255,255,255,0.14)] p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/[0.1]">
              <div>
                <p className="text-xs font-semibold text-sky-300 uppercase tracking-wider mb-1">
                  Agency Profile &amp; Lead CV
                </p>
                <h3 id="cv-modal-title" className="font-display text-2xl font-semibold text-white">
                  {portfolioConfig.founderName} — {portfolioConfig.brand}
                </h3>
                <p className="text-sm text-slate-200 mt-0.5">
                  {portfolioConfig.role} · {portfolioConfig.location}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close CV preview"
                className="w-10 h-10 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] border border-white/[0.14] flex items-center justify-center text-slate-100 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-6 space-y-6 text-sm sm:text-[15px] text-slate-200 leading-relaxed">
              <div>
                <h4 className="font-display text-sm font-semibold text-white mb-2">Summary</h4>
                <p>{portfolioConfig.about.paragraphs[0]}</p>
              </div>

              <div>
                <h4 className="font-display text-sm font-semibold text-white mb-2">
                  Core Specializations
                </h4>
                <p className="text-slate-200">
                  {portfolioConfig.specializations.join(' · ')}
                </p>
              </div>

              <div>
                <h4 className="font-display text-sm font-semibold text-white mb-2">
                  Technical Stack
                </h4>
                <p className="font-mono text-xs sm:text-sm text-sky-200 leading-relaxed">
                  {portfolioConfig.skills.map((s) => s.name).join(' · ')}
                </p>
              </div>

              <div>
                <h4 className="font-display text-sm font-semibold text-white mb-2">
                  Direct Contact
                </h4>
                <p className="text-slate-200">
                  Email: {portfolioConfig.emailAddress} · Location: {portfolioConfig.location}
                </p>
              </div>
            </div>

            <div className="pt-5 border-t border-white/[0.1] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                {portfolioConfig.cvPdfUrl ? (
                  <a
                    href={portfolioConfig.cvPdfUrl}
                    download
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-colors"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Download PDF CV</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={handleDownloadTextCv}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-colors"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Download Summary (.txt)</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-100 bg-white/[0.08] hover:bg-white/[0.15] border border-white/[0.14] transition-colors"
                >
                  <Printer className="w-4 h-4 text-sky-300" aria-hidden="true" />
                  <span>Print / Save as PDF</span>
                </button>
              </div>

              {!portfolioConfig.cvPdfUrl && (
                <span className="text-xs text-slate-300">
                  Link a PDF via <code className="font-mono text-sky-300">cvPdfUrl</code> in{' '}
                  <code className="font-mono text-sky-300">portfolio.ts</code>
                </span>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
