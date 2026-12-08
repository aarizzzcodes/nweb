// Portfolio module: HardwareTeardowns
import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, Crosshair, Maximize2, X, Cpu, BookOpen, ChevronDown, Wrench, ListOrdered } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';
import { HARDWARE_TEARDOWNS, TeardownItem, TeardownPin } from '../data/teardownsData';
import { resolveMediaPath } from '../utils/media';

/**
 * Computes a clean, two-segment technical elbow polyline (in 0–100 SVG viewBox coordinates)
 * connecting the component pin (x, y) to the HUD callout anchor (labelX, labelY).
 */
const buildLeaderPath = (pin: TeardownPin): string => {
  const dx = pin.labelX - pin.x;
  const dy = pin.labelY - pin.y;

  // Vertical straight-up or straight-down leader when nearly aligned horizontally
  if (Math.abs(dx) < 3) {
    return `M ${pin.x} ${pin.y} L ${pin.labelX} ${pin.labelY}`;
  }

  // Create a crisp 45-degree technical bend before running horizontally to the label anchor
  const bendDist = Math.min(Math.abs(dx) * 0.45, Math.abs(dy) * 0.85, 14);
  const elbowX = pin.x + Math.sign(dx) * bendDist;
  const elbowY = pin.labelY;

  return `M ${pin.x} ${pin.y} L ${elbowX} ${elbowY} L ${pin.labelX} ${pin.labelY}`;
};

/**
 * Computes inline CSS positioning for a HUD callout card so that callouts near the left,
 * right, top, or bottom edges automatically flip inward and never clip outside the image stage.
 */
const getCalloutPositionStyle = (pin: TeardownPin): React.CSSProperties => {
  let translateX = '-50%';
  let translateY = '-50%';

  if (pin.hAlign === 'left') translateX = '0%';
  if (pin.hAlign === 'right') translateX = '-100%';

  if (pin.vAlign === 'top') translateY = '0%';
  if (pin.vAlign === 'bottom') translateY = '-100%';

  return {
    left: `${pin.labelX}%`,
    top: `${pin.labelY}%`,
    transform: `translate(${translateX}, ${translateY})`,
  };
};

interface TeardownStageProps {
  item: TeardownItem;
  showAll: boolean;
  activePinId: string | null;
  onSelectPin: (id: string | null) => void;
  isModal?: boolean;
}

