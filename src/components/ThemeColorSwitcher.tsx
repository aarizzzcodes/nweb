// Portfolio module: ThemeColorSwitcher
import React, { useState } from 'react';
import {
  Palette,
  Sparkles,
  Check,
  X,
  Box,
  Compass,
  Activity,
  Sun,
  Moon,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { THEMES } from '../utils/theme';
import { BackgroundAnimationMode, ThemeId, ColorMode } from '../types';

interface ThemeColorSwitcherProps {
  currentTheme: ThemeId;
  onSelectTheme: (id: ThemeId) => void;
  currentAnimation: BackgroundAnimationMode;
  onSelectAnimation: (mode: BackgroundAnimationMode) => void;
  colorMode?: ColorMode;
  onSelectColorMode?: (mode: ColorMode) => void;
  onReplayIntro?: () => void;
}

export const ThemeColorSwitcher: React.FC<ThemeColorSwitcherProps> = ({
  currentTheme,
  onSelectTheme,
  currentAnimation,
  onSelectAnimation,
  colorMode = 'dark',
  onSelectColorMode,
  onReplayIntro,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const themesList = Object.values(THEMES);

  const animationsList: { id: BackgroundAnimationMode; label: string; desc: string; icon: React.ComponentType<{ size?: number }> }[] = [
    {
      id: 'circuit',
      label: 'Holographic Quantum Core',
      desc: 'Orbital gimbal rings & geodesic lattice with parallax',
      icon: Box,
    },
    {
      id: 'warp',
      label: 'Relativistic Starstream',
      desc: 'Cosmic warp flight perspective lines',
      icon: Compass,
    },
    {
      id: 'constellation',
      label: 'Neural Starfield',
      desc: 'Luminous particle galaxy drifting with depth fog',
      icon: Sparkles,
    },
    {
      id: 'waves',
      label: 'Horizon Mesh Grid',
      desc: 'Perspective grid with reactive telemetry nodes',
      icon: Activity,
    },
  ];

  const currentThemeConfig = THEMES[currentTheme];

  return (
    <div className="theme-switcher-container">
      {/* Streamlined Unobtrusive Toggle Button */}
      <button
        type="button"
        className="theme-switcher-toggle"
        onClick={() => setIsOpen((prev) => !prev)}
        title="Customize Theme & 3D Atmosphere"
        aria-label="Customize Theme & 3D Atmosphere"
        aria-expanded={isOpen}
      >
        <span
          className="theme-indicator-dot"
          style={{ backgroundColor: currentThemeConfig?.previewColor || '#38bdf8' }}
        />
        <Palette size={15} />
        <span className="theme-toggle-label">{currentThemeConfig?.name || 'Theme'}</span>
      </button>

      {/* Refined Glassmorphic Popover Modal */}
      <AnimatePresence>
        {isOpen && (
          <>
            <div
              className="theme-panel-backdrop"
              onClick={() => setIsOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              className="theme-panel-modal"
              initial={{ opacity: 0, scale: 0.96, y: -6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Header */}
              <div className="theme-panel-header">
                <div className="header-left">
                  <Palette size={16} className="panel-title-icon" />
                  <h4>Visual Atmosphere</h4>
                </div>
                <button
                  type="button"
                  className="close-panel-btn"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close settings"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Atmosphere Mode: Dark vs Light */}
              {onSelectColorMode && (
                <div className="theme-section">
                  <span className="theme-section-label">Atmosphere</span>
                  <div className="color-mode-toggle-grid">
                    <button
                      type="button"
                      className={`color-mode-pill ${colorMode === 'dark' ? 'active' : ''}`}
                      onClick={() => onSelectColorMode('dark')}
                    >
                      <Moon size={14} />
                      <span>Dark Obsidian</span>
                      {colorMode === 'dark' && <Check size={12} className="check-icon" />}
                    </button>
                    <button
                      type="button"
                      className={`color-mode-pill ${colorMode === 'light' ? 'active' : ''}`}
                      onClick={() => onSelectColorMode('light')}
                    >
                      <Sun size={14} />
                      <span>Light Platinum</span>
                      {colorMode === 'light' && <Check size={12} className="check-icon" />}
                    </button>
                  </div>
                </div>
              )}

              {/* Theme Colors Grid */}
              <div className="theme-section">
                <span className="theme-section-label">Accent Palette</span>
                <div className="themes-palette-grid">
                  {themesList.map((t) => {
                    const isSelected = t.id === currentTheme;
                    return (
                      <button
                        type="button"
                        key={t.id}
                        className={`theme-option-card ${isSelected ? 'selected' : ''}`}
                        onClick={() => onSelectTheme(t.id)}
                      >
                        <span
                          className="swatch-circle"
                          style={{
                            background: `linear-gradient(135deg, ${t.accentCyan}, ${t.accentViolet})`,
                          }}
                        >
                          {isSelected && <Check size={11} color="#07090e" strokeWidth={3} />}
                        </span>
                        <span className="theme-name">{t.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3D Background Atmosphere */}
              <div className="theme-section">
                <span className="theme-section-label">3D WebGL Space</span>
                <div className="animation-options-list">
                  {animationsList.map((anim) => {
                    const isSelected = anim.id === currentAnimation;
                    const IconComponent = anim.icon;
                    return (
                      <button
                        type="button"
                        key={anim.id}
                        className={`anim-option-row ${isSelected ? 'selected' : ''}`}
                        onClick={() => onSelectAnimation(anim.id)}
                      >
                        <div className="anim-icon-box">
                          <IconComponent size={14} />
                        </div>
                        <div className="anim-info">
                          <span className="anim-label">{anim.label}</span>
                          <span className="anim-desc">{anim.desc}</span>
                        </div>
                        {isSelected && <Check size={14} className="anim-check" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Replay Fullscreen Intro Sequence if available */}
              {onReplayIntro && (
                <div className="theme-panel-footer-action">
                  <button
                    type="button"
                    className="replay-intro-action-btn"
                    onClick={() => {
                      setIsOpen(false);
                      onReplayIntro();
                    }}
                  >
                    <Sparkles size={14} />
                    <span>Replay Intro Sequence</span>
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ThemeColorSwitcher;
