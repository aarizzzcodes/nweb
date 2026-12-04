import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { ThemeMode } from '../types';
import { soundEngine } from '../utils/sound';

interface HeroSectionProps {
  theme: ThemeMode;
  onOpenContact: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ theme, onOpenContact }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: -9999, y: -9999, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cellSize = 36;
    let rafId = 0;
    let width = 0;
    let height = 0;

    // Sparse ambient glowing pixels
    let intensities = new Float32Array(0);
    let cols = 0;
    let rows = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.ceil(width / cellSize);
      rows = Math.ceil(height / cellSize);
      intensities = new Float32Array(cols * rows);
    };

    const drawGrid = () => {
      ctx.clearRect(0, 0, width, height);

      const isDark = theme === 'dark';
      const lineColor = isDark ? 'rgba(255, 255, 255, 0.045)' : 'rgba(17, 17, 17, 0.05)';
      const accentRgb = isDark ? '255, 93, 46' : '255, 77, 26';
      const neutralRgb = isDark ? '244, 244, 242' : '17, 17, 17';

      // Crisp geometric pixel-grid hairlines
      ctx.strokeStyle = lineColor;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x <= width; x += cellSize) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, height);
      }
      for (let y = 0; y <= height; y += cellSize) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(width, y + 0.5);
      }
      ctx.stroke();

      if (prefersReduced) return;

      const ptr = pointerRef.current;
      const radius = 155;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c;
          const cx = c * cellSize + cellSize * 0.5;
          const cy = r * cellSize + cellSize * 0.5;

          let target = 0;
          if (ptr.active) {
            const dist = Math.hypot(cx - ptr.x, cy - ptr.y);
            if (dist < radius) {
              target = Math.pow(1 - dist / radius, 1.8);
            }
          }

          // Smooth decay trail
          intensities[idx] += (target - intensities[idx]) * (target > intensities[idx] ? 0.25 : 0.06);

          const val = intensities[idx];
          if (val > 0.015) {
            const isAccentCell = (r * 7 + c * 13) % 5 === 0;
            const pad = Math.max(2, (1 - val) * 7);
            const size = Math.max(4, cellSize - pad * 2);

            ctx.fillStyle = isAccentCell
              ? `rgba(${accentRgb}, ${(val * 0.42).toFixed(3)})`
              : `rgba(${neutralRgb}, ${(val * 0.085).toFixed(3)})`;
            ctx.fillRect(c * cellSize + pad, r * cellSize + pad, size, size);
          }
        }
      }

      rafId = window.requestAnimationFrame(drawGrid);
    };

    const handleMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      pointerRef.current = {
        x,
        y,
        active: x >= 0 && x <= rect.width && y >= 0 && y <= rect.height,
      };
    };

    const handleLeave = () => {
      pointerRef.current.active = false;
    };

    resize();
    drawGrid();

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mouseleave', handleLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseleave', handleLeave);
    };
  }, [theme]);

  return (
    <section className="lp-hero" id="top" aria-label="Introduction">
      <canvas ref={canvasRef} className="lp-pixel-canvas" aria-hidden="true" />

      <div className="lp-container lp-hero-content">
        <motion.div
          className="lp-hero-eyebrow"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="lp-pixel-dot" aria-hidden="true" />
          <span>{PROFILE.eyebrow}</span>
        </motion.div>

        <h1 className="lp-hero-title">
          {PROFILE.heroLines.map((line, idx) => (
            <span key={line} className="lp-line-mask">
              <motion.span
                className="lp-line-inner"
                initial={{ y: '108%' }}
                animate={{ y: '0%' }}
                transition={{
                  duration: 0.72,
                  delay: 0.32 + idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          className="lp-hero-sub"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.66, ease: [0.22, 1, 0.36, 1] }}
        >
          {PROFILE.heroSubheadline}
        </motion.p>

        <motion.div
          className="lp-hero-actions"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.76, ease: [0.22, 1, 0.36, 1] }}
        >
          <button
            type="button"
            className="lp-btn-primary"
            onMouseEnter={() => soundEngine.hover()}
            onClick={() => {
              soundEngine.click();
              onOpenContact();
            }}
          >
            Get in touch
            <ArrowRight size={17} />
          </button>

          <a
            href="#work"
            className="lp-btn-secondary"
            onMouseEnter={() => soundEngine.hover()}
            onClick={() => soundEngine.click()}
          >
            View my work
            <ArrowDown size={16} />
          </a>
        </motion.div>

        <motion.div
          className="lp-hero-meta-strip"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.65, delay: 0.9 }}
        >
          <div className="lp-hero-meta-group">
            <span>{PROFILE.fullName}</span>
            <span>·</span>
            <span>{PROFILE.location}</span>
          </div>
          <span>Move cursor across grid — scroll to inspect</span>
        </motion.div>
      </div>
    </section>
  );
};
