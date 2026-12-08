import React, { useState } from 'react';
import {
  Cpu,
  Search,
  ArrowRight,
  Zap,
  Layers,
  CheckCircle2,
  Sliders,
  FileImage,
  ShieldCheck,
  Maximize2,
  ZoomIn,
  CircuitBoard,
  BookOpen,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { TiltCard } from './TiltCard';
import { SensorDetailModal } from './SensorDetailModal';
import { PhotoLightbox } from './PhotoLightbox';
import { SensorSchematicGraphic } from './SensorSchematicGraphic';
import { SENSORS_DATA } from '../data/sensorsData';
import {
  SENSOR_APPLICATIONS_DATA,
  SensorApplicationItem,
} from '../data/sensorApplicationsData';
import { SensorCategory, SensorItem } from '../types';
import { resolveMediaPath } from '../utils/media';

type LabFilterTab = SensorCategory | 'applications';

export const SensorsLab: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<LabFilterTab>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSensor, setActiveSensor] = useState<SensorItem | null>(null);

  // Active thumbnail index for cards with 2+ photos
  const [cardPhotoIndexes, setCardPhotoIndexes] = useState<Record<string, number>>({});

  // Track which application sensor explanations are expanded (all open by default so explanations are immediately readable)
  const [collapsedApps, setCollapsedApps] = useState<Record<string, boolean>>({});

  // Lightbox state for full HD inspection (supports both sensor modules and circuit applications)
  const [lightboxData, setLightboxData] = useState<{
    name: string;
    model: string;
    photos: string[];
    initialIdx: number;
  } | null>(null);

  const toggleCardPhoto = (sensorId: string, total: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setCardPhotoIndexes((prev) => ({
      ...prev,
      [sensorId]: ((prev[sensorId] || 0) + 1) % total,
    }));
  };

  const toggleAppSensors = (appId: string) => {
    setCollapsedApps((prev) => ({
      ...prev,
      [appId]: !prev[appId],
    }));
  };

  const openLightbox = (sensor: SensorItem, photoIdx: number = 0, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setLightboxData({
      name: sensor.name,
      model: sensor.model,
      photos: (sensor.photos || []).map((p) => resolveMediaPath(p)),
      initialIdx: photoIdx,
    });
  };

  const openApplicationLightbox = (app: SensorApplicationItem, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setLightboxData({
      name: app.title,
      model: app.controller,
      photos: [resolveMediaPath(app.photo)],
      initialIdx: 0,
    });
  };

  const openLinkedSensorSpecs = (sensorId?: string) => {
    if (!sensorId) return;
    const found = SENSORS_DATA.find((s) => s.id === sensorId);
    if (found) setActiveSensor(found);
  };

  const q = searchQuery.toLowerCase().trim();

  const filteredApplications = SENSOR_APPLICATIONS_DATA.filter((app) => {
    if (selectedCategory !== 'all' && selectedCategory !== 'applications') {
      return false;
    }
    if (!q) return true;
    return (
      app.title.toLowerCase().includes(q) ||
      app.domain.toLowerCase().includes(q) ||
      app.controller.toLowerCase().includes(q) ||
      app.summary.toLowerCase().includes(q) ||
      app.circuitOperation.toLowerCase().includes(q) ||
      app.sensors.some(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.model.toLowerCase().includes(q) ||
          s.whatItIs.toLowerCase().includes(q) ||
          s.measures.toLowerCase().includes(q) ||
          s.calculates.toLowerCase().includes(q) ||
          s.howItWorks.toLowerCase().includes(q)
      )
    );
  });

  const filteredSensors =
    selectedCategory === 'applications'
      ? []
      : SENSORS_DATA.filter((sensor) => {
          const matchesCategory =
            selectedCategory === 'all' || sensor.category === selectedCategory;
          const matchesSearch =
            !q ||
            sensor.name.toLowerCase().includes(q) ||
            sensor.model.toLowerCase().includes(q) ||
            sensor.categoryLabel.toLowerCase().includes(q) ||
            sensor.interfaceType.toLowerCase().includes(q) ||
            sensor.summary.toLowerCase().includes(q) ||
            sensor.measures.toLowerCase().includes(q) ||
            sensor.calculates.toLowerCase().includes(q);

          return matchesCategory && matchesSearch;
        });

  const categories: { key: LabFilterTab; label: string; count: number; highlight?: boolean }[] = [
    { key: 'all', label: 'All Modules', count: SENSORS_DATA.length },
    {
      key: 'applications',
      label: 'Circuit Applications',
      count: SENSOR_APPLICATIONS_DATA.length,
      highlight: true,
    },
    {
      key: 'environmental',
      label: 'Environmental',
      count: SENSORS_DATA.filter((s) => s.category === 'environmental').length,
    },
    {
      key: 'motion',
      label: 'Distance & Motion',
      count: SENSORS_DATA.filter((s) => s.category === 'motion').length,
    },
    {
      key: 'optical',
      label: 'Optical & Light',
      count: SENSORS_DATA.filter((s) => s.category === 'optical').length,
    },
    {
      key: 'physical',
      label: 'Physical / Tilt',
      count: SENSORS_DATA.filter((s) => s.category === 'physical').length,
    },
    {
      key: 'magnetic',
      label: 'Magnetic & Hall',
      count: SENSORS_DATA.filter((s) => s.category === 'magnetic').length,
    },
    {
      key: 'acoustic',
      label: 'Acoustic Sound',
      count: SENSORS_DATA.filter((s) => s.category === 'acoustic').length,
    },
    {
      key: 'electrical',
      label: 'Electrical & Power',
      count: SENSORS_DATA.filter((s) => s.category === 'electrical').length,
    },
  ];

  const showApplicationsSection =
    (selectedCategory === 'all' || selectedCategory === 'applications') &&
    filteredApplications.length > 0;

  return (
    <div className="sensors-lab-section">
      {/* Sensors Lab Banner */}
      <div className="sensors-hero-card">
        <div className="sensors-hero-content">
          <div className="status-pill" style={{ marginBottom: '1rem' }}>
            <span className="pulse-dot" />
            <span>Hardware Bench & Microcontroller Telemetry</span>
          </div>

          <h2 className="section-title">
            Sensor Architecture & <span className="text-gradient">Hardware Lab</span>
          </h2>

          <p className="section-lead">
            Interactive engineering documentation for 22 sensor modules and 4 live Arduino UNO R4 Minima
            circuit applications. Inspect operating physics, pinout specifications, voltage rails,
            verified C++ drivers, and real hardware bench builds with full sensor breakdowns.
          </p>

          <div className="repo-source-badge-row">
            <span className="repo-storage-tag">
              <ShieldCheck size={14} color="#10b981" />
              <span>Verified Hardware Lab Archive • 22 Sensor Modules • 4 Live Circuit Applications</span>
            </span>
          </div>
        </div>
      </div>

      {/* Search and Category Filter Toolbar */}
      <div className="sensors-toolbar">
        <div className="sensor-search-box">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            placeholder="Search by sensor model, circuit application, or pinout (e.g. DHT11, Raindrops, Water Level, Touch, Ultrasonic)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button className="clear-search-btn" onClick={() => setSearchQuery('')}>
              Clear
            </button>
          )}
        </div>

        <div className="sensor-category-pills">
          {categories.map((cat) => (
            <button
              key={cat.key}
              className={`sensor-cat-btn ${cat.highlight ? 'sensor-cat-btn--apps' : ''} ${
                selectedCategory === cat.key ? 'active' : ''
              }`}
              onClick={() => setSelectedCategory(cat.key)}
            >
              {cat.highlight && <CircuitBoard size={14} />}
              <span>{cat.label}</span>
              <span className="cat-count">({cat.count})</span>
            </button>
          ))}
        </div>
      </div>

      {/* Live Arduino Sensor Applications & Explanations */}
      {showApplicationsSection && (
        <div className="sensor-apps-showcase" id="sensor-applications">
          <div className="sensor-apps-header">
            <div className="sensor-apps-header-left">
              <span className="sensor-apps-kicker">
                <CircuitBoard size={14} />
                <span>Applied Arduino UNO R4 Minima Circuits</span>
              </span>
              <h3 className="sensor-apps-heading">
                Real-World Sensor Applications &amp; Sensor Breakdown
              </h3>
              <p className="sensor-apps-subtitle">
                Hands-on breadboard builds wired on Arduino UNO R4 Minima—each capture explains
                every visible sensor, its physical sensing principle, and its role in the live circuit.
              </p>
            </div>
            <span className="sensor-apps-count-badge">
              {filteredApplications.length} Live Builds
            </span>
          </div>

          <div className="sensor-apps-grid">
            <AnimatePresence mode="popLayout">
              {filteredApplications.map((app, idx) => {
                const isExpanded = !collapsedApps[app.id];

                return (
                  <motion.article
                    layout
                    key={app.id}
                    className="sensor-app-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{
                      duration: 0.35,
                      delay: Math.min(idx * 0.06, 0.3),
                      ease: [0.22, 1, 0.36, 1] as const,
                    }}
                  >
                    {/* Card Top Metadata */}
                    <div className="sensor-app-card-top">
                      <span className="badge category-badge">{app.domain}</span>
                      <span className="badge sensor-model-badge">{app.controller}</span>
                    </div>

                    {/* Full-bleed Clickable Application Photo */}
                    <div
                      className="sensor-app-photo-wrap"
                      role="button"
                      tabIndex={0}
                      onClick={(e) => openApplicationLightbox(app, e)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          openApplicationLightbox(app);
                        }
                      }}
                      title="Click to inspect full resolution circuit build"
                    >
                      <img
                        src={resolveMediaPath(app.photo)}
                        alt={app.photoAlt}
                        className="sensor-app-photo"
                        loading="lazy"
                      />
                      <div className="preview-zoom-overlay">
                        <span className="zoom-overlay-chip">
                          <ZoomIn size={14} /> Inspect Circuit HD
                        </span>
                      </div>
                      <span className="attached-indicator-pill">
                        <CheckCircle2 size={11} color="#10b981" />
                        {app.sensors.length}{' '}
                        {app.sensors.length === 1 ? 'Sensor Explained' : 'Sensors & Modules Explained'}
                      </span>
                    </div>

                    {/* Title & Circuit Operation Overview */}
                    <div className="sensor-app-body">
                      <h4 className="sensor-app-title">{app.title}</h4>
                      <p className="sensor-app-summary">{app.summary}</p>

                      <div className="sensor-app-operation-box">
                        <span className="sensor-app-op-label">How the Circuit Works</span>
                        <p className="sensor-app-op-text">{app.circuitOperation}</p>
                      </div>

                      {/* Expandable / Always-Readable Sensor Explanations */}
                      <div className="sensor-app-explained-wrap">
                        <button
                          type="button"
                          className={`sensor-app-explained-toggle ${isExpanded ? 'is-open' : ''}`}
                          onClick={() => toggleAppSensors(app.id)}
                          aria-expanded={isExpanded}
                        >
                          <span className="sensor-app-toggle-title">
                            <BookOpen size={14} />
                            <span>
                              Sensors Used &amp; Explained ({app.sensors.length})
                            </span>
                          </span>
                          {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                        </button>

                        {isExpanded && (
                          <div className="sensor-app-explained-list">
                            {app.sensors.map((s) => (
                              <div key={`${app.id}-${s.name}`} className="sensor-explained-item">
                                <div className="sensor-explained-head">
                                  <div>
                                    <h5 className="sensor-explained-name">{s.name}</h5>
                                    <span className="sensor-explained-meta">
                                      {s.model} • {s.signalType} • {s.voltage}
                                    </span>
                                  </div>
                                  {s.sensorId && (
                                    <button
                                      type="button"
                                      className="sensor-explained-spec-btn"
                                      onClick={() => openLinkedSensorSpecs(s.sensorId)}
                                      title={`Open full datasheet & Arduino code for ${s.name}`}
                                    >
                                      <span>Pinout &amp; Code</span>
                                      <ArrowRight size={12} />
                                    </button>
                                  )}
                                </div>

                                <div className="sensor-explained-grid">
                                  <p className="sensor-explained-line">
                                    <strong>What it measures:</strong> {s.measures}
                                  </p>
                                  <p className="sensor-explained-line">
                                    <strong>What it calculates:</strong> {s.calculates}
                                  </p>
                                  <p className="sensor-explained-line">
                                    <strong>What it is:</strong> {s.whatItIs}
                                  </p>
                                  <p className="sensor-explained-line">
                                    <strong>How it works:</strong> {s.howItWorks}
                                  </p>
                                  <p className="sensor-explained-line">
                                    <strong>Role in circuit:</strong> {s.roleInCircuit}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      )}

      {/* Divider Heading when both Applications and 22 Modules are shown */}
      {selectedCategory === 'all' && filteredSensors.length > 0 && showApplicationsSection && (
        <div className="sensor-modules-subhead">
          <h3>Individual Sensor Modules Catalog ({filteredSensors.length})</h3>
          <p>Inspect pinouts, interactive simulations, and verified Arduino drivers for each individual sensor.</p>
        </div>
      )}

      {/* Sensor Cards Grid */}
      {filteredSensors.length > 0 && (
        <div className="sensors-grid">
          <AnimatePresence mode="popLayout">
            {filteredSensors.map((sensor, idx) => {
              // Check real photos
              const sensorPhotos = sensor.photos || [];
              const hasRealPhotos = sensorPhotos.length > 0;
              const resolvedPhotos = sensorPhotos.map((p) => resolveMediaPath(p));
              const totalPhotos = resolvedPhotos.length;
              const hasMultiplePhotos = totalPhotos > 1;
              const activePhotoIdx = (cardPhotoIndexes[sensor.id] || 0) % (totalPhotos || 1);
              const currentPhotoUrl = resolvedPhotos[activePhotoIdx];

              return (
                <motion.div
                  layout
                  key={sensor.id}
                  initial={{ opacity: 0, scale: 0.9, y: 25 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 15 }}
                  transition={{
                    duration: 0.35,
                    delay: Math.min(idx * 0.04, 0.4),
                    ease: [0.22, 1, 0.36, 1] as const,
                  }}
                >
                  <TiltCard className="sensor-card">
                    {/* Card Header */}
                    <div className="sensor-card-top">
                      <span className="badge category-badge">{sensor.categoryLabel}</span>
                      <span className="badge sensor-model-badge">{sensor.model}</span>
                    </div>

                    {/* Media Preview Window */}
                    <div className="sensor-card-media-preview">
                      {hasRealPhotos ? (
                        <div className="sensor-photo-container">
                          <img
                            src={currentPhotoUrl}
                            alt={`${sensor.name} - hardware capture`}
                            className="preview-thumb"
                            loading="lazy"
                            onError={(e) => {
                              // If an image fails to load, gracefully hide and show schematic fallback
                              (e.target as HTMLElement).style.display = 'none';
                              const parent = (e.target as HTMLElement).parentElement;
                              if (parent) {
                                const fallback = parent.querySelector('.photo-schematic-fallback');
                                if (fallback) (fallback as HTMLElement).style.display = 'block';
                              }
                            }}
                          />

                          {/* Interactive Zoom Overlay */}
                          <div
                            className="preview-zoom-overlay"
                            onClick={(e) => openLightbox(sensor, activePhotoIdx, e)}
                            title="Click to inspect in Full HD Lightbox"
                          >
                            <span className="zoom-overlay-chip">
                              <ZoomIn size={14} /> Inspect Full HD
                            </span>
                          </div>

                          {/* Hidden Schematic Fallback in case of asset 404 */}
                          <div className="photo-schematic-fallback" style={{ display: 'none', width: '100%', height: '100%' }}>
                            <SensorSchematicGraphic
                              sensorId={sensor.id}
                              name={sensor.name}
                              model={sensor.model}
                              category={sensor.category}
                              voltage={sensor.voltage}
                              interfaceType={sensor.interfaceType}
                              pins={sensor.pins}
                            />
                          </div>
                        </div>
                      ) : (
                        // Clean vector schematic blueprint for sensors awaiting hardware capture
                        <SensorSchematicGraphic
                          sensorId={sensor.id}
                          name={sensor.name}
                          model={sensor.model}
                          category={sensor.category}
                          voltage={sensor.voltage}
                          interfaceType={sensor.interfaceType}
                          pins={sensor.pins}
                        />
                      )}

                      {/* Multiple Photos Switcher Pills */}
                      {hasMultiplePhotos && (
                        <button
                          className="card-gallery-pill-btn"
                          onClick={(e) => toggleCardPhoto(sensor.id, totalPhotos, e)}
                          title="Click to toggle alternate angle"
                        >
                          <FileImage size={11} /> Angle {activePhotoIdx + 1} of {totalPhotos}
                        </button>
                      )}

                      {/* Hardware Capture Label */}
                      {hasRealPhotos && (
                        <span className="attached-indicator-pill">
                          <CheckCircle2 size={11} color="#10b981" />
                          Hardware Capture
                        </span>
                      )}
                    </div>

                    {/* Sensor Content */}
                    <div className="sensor-card-info">
                      <h4 className="sensor-title" onClick={() => setActiveSensor(sensor)}>
                        {sensor.name}
                      </h4>
                      <p className="sensor-summary">{sensor.summary}</p>

                      {/* Brief Measures -> Calculates Explanation */}
                      <dl className="sensor-mc-block">
                        <div className="sensor-mc-row">
                          <dt className="sensor-mc-label">Measures</dt>
                          <dd className="sensor-mc-value">{sensor.measures}</dd>
                        </div>
                        <div className="sensor-mc-row">
                          <dt className="sensor-mc-label is-calc">Calculates</dt>
                          <dd className="sensor-mc-value">{sensor.calculates}</dd>
                        </div>
                      </dl>
                    </div>

                    {/* Hardware Chips */}
                    <div className="sensor-chips-row">
                      <span className="chip">
                        <Zap size={12} /> {sensor.voltage}
                      </span>
                      <span className="chip">
                        <Layers size={12} /> {sensor.interfaceType.split(' ')[0]}
                      </span>
                      <span className="chip">
                        <Sliders size={12} /> {sensor.pins.length} Pins
                      </span>
                      {hasMultiplePhotos && (
                        <span className="chip highlight-chip">
                          <FileImage size={12} /> {totalPhotos} Bench Views
                        </span>
                      )}
                    </div>

                    {/* Card Actions (Pure Read-Only Inspection - No uploads!) */}
                    <div className="sensor-card-actions">
                      <button
                        className="btn btn-secondary sensor-inspect-btn"
                        onClick={() => setActiveSensor(sensor)}
                      >
                        Inspect Specs &amp; Driver <ArrowRight size={16} />
                      </button>

                      {hasRealPhotos && (
                        <button
                          className="icon-btn hd-inspect-btn"
                          title="Inspect full resolution hardware photo"
                          onClick={(e) => openLightbox(sensor, activePhotoIdx, e)}
                        >
                          <Maximize2 size={15} />
                        </button>
                      )}
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}

      {filteredSensors.length === 0 && filteredApplications.length === 0 && (
        <div className="sensors-empty-state">
          <Cpu size={48} className="empty-icon" />
          <h3>No sensors or circuit applications match &ldquo;{searchQuery}&rdquo;</h3>
          <p>Try searching for terms like DHT11, Raindrops, Water Level, Touch, Ultrasonic, IR, or Hall.</p>
          <button
            className="btn btn-secondary"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
            }}
          >
            Reset Search
          </button>
        </div>
      )}

      {/* Sensor Detail Modal (Read-Only Specs & Interactive Simulator) */}
      {activeSensor && (
        <SensorDetailModal
          sensor={activeSensor}
          onClose={() => setActiveSensor(null)}
          onOpenLightbox={(photoIdx) => openLightbox(activeSensor, photoIdx)}
        />
      )}

      {/* Full HD Photo Lightbox / Inspector */}
      {lightboxData && (
        <PhotoLightbox
          isOpen={Boolean(lightboxData)}
          onClose={() => setLightboxData(null)}
          sensorName={lightboxData.name}
          sensorModel={lightboxData.model}
          photos={lightboxData.photos}
          initialIndex={lightboxData.initialIdx}
        />
      )}
    </div>
  );
};
