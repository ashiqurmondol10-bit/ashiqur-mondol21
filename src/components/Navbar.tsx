import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { portfolioConfig } from '../data/portfolio';
import { MagneticButton } from './MagneticButton';
import { LiquidGlassLens } from './LiquidGlassLens';

const NAV_LINKS = [
  { id: 'solutions', label: 'Solutions' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Stack' },
  { id: 'estimator', label: 'Estimator' },
  { id: 'contact', label: 'Contact' },
] as const;

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = ['home', ...NAV_LINKS.map((item) => item.id)];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      {/* Strict 3-Zone Top Bar Contract */}
      <div
        className={`pointer-events-auto max-w-5xl mx-auto rounded-full border transition-all duration-200 ${
          scrolled
            ? 'bg-[#080d18]/94 backdrop-blur-2xl border-white/[0.16] shadow-[0_20px_50px_-14px_rgba(0,0,0,0.9),inset_0_1px_0_0_rgba(255,255,255,0.16)]'
            : 'bg-[#0b101e]/88 backdrop-blur-2xl border-white/[0.15] shadow-[0_14px_40px_-12px_rgba(0,0,0,0.78),inset_0_1px_0_0_rgba(255,255,255,0.15)]'
        }`}
      >
        <div className="flex items-center justify-between gap-8 px-4 sm:px-6 h-13 sm:h-14">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="font-display text-base sm:text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded-full px-1 py-1"
          >
            {portfolioConfig.brand}
          </a>

          {/* Zone 2: 5 Clean Single-Line Nav Links */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1 lg:gap-1.5 relative z-0">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs lg:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                    isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {isActive && <LiquidGlassLens layoutId="liquid-nav-lens" />}
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <MagneticButton
              href="#contact"
              onClick={() => handleNavClick('contact')}
              className="hidden sm:inline-flex px-4 py-1.5 text-xs sm:text-sm font-semibold text-white rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-400 hover:to-indigo-400 border border-white/25 shadow-[0_6px_18px_-4px_rgba(59,130,246,0.55),inset_0_1px_0_0_rgba(255,255,255,0.3)] whitespace-nowrap shrink-0"
            >
              <span>Start Project</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/20 bg-white/[0.08] text-slate-100 hover:bg-white/[0.15] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Glass Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto md:hidden max-w-5xl mx-auto mt-2 rounded-3xl border border-white/[0.18] bg-[#0b101d]/96 backdrop-blur-2xl p-4 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.88)]"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`flex items-center justify-between py-3 px-4 rounded-full text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-white border border-white/30 bg-white/[0.12]'
                        : 'text-slate-200 hover:text-white hover:bg-white/[0.06]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="text-xs text-sky-300 font-mono">Active</span>}
                  </a>
                );
              })}
            </div>
            <div className="pt-3 mt-3 border-t border-white/[0.1]">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('contact');
                }}
                className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-blue-500 to-indigo-500 border border-white/25"
              >
                <span>Start Project</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
