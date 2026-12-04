import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Volume2, VolumeX, Sun, Moon, Menu, X, ArrowUpRight } from 'lucide-react';
import { PROFILE, PROJECTS_DATA, SERVICES_DATA } from '../data/portfolioData';
import { ThemeMode } from '../types';
import { soundEngine } from '../utils/sound';

interface HeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenContact: () => void;
  onSelectProject: (projectId: string) => void;
}

type DropdownKey = 'work' | 'services' | 'about' | null;

export const Header: React.FC<HeaderProps> = ({
  theme,
  onToggleTheme,
  soundEnabled,
  onToggleSound,
  onOpenContact,
  onSelectProject,
}) => {
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavHover = (key: DropdownKey) => {
    if (key && key !== openDropdown) {
      soundEngine.hover();
    }
    setOpenDropdown(key);
  };

  return (
    <header className="lp-header" onMouseLeave={() => setOpenDropdown(null)}>
      <div className="lp-container lp-header-inner">
        {/* Left: Brand Wordmark + Nav with Superscript Counters */}
        <div className="lp-header-left">
          <a
            href="#top"
            className="lp-brand"
            onMouseEnter={() => soundEngine.hover()}
            aria-label={`${PROFILE.fullName} — Home`}
          >
            <span className="lp-brand-mark" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
            </span>
            <span>{PROFILE.brandName}.</span>
          </a>

          <nav className="lp-nav" aria-label="Primary navigation">
            {/* Work [6] */}
            <div
              className="lp-nav-item"
              onMouseEnter={() => handleNavHover('work')}
              onFocus={() => setOpenDropdown('work')}
            >
              <a href="#work" className="lp-nav-link">
                Work
                <sup className="lp-nav-sup">[{PROJECTS_DATA.length}]</sup>
              </a>
              <AnimatePresence>
                {openDropdown === 'work' && (
                  <motion.div
                    className="lp-nav-dropdown"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.18 }}
                  >
                    <div className="lp-dropdown-eyebrow">
                      <span className="lp-pixel-dot" /> Featured Case Studies
                    </div>
                    <div className="lp-dropdown-list">
                      {PROJECTS_DATA.slice(0, 4).map((proj) => (
                        <a
                          key={proj.id}
                          href="#work"
                          className="lp-dropdown-row"
                          onClick={(e) => {
                            e.preventDefault();
                            setOpenDropdown(null);
                            onSelectProject(proj.id);
                          }}
                        >
                          <span>{proj.title}</span>
                          <span>{proj.year}</span>
                        </a>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Services [4] */}
            <div
              className="lp-nav-item"
              onMouseEnter={() => handleNavHover('services')}
              onFocus={() => setOpenDropdown('services')}
            >
              <a href="#services" className="lp-nav-link">
                Services
                <sup className="lp-nav-sup">[{SERVICES_DATA.length}]</sup>
              </a>
              <AnimatePresence>
                {openDropdown === 'services' && (
                  <motion.div
                    className="lp-nav-dropdown"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.18 }}
                  >
                    <div className="lp-dropdown-eyebrow">
                      <span className="lp-pixel-dot" /> Core Capabilities
                    </div>
                    <div className="lp-dropdown-list">
                      {SERVICES_DATA.map((svc) => (
                        <a
                          key={svc.id}
                          href="#services"
                          className="lp-dropdown-row"
                          onClick={() => setOpenDropdown(null)}
                        >
                          <span>{svc.title}</span>
                          <span>{svc.number}</span>
                        </a>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* About */}
            <div
              className="lp-nav-item"
              onMouseEnter={() => handleNavHover('about')}
              onFocus={() => setOpenDropdown('about')}
            >
              <a href="#about" className="lp-nav-link">
                About
              </a>
              <AnimatePresence>
                {openDropdown === 'about' && (
                  <motion.div
                    className="lp-nav-dropdown"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.18 }}
                  >
                    <div className="lp-dropdown-eyebrow">
                      <span className="lp-pixel-dot" /> {PROFILE.location}
                    </div>
                    <p className="lp-dropdown-bio">
                      {PROFILE.fullName} — {PROFILE.role}. Active {PROFILE.startYear}–{PROFILE.endYear}.
                    </p>
                    <a
                      href="#about"
                      className="lp-dropdown-row"
                      onClick={() => setOpenDropdown(null)}
                    >
                      <span>Read story &amp; timeline</span>
                      <ArrowUpRight size={14} />
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>
        </div>

        {/* Right: Sound, Theme Switch, Email, Contact Pill */}
        <div className="lp-header-right">
          <button
            type="button"
            className={`lp-util-btn ${soundEnabled ? 'is-active' : ''}`}
            onClick={onToggleSound}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? 'Mute interface sounds' : 'Enable interface sounds'}
          >
            <span className="lp-sound-dot" aria-hidden="true" />
            {soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
            <span>Sound {soundEnabled ? 'On' : 'Off'}</span>
          </button>

          <button
            type="button"
            className="lp-util-btn"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? <Moon size={14} /> : <Sun size={14} />}
            <span>{theme === 'light' ? 'Dark' : 'Light'}</span>
          </button>

          <a
            href={`mailto:${PROFILE.email}`}
            className="lp-header-email"
            onMouseEnter={() => soundEngine.hover()}
            title={PROFILE.email}
          >
            {PROFILE.email}
          </a>

          <button
            type="button"
            className="lp-contact-pill"
            onMouseEnter={() => soundEngine.hover()}
            onClick={() => {
              soundEngine.click();
              onOpenContact();
            }}
          >
            <span className="lp-pixel-dot" aria-hidden="true" />
            Contact
          </button>

          <button
            type="button"
            className="lp-mobile-menu-btn"
            onClick={() => {
              soundEngine.click();
              setMobileMenuOpen((prev) => !prev);
            }}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-Down Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="lp-mobile-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
          >
            <div className="lp-mobile-nav-list">
              <a
                href="#work"
                className="lp-mobile-nav-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span>Work</span>
                <span className="lp-nav-sup">[{PROJECTS_DATA.length}]</span>
              </a>
              <a
                href="#services"
                className="lp-mobile-nav-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span>Services</span>
                <span className="lp-nav-sup">[{SERVICES_DATA.length}]</span>
              </a>
              <a
                href="#about"
                className="lp-mobile-nav-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span>About</span>
                <ArrowUpRight size={16} />
              </a>
            </div>

            <div className="lp-mobile-util-row">
              <button
                type="button"
                className={`lp-util-btn ${soundEnabled ? 'is-active' : ''}`}
                onClick={onToggleSound}
              >
                {soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
                <span>Sound {soundEnabled ? 'On' : 'Off'}</span>
              </button>

              <button type="button" className="lp-util-btn" onClick={onToggleTheme}>
                {theme === 'light' ? <Moon size={14} /> : <Sun size={14} />}
                <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
              </button>

              <button
                type="button"
                className="lp-contact-pill"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenContact();
                }}
              >
                <span className="lp-pixel-dot" />
                Contact
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