const TeardownStage: React.FC<TeardownStageProps> = ({
  item,
  showAll,
  activePinId,
  onSelectPin,
  isModal = false,
}) => {
  const isPinVisible = (pinId: string) => showAll || activePinId === pinId;

  return (
    <div
      className={`teardown-stage ${showAll ? 'is-show-all' : ''} ${isModal ? 'is-modal-stage' : ''}`}
      onClick={(e) => {
        if (e.target === e.currentTarget && !showAll) {
          onSelectPin(null);
        }
      }}
    >
      <img
        src={resolveMediaPath(item.image)}
        alt={item.imageAlt}
        width={item.naturalWidth}
        height={item.naturalHeight}
        className="teardown-stage-img"
        loading="lazy"
        referrerPolicy="no-referrer"
        onClick={() => {
          if (!showAll) onSelectPin(null);
        }}
      />

      {/* Subtle dark vignette around edges for high-contrast HUD legibility */}
      <div className="teardown-stage-vignette" aria-hidden="true" />

      {/* Animated SVG Leader Lines Layer */}
      <svg
        className="teardown-leader-svg"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <filter id={`glow-${item.id}-${isModal ? 'm' : 'c'}`} x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="0.55" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {item.pins.map((pin, idx) => {
          const active = isPinVisible(pin.id);
          const highlighted = activePinId === pin.id;
          const d = buildLeaderPath(pin);
          const staggerDelay = showAll ? `${idx * 65}ms` : '0ms';

          return (
            <g
              key={pin.id}
              className={`teardown-leader-group ${active ? 'is-active' : ''} ${highlighted ? 'is-focused' : ''}`}
            >
              {/* Soft outer glow trail */}
              <path
                d={d}
                pathLength={100}
                className="teardown-leader-glow"
                style={{ transitionDelay: staggerDelay }}
                filter={`url(#glow-${item.id}-${isModal ? 'm' : 'c'})`}
              />
              {/* Crisp technical leader stroke */}
              <path
                d={d}
                pathLength={100}
                className="teardown-leader-line"
                style={{ transitionDelay: staggerDelay }}
              />
              {/* Terminal anchor node where line connects to the HUD card */}
              <circle
                cx={pin.labelX}
                cy={pin.labelY}
                r={highlighted ? 0.95 : 0.72}
                className="teardown-leader-node"
                style={{ transitionDelay: staggerDelay }}
              />
            </g>
          );
        })}
      </svg>

      {/* Radar Pulse Hotspot Pins */}
      {item.pins.map((pin) => {
        const active = isPinVisible(pin.id);
        const focused = activePinId === pin.id;

        return (
          <button
            key={pin.id}
            type="button"
            className={`teardown-pin-btn ${active ? 'is-active' : ''} ${focused ? 'is-focused' : ''}`}
            style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
            aria-label={`Part 0${pin.index} — ${pin.name}: ${pin.role}`}
            aria-pressed={focused}
            onMouseEnter={() => onSelectPin(pin.id)}
            onMouseLeave={() => {
              if (!showAll) onSelectPin(null);
            }}
            onFocus={() => onSelectPin(pin.id)}
            onClick={(e) => {
              e.stopPropagation();
              onSelectPin(activePinId === pin.id && !showAll ? null : pin.id);
            }}
          >
            <span className="teardown-pin-radar" aria-hidden="true" />
            <span className="teardown-pin-radar teardown-pin-radar-delayed" aria-hidden="true" />
            <span className="teardown-pin-core" aria-hidden="true">
              <span className="teardown-pin-index">{pin.index}</span>
            </span>
          </button>
        );
      })}

      {/* Floating Glassmorphic HUD Callouts */}
      <div className="teardown-callouts-layer" aria-live="polite">
        {item.pins.map((pin, idx) => {
          const visible = isPinVisible(pin.id);
          const focused = activePinId === pin.id;
          const posStyle = getCalloutPositionStyle(pin);

          return (
            <div
              key={pin.id}
              className={`teardown-hud-callout ${visible ? 'is-visible' : ''} ${focused ? 'is-focused' : ''} ${showAll ? 'is-all-mode' : 'is-single-mode'}`}
              style={{
                ...posStyle,
                transitionDelay: showAll && visible ? `${idx * 65 + 90}ms` : '0ms',
              }}
              onMouseEnter={() => {
                if (visible) onSelectPin(pin.id);
              }}
              onClick={(e) => {
                e.stopPropagation();
                onSelectPin(pin.id);
              }}
            >
              <div className="teardown-hud-header">
                <span className="teardown-hud-idx">0{pin.index}</span>
                <span className="teardown-hud-title">{pin.name}</span>
              </div>
              <p className="teardown-hud-role">{pin.role}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

interface MappedPartsListProps {
  item: TeardownItem;
  activePinId: string | null;
  showAll: boolean;
  onSelectPin: (id: string | null) => void;
  isModal?: boolean;
}

/**
 * Renders a strict 1-to-1 numbered breakdown (Part 01 -> Part 0N) synchronized with the
 * numbered pins on the photograph so there is zero ambiguity between pin numbers and explanations.
 */
const MappedPartsBreakdown: React.FC<MappedPartsListProps> = ({
  item,
  activePinId,
  showAll,
  onSelectPin,
  isModal = false,
}) => {
  return (
    <div
      className={`teardown-mapped-list ${isModal ? 'is-modal-mapped' : ''}`}
      role="list"
      aria-label={`${item.deviceName} numbered parts 1 to ${item.pins.length} explained`}
    >
      {item.pins.map((pin) => {
        const isSelected = activePinId === pin.id;

        return (
          <div
            key={pin.id}
            role="listitem"
            className={`teardown-mapped-row ${isSelected ? 'is-selected' : ''}`}
            onMouseEnter={() => onSelectPin(pin.id)}
            onMouseLeave={() => {
              if (!showAll) onSelectPin(null);
            }}
            onClick={() => onSelectPin(isSelected && !showAll ? null : pin.id)}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectPin(isSelected && !showAll ? null : pin.id);
              }
            }}
          >
            <div className="teardown-mapped-row-head">
              <span className="teardown-mapped-badge">Part 0{pin.index}</span>
              <div className="teardown-mapped-title-wrap">
                <h4 className="teardown-mapped-title">{pin.name}</h4>
                <span className="teardown-mapped-spec">{pin.keySpec}</span>
              </div>
            </div>
            <p className="teardown-mapped-explanation">{pin.elaborateExplanation}</p>
          </div>
        );
      })}
    </div>
  );
};

interface TeardownCardProps {
  item: TeardownItem;
  index: number;
  isFeaturedCenter?: boolean;
  onExpand: (item: TeardownItem, showAll: boolean) => void;
}

const TeardownCard: React.FC<TeardownCardProps> = ({
  item,
  index,
  isFeaturedCenter = false,
  onExpand,
}) => {
  const [showAll, setShowAll] = useState(false);
  const [activePinId, setActivePinId] = useState<string | null>(null);
  const [showPartsGuide, setShowPartsGuide] = useState(true);
  const [showTerms, setShowTerms] = useState(false);

  const handleToggleMode = () => {
    setShowAll((prev) => {
      const next = !prev;
      if (!next) setActivePinId(null);
      return next;
    });
  };

  return (
    <motion.article
      className={`teardown-card ${isFeaturedCenter ? 'teardown-card-centered' : ''}`}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.5,
        delay: index * 0.07,
        ease: [0.22, 1, 0.36, 1] as const,
      }}
    >
      {/* Clean Card Header with Unboxed Metadata + Mode Toggle */}
      <div className="teardown-card-header">
        <div className="teardown-card-heading">
          <div className="teardown-card-meta">
            <span>{item.category}</span>
            <span className="teardown-meta-dot" aria-hidden="true">·</span>
            <span>Parts 01–0{item.pins.length} Mapped</span>
          </div>
          <h3 className="teardown-card-title">{item.deviceName}</h3>
        </div>

        <div className="teardown-card-controls">
          <button
            type="button"
            className={`teardown-mode-btn ${showAll ? 'is-active' : ''}`}
            onClick={handleToggleMode}
            aria-pressed={showAll}
          >
            {showAll ? <Crosshair size={14} /> : <Eye size={14} />}
            <span>{showAll ? 'Interactive Mode' : 'Show All Labels'}</span>
          </button>

          <button
            type="button"
            className="teardown-expand-btn"
            onClick={() => onExpand(item, showAll)}
            aria-label={`Inspect ${item.deviceName} teardown fullscreen`}
            title="Fullscreen inspection"
          >
            <Maximize2 size={15} />
          </button>
        </div>
      </div>

      {/* Interactive Hotspot Overlay Stage */}
      <TeardownStage
        item={item}
        showAll={showAll}
        activePinId={activePinId}
        onSelectPin={setActivePinId}
      />

      {/* Strictly Mapped 1-to-1 Numbered Parts Breakdown + Engineering Glossary */}
      <div className="teardown-card-footer">
        <p className="teardown-card-subtitle">{item.subtitle}</p>

        {item.diagnosticNote && (
          <div className="teardown-diagnostic-row">
            <Wrench size={13} className="teardown-diagnostic-icon" aria-hidden="true" />
            <span>
              <strong>Diagnostic Role:</strong> {item.diagnosticNote}
            </span>
          </div>
        )}

        {/* Quick-Jump Pin Selector Strip (01 .. 0N) */}
        <div className="teardown-parts-strip" role="list" aria-label={`Jump to numbered pin on ${item.deviceName}`}>
          {item.pins.map((pin) => {
            const isSelected = activePinId === pin.id;
            return (
              <button
                key={pin.id}
                type="button"
                role="listitem"
                className={`teardown-part-trigger ${isSelected ? 'is-selected' : ''}`}
                onMouseEnter={() => setActivePinId(pin.id)}
                onMouseLeave={() => {
                  if (!showAll) setActivePinId(null);
                }}
                onClick={() => {
                  setShowPartsGuide(true);
                  setActivePinId(isSelected && !showAll ? null : pin.id);
                }}
              >
                <span className="teardown-part-num">0{pin.index}</span>
                <span className="teardown-part-name">{pin.name}</span>
              </button>
            );
          })}
        </div>

        {/* Elaborate 1-to-1 Numbered Part Explanations (Part 01 -> Part 0N) */}
        <div className="teardown-mapped-wrap">
          <button
            type="button"
            className={`teardown-glossary-toggle ${showPartsGuide ? 'is-open' : ''}`}
            onClick={() => setShowPartsGuide((prev) => !prev)}
            aria-expanded={showPartsGuide}
          >
            <span className="teardown-glossary-toggle-left">
              <ListOrdered size={14} aria-hidden="true" />
              <span>Labelled Parts Explained (Part 01 – Part 0{item.pins.length})</span>
            </span>
            <ChevronDown size={15} className="teardown-glossary-chevron" aria-hidden="true" />
          </button>

          <AnimatePresence initial={false}>
            {showPartsGuide && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] as const }}
                style={{ overflow: 'hidden' }}
              >
                <MappedPartsBreakdown
                  item={item}
                  activePinId={activePinId}
                  showAll={showAll}
                  onSelectPin={setActivePinId}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Separate General Engineering Glossary (distinct from numbered pins) */}
        {item.glossary.length > 0 && (
          <div className="teardown-glossary-wrap">
            <button
              type="button"
              className={`teardown-glossary-toggle ${showTerms ? 'is-open' : ''}`}
              onClick={() => setShowTerms((prev) => !prev)}
              aria-expanded={showTerms}
            >
              <span className="teardown-glossary-toggle-left">
                <BookOpen size={14} aria-hidden="true" />
                <span>Engineering Terms Glossary ({item.glossary.length})</span>
              </span>
              <ChevronDown size={15} className="teardown-glossary-chevron" aria-hidden="true" />
            </button>

            <AnimatePresence initial={false}>
              {showTerms && (
                <motion.dl
                  className="teardown-glossary-list"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] as const }}
                >
                  {item.glossary.map((entry) => (
                    <div key={entry.term} className="teardown-glossary-item">
                      <dt className="teardown-glossary-term">{entry.term}</dt>
                      <dd className="teardown-glossary-def">{entry.definition}</dd>
                    </div>
                  ))}
                </motion.dl>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </motion.article>
  );
};

