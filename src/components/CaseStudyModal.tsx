import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ArrowUpRight, Eye, Crosshair, BookOpen } from 'lucide-react';
import { ProjectCaseStudy } from '../types';
import { HARDWARE_TEARDOWNS, TeardownPin } from '../data/teardownsData';
import { resolveMediaPath } from '../utils/media';
import { soundEngine } from '../utils/sound';

interface CaseStudyModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
  onOpenContact: () => void;
}

const buildLeaderPath = (pin: TeardownPin): string => {
  const dx = pin.labelX - pin.x;
  const dy = pin.labelY - pin.y;
  if (Math.abs(dx) < 3) return `M ${pin.x} ${pin.y} L ${pin.labelX} ${pin.labelY}`;
  const bendDist = Math.min(Math.abs(dx) * 0.45, Math.abs(dy) * 0.85, 14);
  const elbowX = pin.x + Math.sign(dx) * bendDist;
  return `M ${pin.x} ${pin.y} L ${elbowX} ${pin.labelY} L ${pin.labelX} ${pin.labelY}`;
};

const getCalloutPos = (pin: TeardownPin): React.CSSProperties => {
  const tx = pin.hAlign === 'left' ? '0%' : pin.hAlign === 'right' ? '-100%' : '-50%';
  const ty = pin.vAlign === 'top' ? '0%' : pin.vAlign === 'bottom' ? '-100%' : '-50%';
  return {
    left: `${pin.labelX}%`,
    top: `${pin.labelY}%`,
    transform: `translate(${tx}, ${ty})`,
  };
};

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  onClose,
  onOpenContact,
}) => {
  const [selectedTeardownIdx, setSelectedTeardownIdx] = useState(0);
  const [showAllPins, setShowAllPins] = useState(false);
  const [activePinId, setActivePinId] = useState<string | null>(null);

  useEffect(() => {
    setSelectedTeardownIdx(0);
    setShowAllPins(false);
    setActivePinId(null);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        soundEngine.modalClose();
        onClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const activeTeardown = HARDWARE_TEARDOWNS[selectedTeardownIdx] || HARDWARE_TEARDOWNS[0];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="lp-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={() => {
            soundEngine.modalClose();
            onClose();
          }}
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
        >
          <motion.div
            className="lp-case-drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="lp-drawer-header">
              <span className="lp-kicker">
                <span className="lp-pixel-dot" />
                Case Study {project.index} · {project.year}
              </span>
              <button
                type="button"
                className="lp-drawer-close"
                onClick={() => {
                  soundEngine.modalClose();
                  onClose();
                }}
                aria-label="Close case study"
              >
                <X size={18} />
              </button>
            </div>

            <div className="lp-drawer-scroll">
              <div>
                <div className="lp-work-cats">{project.categories.join(' · ')}</div>
                <h2 className="lp-case-title">{project.title}</h2>
              </div>

              {/* Interactive Hardware Teardowns Workbench when opening the Teardowns Case Study */}
              {project.interactiveMode === 'teardowns' && activeTeardown ? (
                <>
                  <div className="lp-td-tabs" role="tablist" aria-label="Disassembled devices">
                    {HARDWARE_TEARDOWNS.map((td, idx) => (
                      <button
                        key={td.id}
                        type="button"
                        role="tab"
                        aria-selected={idx === selectedTeardownIdx}
                        className={`lp-td-tab ${idx === selectedTeardownIdx ? 'is-active' : ''}`}
                        onClick={() => {
                          soundEngine.click();
                          setSelectedTeardownIdx(idx);
                          setActivePinId(null);
                        }}
                      >
                        {td.deviceName}
                      </button>
                    ))}
                  </div>

                  <div className="lp-td-stage-bar">
                    <span className="lp-kicker">
                      <span className="lp-pixel-dot" />
                      {activeTeardown.category} ({activeTeardown.pins.length} Core Parts)
                    </span>
                    <button
                      type="button"
                      className={`lp-util-btn ${showAllPins ? 'is-active' : ''}`}
                      onClick={() => {
                        soundEngine.click();
                        setShowAllPins((prev) => !prev);
                      }}
                    >
                      {showAllPins ? <Crosshair size={13} /> : <Eye size={13} />}
                      <span>{showAllPins ? 'Interactive Mode' : 'Show All Labels'}</span>
                    </button>
                  </div>

                  <div className="lp-td-stage" onClick={() => !showAllPins && setActivePinId(null)}>
                    <img
                      src={resolveMediaPath(activeTeardown.image)}
                      alt={activeTeardown.imageAlt}
                      width={activeTeardown.naturalWidth}
                      height={activeTeardown.naturalHeight}
                      referrerPolicy="no-referrer"
                    />

                    <svg className="lp-td-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      {activeTeardown.pins.map((pin) => {
                        const visible = showAllPins || activePinId === pin.id;
                        return (
                          <path
                            key={pin.id}
                            d={buildLeaderPath(pin)}
                            pathLength={100}
                            className={`lp-td-line ${visible ? 'is-active' : ''}`}
                          />
                        );
                      })}
                    </svg>

                    {activeTeardown.pins.map((pin) => {
                      const active = showAllPins || activePinId === pin.id;
                      return (
                        <button
                          key={pin.id}
                          type="button"
                          className={`lp-td-pin ${active ? 'is-active' : ''}`}
                          style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                          aria-label={`${pin.name}: ${pin.role}`}
                          onMouseEnter={() => {
                            soundEngine.hover();
                            setActivePinId(pin.id);
                          }}
                          onMouseLeave={() => !showAllPins && setActivePinId(null)}
                          onClick={(e) => {
                            e.stopPropagation();
                            soundEngine.click();
                            setActivePinId(activePinId === pin.id && !showAllPins ? null : pin.id);
                          }}
                        >
                          <span className="lp-td-pin-ring" aria-hidden="true" />
                          <span className="lp-td-pin-dot">{pin.index}</span>
                        </button>
                      );
                    })}

                    {activeTeardown.pins.map((pin) => {
                      const visible = showAllPins || activePinId === pin.id;
                      return (
                        <div
                          key={pin.id}
                          className={`lp-td-callout ${visible ? 'is-visible' : ''}`}
                          style={getCalloutPos(pin)}
                        >
                          <strong>
                            0{pin.index} · {pin.name}
                          </strong>
                          <p>{pin.role}</p>
                        </div>
                      );
                    })}
                  </div>

                  <p className="lp-case-summary">{activeTeardown.subtitle}</p>

                  {activeTeardown.glossary.length > 0 && (
                    <div>
                      <div className="lp-kicker" style={{ marginBottom: '0.85rem' }}>
                        <BookOpen size={13} />
                        Label Terms Explained ({activeTeardown.glossary.length})
                      </div>
                      <dl className="lp-td-glossary">
                        {activeTeardown.glossary.map((entry) => (
                          <div key={entry.term} className="lp-td-glossary-item">
                            <dt>{entry.term}</dt>
                            <dd>{entry.definition}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  )}
                </>
              ) : (
                <>
                  {project.image && (
                    <img
                      src={resolveMediaPath(project.image)}
                      alt={project.imageAlt || project.title}
                      className="lp-case-hero-img"
                      referrerPolicy="no-referrer"
                    />
                  )}

                  <p className="lp-case-summary">{project.summary}</p>

                  <ul className="lp-case-bullets">
                    {project.details.map((line) => (
                      <li key={line}>
                        <span className="lp-pixel-dot" style={{ marginTop: '0.5rem' }} />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>

                  {project.gallery && project.gallery.length > 0 && (
                    <div>
                      <div className="lp-kicker" style={{ marginBottom: '0.85rem' }}>
                        <span className="lp-pixel-dot" />
                        Captured Workbench Photography
                      </div>
                      <div className="lp-sensor-gallery-grid">
                        {project.gallery.map((item) => (
                          <figure key={item.src} className="lp-sensor-shot" style={{ margin: 0 }}>
                            <img
                              src={resolveMediaPath(item.src)}
                              alt={item.label}
                              loading="lazy"
                              referrerPolicy="no-referrer"
                            />
                            <figcaption>{item.label}</figcaption>
                          </figure>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}

              <div>
                <div className="lp-kicker" style={{ marginBottom: '0.7rem' }}>
                  <span className="lp-pixel-dot" />
                  Stack &amp; Tools
                </div>
                <div className="lp-case-stack">
                  {project.stack.map((tech) => (
                    <span key={tech} className="lp-stack-chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lp-hero-actions" style={{ paddingTop: '0.5rem' }}>
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="lp-btn-secondary"
                    onClick={() => soundEngine.click()}
                  >
                    View on GitHub <ArrowUpRight size={16} />
                  </a>
                )}
                <button
                  type="button"
                  className="lp-btn-primary"
                  onClick={() => {
                    soundEngine.click();
                    onClose();
                    onOpenContact();
                  }}
                >
                  Discuss a similar build <ArrowUpRight size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
