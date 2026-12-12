import { useState } from 'react';
import { MotionConfig, motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { portfolioConfig, type ProjectItem } from './data/portfolio';
import { AtmosphericBackground } from './components/AtmosphericBackground';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StatsStrip } from './components/StatsStrip';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { ProcessEstimatorSection } from './components/ProcessEstimatorSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { CvModal } from './components/CvModal';

export default function App() {
  const [selectedProjectState, setSelectedProjectState] = useState<{
    project: ProjectItem;
    initialTab: 'overview' | 'files' | 'flow';
  } | null>(null);
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [estimatorArchetypeId, setEstimatorArchetypeId] = useState<string>('topup-platform');
  const [contactPrefill, setContactPrefill] = useState<{
    subject: string;
    message?: string;
    token: number;
  } | null>(null);

  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const handleOpenCv = () => {
    if (portfolioConfig.cvPdfUrl) {
      const link = document.createElement('a');
      link.href = portfolioConfig.cvPdfUrl;
      link.download = 'Ashiq_Studio_Profile.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }
    setCvModalOpen(true);
  };

  const handleEstimateSolution = (archetypeId: string) => {
    setEstimatorArchetypeId(archetypeId);
    const el = document.getElementById('estimator');
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  const handleInquireTopic = (topic: string, message?: string) => {
    setContactPrefill({ subject: topic, message, token: Date.now() });
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
    window.setTimeout(() => {
      document.getElementById('contact-name')?.focus({ preventScroll: true });
    }, 450);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip text-slate-100 selection:bg-blue-500/30">
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ scaleX }}
            className="fixed top-0 inset-x-0 h-[2px] origin-left z-[60] bg-gradient-to-r from-blue-500 via-sky-300 to-indigo-400 pointer-events-none"
          />
        )}

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-blue-600 focus:text-white focus:text-sm focus:font-medium"
        >
          Skip to content
        </a>

        <AtmosphericBackground />
        <Navbar />

        <motion.main
          id="main-content"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <HeroSection onOpenCv={handleOpenCv} />
          <StatsStrip />
          <ServicesSection onEstimateSolution={handleEstimateSolution} />
          <ProjectsSection
            onSelectProject={(project, initialTab = 'overview') =>
              setSelectedProjectState({ project, initialTab })
            }
          />
          <SkillsSection onInquireSkill={(skillName) => handleInquireTopic(`Inquiry: ${skillName}`)} />
          <ProcessEstimatorSection
            selectedArchetypeId={estimatorArchetypeId}
            onSelectArchetypeId={setEstimatorArchetypeId}
            onApplyEstimate={({ subject, message }) => handleInquireTopic(subject, message)}
          />
          <AboutSection />
          <ContactSection prefill={contactPrefill} />
        </motion.main>

        <Footer />

        <ProjectModal
          project={selectedProjectState?.project ?? null}
          initialTab={selectedProjectState?.initialTab}
          onClose={() => setSelectedProjectState(null)}
        />
        <CvModal
          open={cvModalOpen}
          onClose={() => setCvModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