export const HardwareTeardowns: React.FC = () => {
  const [expandedState, setExpandedState] = useState<{
    item: TeardownItem;
    showAll: boolean;
  } | null>(null);
  const [modalActivePin, setModalActivePin] = useState<string | null>(null);

  const handleCloseModal = useCallback(() => {
    setExpandedState(null);
    setModalActivePin(null);
  }, []);

  useEffect(() => {
    if (!expandedState) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleCloseModal();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [expandedState, handleCloseModal]);

  return (
    <section className="section-container teardowns-section" id="hardware-teardowns">
      <ScrollReveal direction="up" distance={24} className="section-header">
        <span className="section-tag">Reverse Engineering &amp; Disassembly</span>
        <h2 className="section-title">Hardware Teardowns</h2>
        <p className="teardowns-lead">
          Hands-on teardowns of real consumer hardware mapped 1-to-1 from numbered pins on the board to detailed component breakdowns below. Hover or tap any pin or numbered part row (Part 01 – Part 05) to highlight it live on the PCB.
        </p>
      </ScrollReveal>

      <div className="teardowns-grid">
        {HARDWARE_TEARDOWNS.map((item, idx) => (
          <TeardownCard
            key={item.id}
            item={item}
            index={idx}
            isFeaturedCenter={idx === HARDWARE_TEARDOWNS.length - 1 && HARDWARE_TEARDOWNS.length % 2 === 1}
            onExpand={(selected, showAllMode) => {
              setExpandedState({ item: selected, showAll: showAllMode });
              setModalActivePin(null);
            }}
          />
        ))}
      </div>

      {/* Fullscreen Interactive Teardown Inspector Modal */}
      <AnimatePresence>
        {expandedState && (
          <div
            className="teardown-modal-backdrop"
            onClick={handleCloseModal}
            role="dialog"
            aria-modal="true"
            aria-label={`${expandedState.item.deviceName} interactive teardown`}
          >
            <motion.div
              className="teardown-modal-shell"
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] as const }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="teardown-modal-header">
                <div className="teardown-modal-title-group">
                  <span className="teardown-modal-kicker">
                    <Cpu size={13} /> {expandedState.item.category} · Parts 01–0{expandedState.item.pins.length}
                  </span>
                  <h3>{expandedState.item.deviceName}</h3>
                </div>

                <div className="teardown-modal-actions">
                  <button
                    type="button"
                    className={`teardown-mode-btn ${expandedState.showAll ? 'is-active' : ''}`}
                    onClick={() =>
                      setExpandedState((prev) =>
                        prev ? { ...prev, showAll: !prev.showAll } : null
                      )
                    }
                    aria-pressed={expandedState.showAll}
                  >
                    {expandedState.showAll ? <Crosshair size={14} /> : <Eye size={14} />}
                    <span>{expandedState.showAll ? 'Interactive Mode' : 'Show All Labels'}</span>
                  </button>

                  <button
                    type="button"
                    className="teardown-modal-close"
                    onClick={handleCloseModal}
                    aria-label="Close fullscreen teardown inspector"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>

              <div className="teardown-modal-body">
                <div className="teardown-modal-stage-wrap">
                  <TeardownStage
                    item={expandedState.item}
                    showAll={expandedState.showAll}
                    activePinId={modalActivePin}
                    onSelectPin={setModalActivePin}
                    isModal
                  />

                  {/* Strict 1-to-1 Numbered Parts Breakdown inside Modal */}
                  <div className="teardown-modal-glossary">
                    <div className="teardown-modal-glossary-heading">
                      <ListOrdered size={14} aria-hidden="true" />
                      <span>Labelled Parts Explained (Part 01 – Part 0{expandedState.item.pins.length})</span>
                    </div>
                    <MappedPartsBreakdown
                      item={expandedState.item}
                      activePinId={modalActivePin}
                      showAll={expandedState.showAll}
                      onSelectPin={setModalActivePin}
                      isModal
                    />
                  </div>

                  {expandedState.item.glossary.length > 0 && (
                    <div className="teardown-modal-glossary">
                      <div className="teardown-modal-glossary-heading">
                        <BookOpen size={14} aria-hidden="true" />
                        <span>Engineering Terms Glossary</span>
                      </div>
                      <dl className="teardown-glossary-list is-modal-glossary">
                        {expandedState.item.glossary.map((entry) => (
                          <div key={entry.term} className="teardown-glossary-item">
                            <dt className="teardown-glossary-term">{entry.term}</dt>
                            <dd className="teardown-glossary-def">{entry.definition}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
