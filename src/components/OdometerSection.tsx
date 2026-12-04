import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PROFILE, TECH_AND_PLATFORMS } from '../data/portfolioData';

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

interface OdometerYearProps {
  year: number;
  triggered: boolean;
  delayOffset?: number;
}

const OdometerYear: React.FC<OdometerYearProps> = ({ year, triggered, delayOffset = 0 }) => {
  const digits = String(year)
    .split('')
    .map((d) => Number(d));

  return (
    <span className="lp-odometer-group" aria-label={String(year)}>
      {digits.map((digit, idx) => (
        <span key={`${year}-${idx}`} className="lp-digit-window" aria-hidden="true">
          <span
            className="lp-digit-reel"
            style={{
              transform: triggered ? `translateY(-${digit * 10}%)` : 'translateY(0%)',
              transitionDelay: `${delayOffset + idx * 95}ms`,
            }}
          >
            {DIGITS.map((n) => (
              <span key={n} className="lp-digit-cell">
                {n}
              </span>
            ))}
          </span>
        </span>
      ))}
    </span>
  );
};

export const OdometerSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setTriggered(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setTriggered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.28 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="lp-section"
      aria-label="Active years and technical stack"
    >
      <div className="lp-container lp-odometer-wrap">
        <div>
          <span className="lp-kicker">
            <span className="lp-pixel-dot" />
            Active Engineering Window
          </span>
        </div>

        <div className="lp-odometer-stage">
          <div className="lp-odometer-years">
            <OdometerYear year={PROFILE.startYear} triggered={triggered} delayOffset={0} />
            <span className="lp-odometer-arrow" aria-hidden="true">
              <ArrowRight size={28} />
            </span>
            <OdometerYear year={PROFILE.endYear} triggered={triggered} delayOffset={220} />
          </div>

          <div className="lp-odometer-stats">
            <div className="lp-stat-cell">
              <span className="lp-stat-num">22+</span>
              <span className="lp-stat-label">Sensor Modules</span>
            </div>
            <div className="lp-stat-cell">
              <span className="lp-stat-num">05</span>
              <span className="lp-stat-label">Teardowns Mapped</span>
            </div>
            <div className="lp-stat-cell">
              <span className="lp-stat-num">20+</span>
              <span className="lp-stat-label">Shipped Builds</span>
            </div>
          </div>
        </div>

        {/* Clean Monochrome Tools & Institutions Strip */}
        <div className="lp-tech-strip" role="list" aria-label="Core technologies and institutions">
          {TECH_AND_PLATFORMS.map((item) => (
            <div key={item} className="lp-tech-cell" role="listitem">
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
