import React from 'react';
import { MARQUEE_ITEMS } from '../data/portfolioData';

export const MarqueeSection: React.FC = () => {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <section
      className="lp-section lp-marquee-section"
      aria-label="Project highlights and engineering feedback"
    >
      <div className="lp-container">
        <div className="lp-section-head">
          <div>
            <span className="lp-kicker">
              <span className="lp-pixel-dot" />
              Notes &amp; Highlights
            </span>
            <h2 className="lp-section-title">How the work holds up.</h2>
          </div>
          <p className="lp-section-note">
            Hover or tab onto any card to pause the stream.
          </p>
        </div>
      </div>

      <div className="lp-marquee-viewport">
        <div className="lp-marquee-track">
          {repeated.map((item, idx) => {
            const isClone = idx >= MARQUEE_ITEMS.length;
            return (
              <article
                key={`${item.id}-${idx}`}
                className="lp-marquee-card"
                tabIndex={isClone ? -1 : 0}
                aria-hidden={isClone ? true : undefined}
              >
                <p className="lp-marquee-quote">“{item.quote}”</p>
                <div className="lp-marquee-foot">
                  <div>
                    <span className="lp-marquee-author">{item.author}</span>
                    <span className="lp-marquee-role">{item.role}</span>
                  </div>
                  <span className="lp-marquee-metric">{item.metric}</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
