import { useEffect, useRef, useState, type ChangeEvent, type MouseEvent } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import {
  ArrowDown,
  ArrowUpRight,
  Bot,
  Camera,
  Check,
  Code2,
  Compass,
  Eye,
  FileCode2,
  FolderGit2,
  Layers,
  Lock,
  Mail,
  MapPin,
  Pause,
  Play,
  RotateCcw,
  Server,
  Share2,
  SlidersHorizontal,
} from 'lucide-react';
import { portfolioConfig } from '../data/portfolio';
import { MagneticButton } from './MagneticButton';
import { CornerGlints } from './CornerGlints';
import { LiquidGlassLens } from './LiquidGlassLens';

const PORTRAIT_STORAGE_KEY = 'ashiq_portfolio_custom_portrait_v2';

interface HeroSectionProps {
  onOpenCv: () => void;
}

const SPATIAL_SIDEBAR_ITEMS = [
  { id: 'home', label: 'Studio', icon: Compass },
  { id: 'solutions', label: 'Solutions', icon: Layers },
  { id: 'projects', label: 'Blueprints', icon: FolderGit2 },
  { id: 'skills', label: 'Tech Stack', icon: Code2 },
  { id: 'estimator', label: 'Estimator', icon: SlidersHorizontal },
  { id: 'contact', label: 'Contact', icon: Mail },
] as const;

