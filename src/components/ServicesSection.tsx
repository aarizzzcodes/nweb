import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SERVICES_DATA } from '../data/portfolioData';
import { soundEngine } from '../utils/sound';

export const ServicesSection: React.FC = () => {
  const [activeId, setActiveId] = useState<string | null>(SERVICES_DATA[0].id);

  return (
    <section className="lp-section" id="services" aria-labelledby="services-heading">
      <div className="lp-container">
        <div className="lp-section-head">
          <div>
            <span className="lp-kicker">
              <span className="lp-pixel-dot" />
              Capabilities [{SERVICES_DATA.length}]
            </span>
            <h2 id="services-heading" className="lp-section-title">
              What I design &amp; build.
            </h2>
          </div>
          <p className="lp-section-note">
            Hover or select any capability row to inspect scope and deliverables.
          </p>
        </div>

        <div className="lp-services-list">
          {SERVICES_DATA.map((service) => {
            const isOpen = activeId === service.id;
            return (
              <button
                key={service.id}
                type="button"
                className={`lp-service-row ${isOpen ? 'is-open' : ''}`}
                aria-expanded={isOpen}
                onMouseEnter={() => {
                  if (activeId !== service.id) {
                    soundEngine.hover();
                    setActiveId(service.id);
                  }
                }}
                onClick={() => {
                  soundEngine.click();
                  setActiveId(isOpen ? null : service.id);
                }}
              >
                <div className="lp-service-top">
                  <span className="lp-service-num">{service.number}</span>
                  <h3 className="lp-service-title">{service.title}</h3>
                  <span className="lp-service-tag">{service.shortTag}</span>
                  <span className="lp-service-arrow" aria-hidden="true">
                    <ArrowRight size={17} />
                  </span>
                </div>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="lp-service-body"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="lp-service-body-inner">
                        <p className="lp-service-desc">{service.description}</p>
                        <div className="lp-service-deliverables">
                          {service.deliverables.map((item) => (
                            <span key={item}>
                              <span className="lp-pixel-dot" aria-hidden="true" />
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
