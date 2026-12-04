import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Layers, Cpu } from 'lucide-react';
import { PROJECTS_DATA } from '../data/portfolioData';
import { ProjectCaseStudy } from '../types';
import { resolveMediaPath } from '../utils/media';
import { soundEngine } from '../utils/sound';

interface WorkShowcaseProps {
  onOpenCaseStudy: (project: ProjectCaseStudy) => void;
}

const CHART_HEIGHTS = [34, 52, 46, 70, 58, 86, 62, 92, 74, 65, 84, 96];

export const WorkShowcase: React.FC<WorkShowcaseProps> = ({ onOpenCaseStudy }) => {
  const [cursorVisible, setCursorVisible] = useState(false);
  const [cursorLabel, setCursorLabel] = useState('View Case Study');
  const pillRef = useRef<HTMLDivElement | null>(null);
  const targetPos = useRef({ x: 0, y: 0 });
  const currentPos = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    const animate = () => {
      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * 0.2;
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * 0.2;

      if (pillRef.current) {
        pillRef.current.style.transform = `translate3d(${currentPos.current.x + 16}px, ${currentPos.current.y - 20}px, 0)`;
      }
      rafRef.current = window.requestAnimationFrame(animate);
    };

    rafRef.current = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(rafRef.current);
  }, []);

  const handleCardMove = (e: React.MouseEvent) => {
    targetPos.current = { x: e.clientX, y: e.clientY };
    if (!cursorVisible) {
      currentPos.current = { x: e.clientX, y: e.clientY };
    }
  };

  return (
    <section className="lp-section" id="work" aria-labelledby="work-heading">
      <div className="lp-container">
        <div className="lp-section-head">
          <div>
            <span className="lp-kicker">
              <span className="lp-pixel-dot" />
              Selected Work [{PROJECTS_DATA.length}]
            </span>
            <h2 id="work-heading" className="lp-section-title">
              Built from the circuit up.
            </h2>
          </div>
          <p className="lp-section-note">
            Real software systems, interactive hardware teardowns, 22-sensor microcontroller rigs, and hands-on CNC &amp; 3D-printed prototypes.
          </p>
        </div>

        <div className="lp-work-grid">
          {PROJECTS_DATA.map((project, idx) => (
            <motion.button
              key={project.id}
              type="button"
              className="lp-work-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.14 }}
              transition={{
                duration: 0.55,
                delay: (idx % 2) * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              onMouseEnter={(e) => {
                soundEngine.hover();
                targetPos.current = { x: e.clientX, y: e.clientY };
                currentPos.current = { x: e.clientX, y: e.clientY };
                setCursorLabel(
                  project.interactiveMode === 'teardowns'
                    ? 'Inspect 5 Teardowns'
                    : 'View Case Study'
                );
                setCursorVisible(true);
              }}
              onMouseMove={handleCardMove}
              onMouseLeave={() => setCursorVisible(false)}
              onClick={() => {
                soundEngine.modalOpen();
                setCursorVisible(false);
                onOpenCaseStudy(project);
              }}
            >
              <div className="lp-work-media">
                {project.image ? (
                  <img
                    src={resolveMediaPath(project.image)}
                    alt={project.imageAlt || project.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                ) : project.visualType === 'dashboard' ? (
                  <div className="lp-code-visual" aria-hidden="true">
                    <div className="lp-code-visual-top">
                      <span>PULSEFLOW // WS STREAM</span>
                      <span>12ms LATENCY</span>
                    </div>
                    <div className="lp-code-visual-bars">
                      {CHART_HEIGHTS.map((h, i) => (
                        <span
                          key={i}
                          style={{ height: `${h}%` }}
                          className={i === 7 || i === 11 ? 'is-hot' : ''}
                        />
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="lp-code-visual" aria-hidden="true">
                    <div className="lp-code-visual-top">
                      <span>NEURALVISION + AQUA SENTINEL</span>
                      <span>PYTORCH · ARDUINO</span>
                    </div>
                    <div className="lp-pipeline-nodes">
                      <div className="lp-pipeline-box">
                        <strong>01 INGEST</strong>
                        <span>OpenCV / HC-SR04</span>
                      </div>
                      <div className="lp-pipeline-box">
                        <strong>02 INFER</strong>
                        <span>FastAPI Batching</span>
                      </div>
                      <div className="lp-pipeline-box">
                        <strong>03 ALERT</strong>
                        <span>Telemetry Stream</span>
                      </div>
                    </div>
                  </div>
                )}

                {project.interactiveMode === 'teardowns' && (
                  <span className="lp-work-interactive-badge">
                    <Layers size={12} /> Interactive Hotspot Lab
                  </span>
                )}
                {project.interactiveMode === 'sensors' && (
                  <span className="lp-work-interactive-badge">
                    <Cpu size={12} /> 22 Sensors + Bench Photos
                  </span>
                )}
              </div>

              <div className="lp-work-meta-row">
                <span>{project.index} / {project.categories.join(' · ')}</span>
                <span>{project.year}</span>
              </div>

              <div className="lp-work-title-row">
                <h3 className="lp-work-title">{project.title}</h3>
                <ArrowUpRight size={19} aria-hidden="true" />
              </div>

              <p className="lp-work-tagline">{project.tagline}</p>

              <div className="lp-work-cats">
                {project.stack.slice(0, 4).map((tech, i) => (
                  <React.Fragment key={tech}>
                    {i > 0 && <span aria-hidden="true">/</span>}
                    <span>{tech}</span>
                  </React.Fragment>
                ))}
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Floating Custom Cursor Pill */}
      <div
        ref={pillRef}
        className="lp-cursor-pill"
        aria-hidden="true"
        style={{
          opacity: cursorVisible ? 1 : 0,
          transition: 'opacity 0.16s ease',
        }}
      >
        <span className="lp-pixel-dot" />
        <span>{cursorLabel}</span>
        <ArrowUpRight size={13} />
      </div>
    </section>
  );
};
