import React, { useState, useEffect, useCallback } from 'react';
import { PixelPreloader } from './components/PixelPreloader';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { WorkShowcase } from './components/WorkShowcase';
import { OdometerSection } from './components/OdometerSection';
import { AboutSection } from './components/AboutSection';
import { MarqueeSection } from './components/MarqueeSection';
import { ServicesSection } from './components/ServicesSection';
import { FooterSection } from './components/FooterSection';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ContactDrawer } from './components/ContactDrawer';
import { useLenisScroll } from './hooks/useLenisScroll';
import { PROJECTS_DATA } from './data/portfolioData';
import { ProjectCaseStudy, ThemeMode } from './types';
import { soundEngine } from './utils/sound';

const THEME_STORAGE_KEY = 'aariz_pixel_theme';

export const App: React.FC = () => {
  useLenisScroll();

  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      return saved === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  const [soundEnabled, setSoundEnabled] = useState(false);
  const [activeProject, setActiveProject] = useState<ProjectCaseStudy | null>(null);
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {}
  }, [theme]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: ThemeMode = prev === 'light' ? 'dark' : 'light';
      soundEngine.toggleTheme(next === 'dark');
      return next;
    });
  }, []);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      soundEngine.setEnabled(next);
      if (next) {
        soundEngine.click();
      }
      return next;
    });
  }, []);

  const handleOpenContact = useCallback(() => {
    soundEngine.modalOpen();
    setContactOpen(true);
  }, []);

  const handleSelectProjectById = useCallback((projectId: string) => {
    const found = PROJECTS_DATA.find((p) => p.id === projectId);
    if (found) {
      soundEngine.modalOpen();
      setActiveProject(found);
    }
  }, []);

  return (
    <>
      {/* 1. Fast 0.7s Non-Blocking Pixel Entry Preloader */}
      <PixelPreloader />

      {/* 2. Sticky Minimal Header */}
      <Header
        theme={theme}
        onToggleTheme={handleToggleTheme}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onOpenContact={handleOpenContact}
        onSelectProject={handleSelectProjectById}
      />

      {/* Main Editorial Landmarks */}
      <main>
        {/* 3. Hero Section with Interactive Canvas Pixel Grid */}
        <HeroSection theme={theme} onOpenContact={handleOpenContact} />

        {/* 4. Featured Work Showcase */}
        <WorkShowcase onOpenCaseStudy={setActiveProject} />

        {/* 5. Mechanical Odometer Year Counter & Tech Strip */}
        <OdometerSection />

        {/* 6. Asymmetric About / Bio Split with Parallax Frame */}
        <AboutSection />

        {/* 7. Infinite Horizontal Marquee */}
        <MarqueeSection />

        {/* 8. Capabilities / Services Interactive Rows */}
        <ServicesSection />
      </main>

      {/* 9. Editorial Footer */}
      <FooterSection onOpenContact={handleOpenContact} />

      {/* Case Study Slide-Over Drawer (with Interactive Hardware Teardowns & Sensor Gallery) */}
      <CaseStudyModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onOpenContact={handleOpenContact}
      />

      {/* Slide-Over Contact Drawer + Playable 16x16 Pixel-Art Canvas */}
      <ContactDrawer
        open={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </>
  );
};

export default App;