export function HeroSection({ onOpenCv }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [portraitSrc, setPortraitSrc] = useState<string>(portfolioConfig.defaultPortraitUrl);
  const [isCustomPortrait, setIsCustomPortrait] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const [uploadNotice, setUploadNotice] = useState<string | null>(null);
  const [activeSidebar, setActiveSidebar] = useState<string>('home');
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [motionPlaying, setMotionPlaying] = useState(true);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 140, damping: 20 });
  const rotateY = useSpring(rawRotateY, { stiffness: 140, damping: 20 });

  const handlePortraitPointerMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !motionPlaying) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateY.set(px * 4.5);
    rawRotateX.set(-py * 4.5);
  };

  const handlePortraitPointerLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  const handleCopySiteUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2000);
    } catch {
      // Ignore clipboard restriction
    }
  };

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(PORTRAIT_STORAGE_KEY);
      if (saved) {
        setPortraitSrc(saved);
        setIsCustomPortrait(true);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setUploadNotice('Please select a valid JPG, PNG, or WebP image.');
      return;
    }

    if (file.size > 4 * 1024 * 1024) {
      setUploadNotice('Please choose an image smaller than 4 MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) return;
      setPortraitSrc(result);
      setIsCustomPortrait(true);
      setImageFailed(false);
      setUploadNotice(null);
      try {
        window.localStorage.setItem(PORTRAIT_STORAGE_KEY, result);
      } catch {
        // Data URL works in-memory even if quota is full
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleResetPhoto = () => {
    setPortraitSrc(portfolioConfig.defaultPortraitUrl);
    setIsCustomPortrait(false);
    setImageFailed(false);
    setUploadNotice(null);
    try {
      window.localStorage.removeItem(PORTRAIT_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const scrollTo = (id: string) => {
    setActiveSidebar(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  const featuredProjects = portfolioConfig.projects.slice(0, 2);

  return (
    <section id="home" className="relative pt-22 sm:pt-28 lg:pt-32 pb-10 sm:pb-12 lg:pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="relative xl:mx-14 2xl:mx-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="relative rounded-[28px] sm:rounded-[38px] bg-[#0b111e]/92 backdrop-blur-xl border border-white/[0.16] shadow-[0_36px_96px_-24px_rgba(0,0,0,0.92),inset_0_1px_1px_rgba(255,255,255,0.16)] overflow-hidden"
          >
            <CornerGlints accent="blue" />
            {/* Signature Concentric Orbital Rings inside Window */}
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden" aria-hidden="true">
              <div className="w-[340px] h-[340px] sm:w-[540px] sm:h-[540px] rounded-full border border-white/[0.05]" />
              <div className="absolute w-[520px] h-[520px] sm:w-[780px] sm:h-[780px] rounded-full border border-white/[0.035]" />
              <div
                className="absolute w-[400px] h-[400px] rounded-full blur-3xl opacity-35"
                style={{
                  background:
                    'radial-gradient(circle, rgba(59, 130, 246, 0.18) 0%, rgba(99, 102, 241, 0.08) 48%, transparent 74%)',
                }}
              />
            </div>

            {/* Agency Window Address Bar Chrome */}
            <div className="relative z-10 flex items-center justify-between gap-3 px-5 sm:px-8 py-3 border-b border-white/[0.1] bg-[#080d18]/80">
              <span className="text-xs font-mono text-slate-300 hidden sm:inline">
                {portfolioConfig.location} · UTC+6
              </span>
              <div className="mx-auto sm:mx-0 inline-flex items-center gap-2 px-4 py-1 rounded-full bg-white/[0.08] border border-white/[0.14] text-xs text-slate-100">
                <Lock className="w-3 h-3 text-sky-300" aria-hidden="true" />
                <span className="font-medium tracking-tight">ashiq.dev</span>
              </div>
              <button
                type="button"
                onClick={handleCopySiteUrl}
                aria-label="Copy agency link"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium text-slate-200 hover:text-white bg-white/[0.07] hover:bg-white/[0.14] border border-white/[0.14] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                {copiedUrl ? (
                  <>
                    <Check className="w-3 h-3 text-sky-300" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3 h-3" aria-hidden="true" />
                    <span className="hidden sm:inline">Share</span>
                  </>
                )}
              </button>
            </div>

            {/* Hero Content Grid */}
            <div className="relative z-10 px-5 sm:px-10 lg:px-12 pt-7 sm:pt-10 pb-16 sm:pb-24">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                {/* Left Column: Agency Proposition & Single Focal CTA */}
                <div className="lg:col-span-7 flex flex-col justify-center">
                  <div className="inline-flex items-center gap-2 text-xs sm:text-sm text-sky-200 font-medium mb-4">
                    <MapPin className="w-3.5 h-3.5 text-sky-300 shrink-0" aria-hidden="true" />
                    <span>{portfolioConfig.availabilityText}</span>
                  </div>

                  <h1 className="font-display text-[clamp(2.2rem,4vw,3.55rem)] font-bold tracking-tight leading-[1.08] text-white [text-wrap:balance]">
                    Engineering fast,{' '}
                    <span className="bg-gradient-to-r from-white via-sky-200 to-blue-300 bg-clip-text text-transparent">
                      automated web platforms
                    </span>{' '}
                    that scale.
                  </h1>

                  <p className="mt-3.5 font-display text-base sm:text-lg font-medium text-slate-200 tracking-tight">
                    Led by {portfolioConfig.founderName} · React, Python, Laravel &amp; Cloud Automation
                  </p>

                  <p className="mt-4 text-[15px] sm:text-base text-slate-200 leading-[1.68] max-w-xl">
                    {portfolioConfig.heroIntro}
                  </p>

                  <div className="mt-7 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                    <MagneticButton
                      onClick={() => scrollTo('estimator')}
                      className="w-full sm:w-auto px-6 py-3 min-h-[44px] rounded-full text-sm font-semibold text-white bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-400 hover:to-indigo-400 border border-white/25 shadow-[0_12px_28px_-8px_rgba(59,130,246,0.65),inset_0_1px_0_0_rgba(255,255,255,0.3)]"
                    >
                      <span>Estimate Your Project</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </MagneticButton>

                    <MagneticButton
                      onClick={() => scrollTo('projects')}
                      className="w-full sm:w-auto px-5 py-3 min-h-[44px] rounded-full text-sm font-semibold text-white bg-white/[0.1] hover:bg-white/[0.16] border border-white/[0.2] backdrop-blur-xl"
                    >
                      <span>Explore Blueprints</span>
                      <FileCode2 className="w-4 h-4 text-sky-300" aria-hidden="true" />
                    </MagneticButton>
                  </div>
                </div>

                {/* Right Column: Pixel-Style Depth Studio Portrait */}
                <div className="lg:col-span-5 flex flex-col items-center justify-center relative py-2 [perspective:1000px]">
                  <div
                    className="absolute w-72 h-72 sm:w-88 sm:h-88 rounded-full blur-3xl opacity-45 pointer-events-none"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(59, 130, 246, 0.24) 0%, rgba(139, 92, 246, 0.14) 46%, transparent 72%)',
                    }}
                    aria-hidden="true"
                  />

                  <motion.div
                    animate={motionPlaying && !prefersReducedMotion ? { rotate: 360 } : undefined}
                    transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
                    className="hidden sm:block absolute w-[338px] h-[338px] lg:w-[366px] lg:h-[366px] rounded-full border border-sky-300/[0.12] pointer-events-none"
                    aria-hidden="true"
                  >
                    <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-sky-300/80 shadow-[0_0_12px_rgba(125,211,252,0.85)]" />
                  </motion.div>

                  <motion.div
                    animate={motionPlaying && !prefersReducedMotion ? { rotate: -360 } : undefined}
                    transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
                    className="hidden sm:block absolute w-[392px] h-[392px] lg:w-[416px] lg:h-[416px] rounded-full border border-dashed border-violet-300/[0.1] pointer-events-none"
                    aria-hidden="true"
                  />

                  {/* Floating Agency Lead Card */}
                  <motion.div
                    animate={motionPlaying && !prefersReducedMotion ? { y: [0, -5, 0] } : undefined}
                    transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="hidden sm:flex items-center gap-2.5 absolute -left-2 lg:-left-6 top-6 z-20 px-3.5 py-2.5 rounded-2xl bg-[#0b1120]/95 backdrop-blur-xl border border-white/[0.2] shadow-[0_14px_30px_-10px_rgba(0,0,0,0.8)]"
                  >
                    <div className="w-7 h-7 rounded-lg bg-blue-500/25 border border-sky-300/35 flex items-center justify-center text-sky-300 shrink-0">
                      <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </div>
                    <div className="leading-snug">
                      <p className="text-xs font-semibold text-white">Ashiq Studio</p>
                      <p className="text-xs font-mono text-sky-200">React · Python · Laravel</p>
                    </div>
                  </motion.div>

                  <motion.div
                    onMouseMove={handlePortraitPointerMove}
                    onMouseLeave={handlePortraitPointerLeave}
                    style={
                      prefersReducedMotion || !motionPlaying
                        ? undefined
                        : { rotateX, rotateY, transformStyle: 'preserve-3d' }
                    }
                    className="relative z-10 w-full max-w-[264px] sm:max-w-[304px] lg:max-w-[318px] aspect-[3/4] rounded-[28px] p-2 bg-[#12192b]/90 backdrop-blur-xl border border-white/[0.22] shadow-[0_26px_64px_-16px_rgba(0,0,0,0.86),inset_0_1px_0_0_rgba(255,255,255,0.22)] will-change-transform"
                  >
                    <div className="relative w-full h-full rounded-[20px] overflow-hidden bg-[#0a0f1d]">
                      {!imageFailed ? (
                        <motion.img
                          src={portraitSrc}
                          alt={`${portfolioConfig.founderName} — ${portfolioConfig.brand}`}
                          referrerPolicy="no-referrer"
                          onError={() => setImageFailed(true)}
                          animate={
                            motionPlaying && !prefersReducedMotion
                              ? {
                                  scale: [1.04, 1.11, 1.07, 1.04],
                                  x: [0, -6, 5, 0],
                                  y: [0, -4, 3, 0],
                                }
                              : { scale: 1.03, x: 0, y: 0 }
                          }
                          transition={{
                            duration: 18,
                            repeat: motionPlaying && !prefersReducedMotion ? Infinity : 0,
                            ease: 'easeInOut',
                          }}
                          style={{ transformOrigin: '52% 28%' }}
                          className="w-full h-full object-cover object-top contrast-[1.05] saturate-[0.95] will-change-transform"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#141b2d] to-[#0a0f1c]">
                          <span className="font-display text-4xl font-semibold text-white">AS</span>
                          <span className="mt-2 text-sm text-slate-200">{portfolioConfig.brand}</span>
                          <span className="mt-1 text-xs text-slate-300">{portfolioConfig.founderName}</span>
                        </div>
                      )}

                      <div
                        className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-[#060913]/60 via-transparent to-blue-500/[0.12] shadow-[inset_0_0_42px_rgba(5,8,18,0.68)]"
                        aria-hidden="true"
                      />

                      {motionPlaying && !prefersReducedMotion && (
                        <motion.div
                          aria-hidden="true"
                          animate={{ x: ['-130%', '230%'] }}
                          transition={{
                            duration: 3.6,
                            repeat: Infinity,
                            repeatDelay: 4.5,
                            ease: 'easeInOut',
                          }}
                          className="absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.13] to-transparent pointer-events-none will-change-transform"
                        />
                      )}

                      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#050811]/92 via-[#050811]/40 to-transparent pointer-events-none" />

                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoUpload}
                        className="sr-only"
                        aria-label="Upload studio portrait photograph"
                      />
                      <div className="absolute bottom-3 inset-x-3 flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-white bg-[#070b14]/85 hover:bg-[#070b14] border border-white/25 backdrop-blur-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                        >
                          <Camera className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
                          <span>{isCustomPortrait ? 'Change' : 'Replace'}</span>
                        </button>

                        <div className="flex items-center gap-1.5">
                          {isCustomPortrait && (
                            <button
                              type="button"
                              onClick={handleResetPhoto}
                              aria-label="Reset to default portrait"
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-medium text-slate-100 bg-[#070b14]/85 hover:bg-[#070b14] border border-white/25 backdrop-blur-md transition-colors"
                            >
                              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Reset</span>
                            </button>
                          )}

                          {!prefersReducedMotion && (
                            <button
                              type="button"
                              onClick={() => setMotionPlaying((prev) => !prev)}
                              aria-label={motionPlaying ? 'Pause portrait motion' : 'Play portrait motion'}
                              title={motionPlaying ? 'Pause motion' : 'Play motion'}
                              className="inline-flex items-center justify-center w-8 h-8 rounded-full text-slate-100 bg-[#070b14]/85 hover:bg-[#070b14] border border-white/25 backdrop-blur-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                            >
                              {motionPlaying ? (
                                <Pause className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
                              ) : (
                                <Play className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
                              )}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {uploadNotice && (
                    <p className="mt-2 text-xs text-amber-300 text-center" role="status">
                      {uploadNotice}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Floating Left Spatial Sidebar Menu */}
          <motion.aside
            aria-label="Quick section switcher"
            initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="hidden xl:flex flex-col gap-1 w-44 2xl:w-48 p-2 rounded-[26px] bg-[#0f1626]/92 backdrop-blur-2xl border border-white/[0.18] shadow-[0_24px_48px_-14px_rgba(0,0,0,0.82)] absolute -left-10 2xl:-left-14 top-1/2 -translate-y-1/2 z-20"
          >
            {SPATIAL_SIDEBAR_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeSidebar === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className={`relative z-0 flex items-center gap-3 w-full px-3 py-2.5 rounded-full text-xs font-medium text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                    isActive ? 'text-white' : 'text-slate-200 hover:text-white hover:bg-white/[0.08]'
                  }`}
                >
                  {isActive && <LiquidGlassLens layoutId="hero-sidebar-lens" />}
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                      isActive ? 'bg-white text-slate-900' : 'bg-white/[0.1] text-slate-100'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </motion.aside>

          {/* Floating Right Spatial Preview Card + Vertical Action Pill */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="hidden xl:flex flex-col items-end gap-3 absolute -right-10 2xl:-right-12 top-1/2 -translate-y-1/2 z-20"
          >
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="group w-44 2xl:w-48 p-3.5 rounded-[24px] bg-[#0f1626]/92 hover:bg-[#162036]/95 backdrop-blur-2xl border border-white/[0.18] shadow-[0_24px_48px_-14px_rgba(0,0,0,0.82)] text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <div className="flex items-start justify-between gap-2 mb-3">
                <span className="font-display text-sm font-semibold text-white leading-snug">
                  Agency
                  <br />
                  Blueprints
                </span>
                <ArrowUpRight
                  className="w-4 h-4 text-slate-200 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0"
                  aria-hidden="true"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                {featuredProjects.map((proj) => (
                  <div
                    key={proj.id}
                    className="aspect-square rounded-xl overflow-hidden bg-slate-900 border border-white/[0.14]"
                  >
                    {proj.thumbnail ? (
                      <img
                        src={proj.thumbnail}
                        alt={proj.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-blue-500/20 to-indigo-500/20" />
                    )}
                  </div>
                ))}
              </div>
            </button>

            <div className="flex flex-col items-center gap-1 p-1.5 rounded-full bg-[#0f1626]/92 backdrop-blur-2xl border border-white/[0.18] shadow-[0_18px_36px_-10px_rgba(0,0,0,0.75)]">
              <button
                type="button"
                onClick={onOpenCv}
                aria-label="Agency profile and CV"
                title="Agency Profile / CV"
                className="w-8 h-8 rounded-full flex items-center justify-center text-slate-100 hover:text-white hover:bg-white/[0.14] transition-colors"
              >
                <Eye className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollTo('estimator')}
                aria-label="Jump to scope estimator"
                title="Scope Estimator"
                className="w-8 h-8 rounded-full flex items-center justify-center text-slate-100 hover:text-white hover:bg-white/[0.14] transition-colors"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollTo('contact')}
                aria-label="Jump to contact"
                title="Contact"
                className="w-8 h-8 rounded-full flex items-center justify-center text-slate-100 hover:text-white hover:bg-white/[0.14] transition-colors"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </motion.div>

          {/* Bottom Straddling 3-Tile Agency Highlights */}
          <div className="relative z-20 -mt-10 sm:-mt-12 px-4 sm:px-10 flex flex-col items-center">
            <div className="w-full max-w-2xl grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => scrollTo('solutions')}
                className="group rounded-2xl px-4 py-3.5 bg-[#0f1626]/94 hover:bg-[#162036] backdrop-blur-2xl border border-white/[0.18] shadow-[0_18px_36px_-12px_rgba(0,0,0,0.82)] text-left transition-all hover:-translate-y-0.5 flex items-center gap-3"
              >
                <div className="w-9 h-9 rounded-xl bg-blue-500/20 border border-blue-300/30 flex items-center justify-center text-sky-300 shrink-0">
                  <Layers className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-white truncate">Top-Up Systems</p>
                  <p className="text-xs text-slate-300 truncate">Wallets &amp; Resellers</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => scrollTo('solutions')}
                className="group rounded-2xl px-4 py-3.5 bg-[#0f1626]/94 hover:bg-[#162036] backdrop-blur-2xl border border-white/[0.18] shadow-[0_18px_36px_-12px_rgba(0,0,0,0.82)] text-left transition-all hover:-translate-y-0.5 flex items-center gap-3"
              >
                <div className="w-9 h-9 rounded-xl bg-indigo-500/20 border border-indigo-300/30 flex items-center justify-center text-indigo-300 shrink-0">
                  <Bot className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-white truncate">Auto-Order Bots</p>
                  <p className="text-xs text-slate-300 truncate">Python &amp; Telegram</p>
                </div>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollTo('skills')}
                  className="flex-1 rounded-2xl px-4 py-3.5 bg-[#0f1626]/94 hover:bg-[#162036] backdrop-blur-2xl border border-white/[0.18] shadow-[0_18px_36px_-12px_rgba(0,0,0,0.82)] text-left transition-all hover:-translate-y-0.5 flex items-center gap-3 min-w-0"
                >
                  <div className="w-9 h-9 rounded-xl bg-sky-500/20 border border-sky-300/30 flex items-center justify-center text-sky-300 shrink-0">
                    <Server className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-white truncate">React, Laravel &amp; VPS</p>
                    <p className="text-xs text-slate-300 truncate">R2 · HLS · Linux</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => scrollTo('solutions')}
                  aria-label="Scroll down to Solutions section"
                  className="hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-[#0f1626]/94 hover:bg-[#162036] backdrop-blur-2xl border border-white/[0.18] text-white shadow-[0_14px_28px_-10px_rgba(0,0,0,0.75)] transition-transform hover:translate-y-0.5 shrink-0"
                >
                  <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="mt-4 w-28 h-1.5 rounded-full bg-white/65 shadow-[0_2px_10px_rgba(255,255,255,0.2)]" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
