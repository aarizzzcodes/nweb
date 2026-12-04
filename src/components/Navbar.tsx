// Portfolio module: Navbar
import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ThemeColorSwitcher } from './ThemeColorSwitcher';
import { GithubIcon, LinkedinIcon } from './Icons';
import { BackgroundAnimationMode, ThemeId, ColorMode } from '../types';

interface NavbarProps {
  currentTheme: ThemeId;
  onSelectTheme: (id: ThemeId) => void;
  currentAnimation: BackgroundAnimationMode;
  onSelectAnimation: (mode: BackgroundAnimationMode) => void;
  onReplayIntro?: () => void;
  colorMode?: ColorMode;
  onToggleColorMode?: () => void;
  onSelectColorMode?: (mode: ColorMode) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTheme,
  onSelectTheme,
  currentAnimation,
  onSelectAnimation,
  onReplayIntro,
  colorMode = 'dark',
  onToggleColorMode,
  onSelectColorMode,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const closeMobile = () => setMobileOpen(false);

  // Clean, deduplicated editorial navigation links (no duplicates, no chunky pill boxes)
  const navItems = [
    { href: '#projects', label: 'Work', num: '01' },
    { href: '#sensors-lab', label: 'Labs', num: '02' },
    { href: '#gallery', label: 'Gallery', num: '03' },
    { href: '#about', label: 'About', num: '04' },
    { href: '#contact', label: 'Contact', num: '05' },
  ];

  return (
    <>
      <header className={`site-header ${isScrolled ? 'scrolled' : ''}`} id="navbar">
        <div className="header-container">
          {/* 1. Brand Monogram / Wordmark with Refined Tracking */}
          <a
            href="#hero"
            className="brand-wordmark"
            onClick={closeMobile}
            aria-label="Aariz Home"
          >
            <span className="brand-monogram">A</span>
            <span className="brand-name">Aariz</span>
          </a>

          {/* 2. Center Desktop Navigation Links with Subtle Underline Transitions */}
          <nav className="desktop-nav-menu" aria-label="Main Navigation">
            <ul className="desktop-nav-list">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="desktop-nav-link"
                    onClick={closeMobile}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* 3. Controls Zone: Streamlined Unobtrusive Controls */}
          <div className="header-controls-zone">
            {/* Desktop-only Theme & Atmosphere Controls (hidden < 768px) */}
            <div className="desktop-controls-group">
              {onToggleColorMode && (
                <button
                  type="button"
                  className="header-icon-btn"
                  onClick={onToggleColorMode}
                  title={colorMode === 'dark' ? 'Switch to Light Platinum' : 'Switch to Dark Obsidian'}
                  aria-label="Toggle color theme mode"
                >
                  {colorMode === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
                </button>
              )}

              <ThemeColorSwitcher
                currentTheme={currentTheme}
                onSelectTheme={onSelectTheme}
                currentAnimation={currentAnimation}
                onSelectAnimation={onSelectAnimation}
                colorMode={colorMode}
                onSelectColorMode={onSelectColorMode}
                onReplayIntro={onReplayIntro}
              />
            </div>

            {/* Mobile-only Accessible Hamburger (44x44px minimum touch target, active < 768px) */}
            <button
              type="button"
              className="mobile-menu-trigger"
              id="menuToggle"
              aria-label={mobileOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Enhanced Mobile Drawer with Slide-in Animation and High-Fidelity Background Blur */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="mobile-nav-portal" role="dialog" aria-modal="true">
            {/* Darkened Backdrop Blur Overlay */}
            <motion.div
              className="mobile-backdrop-blur"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.24, ease: 'easeOut' }}
              onClick={closeMobile}
            />

            {/* Slide-in Drawer Panel */}
            <motion.div
              className="mobile-drawer-sheet"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{
                type: 'spring',
                damping: 28,
                stiffness: 280,
                mass: 0.8,
              }}
            >
              {/* Drawer Header */}
              <div className="mobile-drawer-top">
                <a href="#hero" className="brand-wordmark" onClick={closeMobile}>
                  <span className="brand-monogram">A</span>
                  <span className="brand-name">Aariz</span>
                </a>
                <button
                  type="button"
                  className="mobile-drawer-dismiss"
                  onClick={closeMobile}
                  aria-label="Close menu"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Clean Editorial Navigation Links */}
              <ul className="mobile-nav-items">
                {navItems.map((item, idx) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.06 + idx * 0.04,
                      duration: 0.28,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <a
                      href={item.href}
                      className="mobile-nav-anchor"
                      onClick={closeMobile}
                    >
                      <span className="mobile-link-index">{item.num}</span>
                      <span className="mobile-link-title">{item.label}</span>
                      <ArrowRight size={15} className="mobile-link-arrow" />
                    </a>
                  </motion.li>
                ))}
              </ul>

              {/* Drawer Bottom Controls */}
              <div className="mobile-drawer-bottom">
                <div className="mobile-drawer-theme-row">
                  {onToggleColorMode && (
                    <button
                      type="button"
                      className="mobile-mode-toggle-btn"
                      onClick={() => {
                        onToggleColorMode();
                      }}
                    >
                      {colorMode === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
                      <span>{colorMode === 'dark' ? 'Light Theme' : 'Dark Theme'}</span>
                    </button>
                  )}

                  <ThemeColorSwitcher
                    currentTheme={currentTheme}
                    onSelectTheme={onSelectTheme}
                    currentAnimation={currentAnimation}
                    onSelectAnimation={onSelectAnimation}
                    colorMode={colorMode}
                    onSelectColorMode={onSelectColorMode}
                    onReplayIntro={onReplayIntro}
                  />
                </div>

                <div className="mobile-social-row">
                  <a
                    href="https://github.com/aarizzzcodes"
                    target="_blank"
                    rel="noreferrer"
                    className="mobile-social-icon"
                    aria-label="GitHub Profile"
                  >
                    <GithubIcon size={16} />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/sheik-ali-aariz-315261353"
                    target="_blank"
                    rel="noreferrer"
                    className="mobile-social-icon"
                    aria-label="LinkedIn Profile"
                  >
                    <LinkedinIcon size={16} />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
