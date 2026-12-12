import { portfolioConfig } from '../data/portfolio';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.1] bg-[#060913]/80 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-sm text-slate-300">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-display text-sm font-semibold text-white">
            {portfolioConfig.brand}
          </span>
          <span aria-hidden="true">·</span>
          <span>
            {portfolioConfig.founderName} — {portfolioConfig.role}
          </span>
          <span aria-hidden="true">·</span>
          <span>{portfolioConfig.location}</span>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <a href="#solutions" className="hover:text-white transition-colors">
            Solutions
          </a>
          <a href="#projects" className="hover:text-white transition-colors">
            Projects
          </a>
          <a href="#estimator" className="hover:text-white transition-colors">
            Estimator
          </a>
          <a href="#contact" className="hover:text-white transition-colors">
            Contact
          </a>
          <span className="tabular-nums">&copy; {currentYear} {portfolioConfig.brand}</span>
        </div>
      </div>
    </footer>
  );
}
