import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PROFILE, TIMELINE_DATA } from '../data/portfolioData';
import { resolveMediaPath } from '../utils/media';

export const AboutSection: React.FC = () => {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], ['-7%', '7%']);

  return (
    <section className="lp-section" id="about" aria-labelledby="about-heading">
      <div className="lp-container">
        <div className="lp-section-head">
          <div>
            <span className="lp-kicker">
              <span className="lp-pixel-dot" />
              About · {PROFILE.location}
            </span>
            <h2 id="about-heading" className="lp-section-title">
              Software craft meets bench hardware.
            </h2>
          </div>
        </div>

        <div className="lp-about-grid">
          {/* Left: Editorial Scroll-Revealed Narrative + Timeline */}
          <div className="lp-about-copy">
            {PROFILE.bioParagraphs.map((paragraph, idx) => (
              <motion.p
                key={idx}
                className="lp-about-para"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {paragraph}
              </motion.p>
            ))}

            <div className="lp-timeline-mini" aria-label="Experience milestones">
              {TIMELINE_DATA.map((item) => (
                <motion.div
                  key={item.period}
                  className="lp-timeline-row"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="lp-timeline-period">{item.period}</span>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.summary}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Subtle Parallax-Scrolling Portrait Frame */}
          <div className="lp-about-visual">
            <div ref={frameRef} className="lp-parallax-frame">
              <motion.img
                src={resolveMediaPath(PROFILE.portraitImage)}
                alt={PROFILE.portraitAlt}
                className="lp-parallax-img"
                style={{ y: parallaxY }}
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="lp-portrait-caption">
              <span>{PROFILE.fullName} · Hardware Bench</span>
              <span>{PROFILE.location}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
