// Portfolio module: Projects
import React, { useState, useEffect } from 'react';
import { ExternalLink, Cpu, Sparkles, ArrowRight, X, Maximize2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { GithubIcon } from './Icons';
import { TiltCard } from './TiltCard';
import { ScrollReveal } from './ScrollReveal';
import { Project, ProjectCategory } from '../types';
import { resolveMediaPath } from '../utils/media';

const PROJECTS: Project[] = [
  {
    id: 'sensors-lab-project',
    category: 'iot',
    categoryLabel: 'IoT & Embedded Sensors',
    title: 'Multi-Sensor Microcontroller Telemetry Suite',
    description: 'Hardware testbench & driver framework integrating 22 distinct sensors for environmental, acoustic, optical, and Hall magnetic measurements.',
    tags: ['22 Sensors', 'Arduino', 'ESP32', 'I2C/SPI/1-Wire', 'Telemetry'],
    githubUrl: 'https://github.com/aarizzzcodes',
    demoUrl: '#',
  },
  {
    id: 'concentric-fidget',
    category: 'iot',
    categoryLabel: 'CAD & 3D Printing',
    title: '3D-Printed Concentric Print-in-Place Gyro / Fidget',
    description: 'I learnt how to operate and work on the 3D printing machine hands-on and made this multi-ring concentric print-in-place mechanical fidget, tuning radial clearances and layer tolerances for smooth, independent ring rotation straight off the print bed without supports or post-print assembly.',
    tags: ['Fusion 360', 'FDM 3D Printing', 'PLA', 'Print-in-Place Tolerances'],
    image: './assets/aistudio/3d-fidget_01623c01.jpg',
    imageAlt: '3D-printed black concentric print-in-place ring fidget',
  },
  {
    id: 'cnc-geometric-star',
    category: 'iot',
    categoryLabel: 'CNC Machining & Fabrication',
    title: 'CNC Wood-Carved Geometric Star',
    description: 'Learned to set up, calibrate, and operate a CNC wood-carving router to fabricate a precision five-pointed wooden star with a center through-hole. Handled machine zeroing, workpiece clamping, 2D vector toolpath setup, spindle feed rate calibration, and cut depth control to achieve clean outer contours, sharp vertex geometry, and smooth surface edges without tear-out.',
    tags: ['CNC Wood Router', 'Machine Operation & Calibration', 'CAD/CAM Toolpaths', 'G-Code'],
    image: './assets/aistudio/photo_2_2026-11-30_00-54-57_204eace0.jpg',
    imageAlt: 'CNC wood-carved five-pointed star with center bore',
  },
  {
    id: 'pulseflow',
    category: 'web',
    categoryLabel: 'Web Application',
    title: 'PulseFlow Analytics Dashboard',
    description: 'Real-time metrics visualization with live charts, WebSocket updates, and customizable widgets.',
    tags: ['React', 'TypeScript', 'Tailwind', 'Chart.js'],
    githubUrl: 'https://github.com/aarizzzcodes',
    demoUrl: '#',
  },
  {
    id: 'aqua-sentinel',
    category: 'iot',
    categoryLabel: 'IoT & Embedded',
    title: 'Smart Aqua Sentinel',
    description: 'Microcontroller system with ultrasonic level sensing, automated flow alerts, and cloud telemetry.',
    tags: ['Arduino', 'C++', 'Sensors', 'Telemetry'],
    githubUrl: 'https://github.com/aarizzzcodes',
    demoUrl: '#',
  },
  {
    id: 'neuralvision',
    category: 'systems',
    categoryLabel: 'Systems & Python',
    title: 'NeuralVision Pipeline',
    description: 'Automated visual detection pipeline with high-throughput batching and inference streaming.',
    tags: ['Python', 'OpenCV', 'PyTorch', 'FastAPI'],
    githubUrl: 'https://github.com/aarizzzcodes',
    demoUrl: '#',
  },
];

export const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  const scrollToSensorsLab = () => {
    const target = document.getElementById('sensors-lab');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const filteredProjects = PROJECTS.filter((project) => {
    if (activeFilter === 'all' || activeFilter === 'sensors') return true;
    return project.category === activeFilter;
  });

  return (
    <section className="section-container" id="projects">
      <ScrollReveal direction="up" distance={25} className="section-header">
        <span className="section-tag">Portfolio & Laboratory</span>
        <h2 className="section-title">Featured Creations & Hardware</h2>
      </ScrollReveal>

      {/* Filter Bar with dedicated Sensors Lab button */}
      <ScrollReveal direction="up" delay={0.1} distance={20} className="filter-bar">
        <button
          className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
          onClick={() => setActiveFilter('all')}
        >
          All Projects
        </button>
        <button
          type="button"
          className="filter-btn sensor-filter-btn"
          onClick={scrollToSensorsLab}
        >
          <Cpu size={15} style={{ marginRight: '6px' }} />
          Sensors Lab (22 Modules)
        </button>
        <button
          className={`filter-btn ${activeFilter === 'web' ? 'active' : ''}`}
          onClick={() => setActiveFilter('web')}
        >
          Web & Apps
        </button>
        <button
          className={`filter-btn ${activeFilter === 'iot' ? 'active' : ''}`}
          onClick={() => setActiveFilter('iot')}
        >
          IoT & Hardware
        </button>
        <button
          className={`filter-btn ${activeFilter === 'systems' ? 'active' : ''}`}
          onClick={() => setActiveFilter('systems')}
        >
          Systems & Python
        </button>
      </ScrollReveal>

      {/* Spotlight banner inside Projects linking to the Sensors Workbench */}
      <div className="sensor-spotlight-banner">
        <div className="spotlight-left">
          <span className="spotlight-badge">
            <Sparkles size={14} /> Hardware Workbench Subpart
          </span>
          <h3>Physical Computing & 22-Sensor Laboratory</h3>
          <p>
            Worked with 22 distinct microcontrollers and analog/digital sensors including Ultrasonic, Barometric BMP280, PIR Motion, Soil Moisture, Laser, and Hall sensors.
          </p>
        </div>
        <a
          href="#sensors-lab"
          className="btn btn-primary spotlight-cta-btn"
        >
          Enter Sensors Lab <ArrowRight size={18} />
        </a>
      </div>

      <motion.div layout className="projects-grid">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => (
            <motion.div
              layout
              key={project.id}
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1] as const,
              }}
            >
              <TiltCard className="project-card" data-category={project.category}>
                <div>
                  <div className="project-header">
                    <span className="category-badge">{project.categoryLabel}</span>
                    <div className="project-links">
                      {project.id === 'sensors-lab-project' ? (
                        <button
                          type="button"
                          className="icon-btn"
                          title="Open Sensors Lab"
                          aria-label="Open Sensors Lab"
                          onClick={scrollToSensorsLab}
                          style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                        >
                          <Cpu size={18} />
                        </button>
                      ) : project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="icon-btn"
                          title="View Source"
                          aria-label="View Source"
                        >
                          <GithubIcon size={18} />
                        </a>
                      ) : null}

                      {project.demoUrl ? (
                        <a
                          href={project.id === 'sensors-lab-project' ? '#sensors-lab' : project.demoUrl}
                          className="icon-btn"
                          title={project.id === 'sensors-lab-project' ? 'Launch Lab' : 'Live Demo'}
                          aria-label={project.id === 'sensors-lab-project' ? 'Launch Lab' : 'Live Demo'}
                          onClick={(e) => {
                            if (project.id === 'sensors-lab-project') {
                              e.preventDefault();
                              scrollToSensorsLab();
                            } else if (project.demoUrl === '#') {
                              e.preventDefault();
                            }
                          }}
                        >
                          <ExternalLink size={18} />
                        </a>
                      ) : project.image ? (
                        <button
                          type="button"
                          className="icon-btn"
                          title="View Details"
                          aria-label={`View details for ${project.title}`}
                          onClick={() => setSelectedProject(project)}
                          style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                        >
                          <Maximize2 size={17} />
                        </button>
                      ) : null}
                    </div>
                  </div>

                  {project.image && (
                    <div
                      className="project-card-thumb-wrap"
                      onClick={() => setSelectedProject(project)}
                      role="button"
                      tabIndex={0}
                      aria-label={`Inspect ${project.title}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedProject(project);
                        }
                      }}
                    >
                      <img
                        src={resolveMediaPath(project.image)}
                        alt={project.imageAlt || project.title}
                        className="project-card-thumb"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  )}

                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>

                <div>
                  <div className="tag-group">
                    {project.tags.map((tag) => (
                      <span key={tag} className="badge">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {project.id === 'sensors-lab-project' && (
                    <a
                      href="#sensors-lab"
                      className="btn btn-secondary"
                      style={{ marginTop: '1rem', width: '100%', justifyContent: 'center' }}
                    >
                      Explore All 22 Sensors & Pinouts <ArrowRight size={16} />
                    </a>
                  )}

                  {!project.demoUrl && project.image && (
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setSelectedProject(project)}
                      style={{ marginTop: '1rem', width: '100%', justifyContent: 'center' }}
                    >
                      View Details <ArrowRight size={16} />
                    </button>
                  )}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div
            className="sensor-modal-backdrop"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
          >
            <motion.div
              className="sensor-detail-modal"
              initial={{ opacity: 0, scale: 0.95, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] as const }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sensor-modal-header">
                <div>
                  <span className="modal-tag">{selectedProject.categoryLabel}</span>
                  <h2>{selectedProject.title}</h2>
                </div>
                <button
                  type="button"
                  className="modal-close-btn"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="sensor-detail-body">
                {selectedProject.image && (
                  <div className="project-modal-image-wrap">
                    <img
                      src={resolveMediaPath(selectedProject.image)}
                      alt={selectedProject.imageAlt || selectedProject.title}
                      className="project-modal-image"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                )}

                <p className="project-modal-description">{selectedProject.description}</p>

                <div className="tag-group">
                  {selectedProject.tags.map((tag) => (
                    <span key={tag} className="badge">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

