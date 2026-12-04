import React from 'react';
import { ArrowUp, ArrowUpRight, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { soundEngine } from '../utils/sound';

interface FooterSectionProps {
  onOpenContact: () => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({ onOpenContact }) => {
  const year = new Date().getFullYear();

  const handleBackToTop = () => {
    soundEngine.click();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="lp-footer">
      <div className="lp-container">
        <div className="lp-footer-cta">
          <div>
            <span className="lp-kicker">
              <span className="lp-pixel-dot" />
              Available for Engineering Roles &amp; Builds
            </span>
            <h2 className="lp-footer-headline">
              Let&apos;s build something from the first pixel.
            </h2>
          </div>

          <div className="lp-hero-actions">
            <button
              type="button"
              className="lp-btn-primary"
              onMouseEnter={() => soundEngine.hover()}
              onClick={() => {
                soundEngine.click();
                onOpenContact();
              }}
            >
              Start a project <ArrowUpRight size={17} />
            </button>

            <a
              href={`mailto:${PROFILE.email}`}
              className="lp-btn-secondary"
              onMouseEnter={() => soundEngine.hover()}
            >
              <Mail size={16} />
              <span>Email directly</span>
            </a>
          </div>
        </div>

        <div className="lp-footer-bottom">
          <span>
            &copy; {year} {PROFILE.fullName}. All rights reserved.
          </span>

          <div className="lp-footer-socials">
            <a
              href={`mailto:${PROFILE.email}`}
              className="lp-footer-link"
              onMouseEnter={() => soundEngine.hover()}
            >
              {PROFILE.email}
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="lp-footer-link"
              onMouseEnter={() => soundEngine.hover()}
            >
              GitHub <ArrowUpRight size={14} />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="lp-footer-link"
              onMouseEnter={() => soundEngine.hover()}
            >
              LinkedIn <ArrowUpRight size={14} />
            </a>
          </div>

          <button
            type="button"
            className="lp-top-btn"
            onMouseEnter={() => soundEngine.hover()}
            onClick={handleBackToTop}
            aria-label="Scroll back to top"
          >
            <span className="lp-pixel-dot" aria-hidden="true" />
            <span>Back to top</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
};
