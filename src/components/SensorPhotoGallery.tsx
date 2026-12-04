// Portfolio module: SensorPhotoGallery
import React, { useState, useMemo } from 'react';
import {
  Camera,
  Cpu,
  Search,
  ZoomIn,
  Sparkles,
  Sliders,
  ArrowRight,
  Code2,
  Activity,
  Zap,
  Tag,
  Grid,
  Columns3,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { TiltCard } from './TiltCard';
import { PhotoLightbox } from './PhotoLightbox';
import { SensorDetailModal } from './SensorDetailModal';
import { SENSORS_DATA } from '../data/sensorsData';
import { SensorItem } from '../types';
import { resolveMediaPath } from '../utils/media';

export interface GalleryPhotoItem {
  id: string;
  sensorId: string;
  title: string;
  sensorName: string;
  sensorModel: string;
  viewLabel: string;
  imagePath: string;
  category: 'environmental' | 'motion' | 'optical' | 'physical' | 'magnetic' | 'soil';
  categoryLabel: string;
  angleDescription: string;
  aspectRatio: 'landscape' | 'portrait' | 'square';
  voltage: string;
  interfaceType: string;
  highlights: string[];
  keyComponents: string[];
}

export const SENSOR_GALLERY_PHOTOS: GalleryPhotoItem[] = [
  {
    id: 'photo-dht11-1',
    sensorId: 'dht11',
    title: 'DHT11 Temp & Humidity Sensor — Primary Macro',
    sensorName: 'DHT11 Temperature & Humidity Sensor',
    sensorModel: 'DHT11',
    viewLabel: 'Primary Macro',
    imagePath: '/media/sensors/temp hum.JPG',
    category: 'environmental',
    categoryLabel: 'Environmental',
    angleDescription: 'Primary PCB top-down view showing polymer humidity substrate and NTC thermistor inside blue vented housing.',
    aspectRatio: 'landscape',
    voltage: '3.3V – 5.5V DC',
    interfaceType: '1-Wire Digital Signal',
    highlights: ['Single-bus digital output', 'High humidity calibration', 'Long-term stability'],
    keyComponents: ['Capacitive RH element', 'NTC thermistor', '8-bit OTP MCU onboard'],
  },
  {
    id: 'photo-dht11-2',
    sensorId: 'dht11',
    title: 'DHT11 Digital Module — Oblique Close-Up',
    sensorName: 'DHT11 Temperature & Humidity Sensor',
    sensorModel: 'DHT11',
    viewLabel: 'Oblique Angle',
    imagePath: '/media/sensors/temp hu.JPG',
    category: 'environmental',
    categoryLabel: 'Environmental',
    angleDescription: 'Oblique angle highlighting 4-pin header (VCC, DATA, NC, GND) and protective slotted grill casing.',
    aspectRatio: 'portrait',
    voltage: '3.3V – 5.5V DC',
    interfaceType: '1-Wire Digital Signal',
    highlights: ['Pin spacing 2.54mm pitch', 'Pre-calibrated digital bus', 'Fast thermal response'],
    keyComponents: ['Perforated grill', 'Single-wire pull-up', 'Telemetry interface'],
  },
  {
    id: 'photo-ultrasonic-1',
    sensorId: 'hc-sr04',
    title: 'HC-SR04 Ultrasonic Sonar Module — Transducer Array',
    sensorName: 'HC-SR04 Ultrasonic Ranging Module',
    sensorModel: 'HC-SR04',
    viewLabel: 'Transducer Array',
    imagePath: '/media/sensors/ultrasonic.JPG',
    category: 'motion',
    categoryLabel: 'Distance & Sonar',
    angleDescription: 'Frontal macro capture of dual 40kHz piezo acoustic transducers (T=Transmitter, R=Receiver) and crystal oscillator.',
    aspectRatio: 'landscape',
    voltage: '5.0V DC',
    interfaceType: 'TTL Trigger / Echo Pulse',
    highlights: ['2cm to 400cm range', '3mm precision resolution', 'Non-contact acoustic echolocation'],
    keyComponents: ['40kHz Piezo emitter', '40kHz Piezo receiver', 'MAX232/LM324 conditioning'],
  },
  {
    id: 'photo-ir-1',
    sensorId: 'tcrt5000',
    title: 'Infrared Reflective Optical Sensor — Macro Angle',
    sensorName: 'TCRT5000 / Infrared Optical Avoidance Module',
    sensorModel: 'TCRT5000 / LM393',
    viewLabel: 'Reflective Optocoupler',
    imagePath: '/media/sensors/ir.jpg',
    category: 'optical',
    categoryLabel: 'Infrared & Optical',
    angleDescription: 'High-clarity optical angle showcasing dual phototransistor and IR emitter diodes with onboard LM393 voltage comparator.',
    aspectRatio: 'landscape',
    voltage: '3.3V – 5.0V DC',
    interfaceType: 'Digital D0 + Analog A0',
    highlights: ['Multi-turn threshold potentiometer', 'Dual indicator LEDs', 'Millimeter line-tracking'],
    keyComponents: ['GaAs IR LED (950nm)', 'Phototransistor receiver', 'LM393 dual comparator'],
  },
  {
    id: 'photo-ir-2',
    sensorId: 'tcrt5000',
    title: 'Infrared Optical Sensor — Perspective Angle',
    sensorName: 'TCRT5000 / Infrared Optical Avoidance Module',
    sensorModel: 'TCRT5000 / LM393',
    viewLabel: 'Surface Mount Topology',
    imagePath: '/media/sensors/ir2.JPG',
    category: 'optical',
    categoryLabel: 'Infrared & Optical',
    angleDescription: 'Detailed angle capture emphasizing surface-mount telemetry traces, filtering capacitors, and 4-pin DuPont header.',
    aspectRatio: 'portrait',
    voltage: '3.3V – 5.0V DC',
    interfaceType: 'Digital D0 + Analog A0',
    highlights: ['Daylight ambient rejection', 'Adjustable sensitivity trimmer', 'High-speed switching (<2μs)'],
    keyComponents: ['Threshold trimmer (10kΩ)', 'SMD decoupling caps', 'Status LED bank'],
  },
  {
    id: 'photo-tilt-1',
    sensorId: 'tilt-switch',
    title: 'Angle Tilt Switch Sensor — Macro Alignment',
    sensorName: 'SW-520D Ball Tilt Switch Module',
    sensorModel: 'SW-520D',
    viewLabel: 'Sealed Barrel Alignment',
    imagePath: '/media/sensors/angle tilt.JPG',
    category: 'physical',
    categoryLabel: 'Physical / Tilt',
    angleDescription: 'Close-up macro of gold-plated metallic cylinder containing micro rolling balls for omnidirectional inclination detection.',
    aspectRatio: 'landscape',
    voltage: '3.3V – 5.0V DC',
    interfaceType: 'Digital Switching Signal',
    highlights: ['Hermetically sealed gold barrel', 'Anti-oxidation contact pins', 'Orientation trigger'],
    keyComponents: ['Metallic rolling sphere', 'Gold-plated lead frame', 'Debounce filter network'],
  },
  {
    id: 'photo-tilt-2',
    sensorId: 'tilt-switch',
    title: 'Angle Tilt Switch Sensor — Lateral Elevation',
    sensorName: 'SW-520D Ball Tilt Switch Module',
    sensorModel: 'SW-520D',
    viewLabel: 'Mounting Geometry',
    imagePath: '/media/sensors/angle tilt (2).JPG',
    category: 'physical',
    categoryLabel: 'Physical / Tilt',
    angleDescription: 'Elevation perspective showing tilt cylinder mounting orientation relative to the comparator board and pin headers.',
    aspectRatio: 'portrait',
    voltage: '3.3V – 5.0V DC',
    interfaceType: 'Digital Switching Signal',
    highlights: ['Compact PCB footprint', 'Instantaneous state transition', 'Low power standby (<10μA)'],
    keyComponents: ['SW-520D sensor cylinder', 'Comparator LM393 circuit', 'Indicator telemetry LED'],
  },
  {
    id: 'photo-hall-1',
    sensorId: 'ky-024-hall',
    title: 'Linear Hall Effect Magnetic Sensor — Telemetry Focus',
    sensorName: 'Linear Hall Effect Magnetic Flux Sensor',
    sensorModel: 'KY-024 / 49E Hall',
    viewLabel: 'Hall Element Focus',
    imagePath: '/media/sensors/magnetuc hallineear.JPG',
    category: 'magnetic',
    categoryLabel: 'Magnetic & Hall',
    angleDescription: 'Precision focus on 49E Hall IC element sensitive to Gauss magnetic flux density with analog and digital output stages.',
    aspectRatio: 'landscape',
    voltage: '3.3V – 5.0V DC',
    interfaceType: 'Analog AO (Linear Flux) + Digital DO',
    highlights: ['Gauss magnetic polarity detection', 'Non-contact rotational RPM sensing', 'Linear output response'],
    keyComponents: ['49E Linear Hall element', 'Precision reference trimmer', 'LM393 Schmitt comparator'],
  },
  {
    id: 'photo-soil-1',
    sensorId: 'soil-moisture',
    title: 'Soil Moisture Hygrometer — Dual Probe Array',
    sensorName: 'Soil Moisture & Humidity Detection Sensor',
    sensorModel: 'YL-69 / LM393',
    viewLabel: 'Immersion Fork Array',
    imagePath: '/media/sensors/soil moisture.JPG',
    category: 'soil',
    categoryLabel: 'Soil Moisture',
    angleDescription: 'Full hardware shot of gold-plated immersion fork probes connected via ribbon cable to signal conditioning comparator.',
    aspectRatio: 'landscape',
    voltage: '3.3V – 5.0V DC',
    interfaceType: 'Analog AO (Volumetric) + Digital DO',
    highlights: ['Corrosion resistant gold plating', 'Direct soil volumetric reading', 'Digital alarm threshold'],
    keyComponents: ['Dual fork conductive trace', '10kΩ sensitivity potentiometer', 'Dual output terminal header'],
  },
  {
    id: 'photo-soil-2',
    sensorId: 'soil-moisture',
    title: 'Soil Moisture Hygrometer — Probe Tip Inspection',
    sensorName: 'Soil Moisture & Humidity Detection Sensor',
    sensorModel: 'YL-69 / LM393',
    viewLabel: 'Probe Tip Geometry',
    imagePath: '/media/sensors/soil moistture.JPG',
    category: 'soil',
    categoryLabel: 'Soil Moisture',
    angleDescription: 'Macro capture focused on the fork tip geometry and spacing designed to measure electrical resistivity in plant substrate.',
    aspectRatio: 'portrait',
    voltage: '3.3V – 5.0V DC',
    interfaceType: 'Analog AO + Digital DO',
    highlights: ['Substrate conductivity measurement', 'High sensitivity analog ramp', 'Greenhouse telemetry ready'],
    keyComponents: ['Wide-surface capacitive area', 'Durable FR-4 substrate', 'Insulated trace neck'],
  },
  {
    id: 'photo-soil-3',
    sensorId: 'soil-moisture',
    title: 'Soil Moisture Hygrometer — Bench Test Rig',
    sensorName: 'Soil Moisture & Humidity Detection Sensor',
    sensorModel: 'YL-69 / LM393',
    viewLabel: 'Bench Setup Rig',
    imagePath: '/media/sensors/soilmoisture.JPG',
    category: 'soil',
    categoryLabel: 'Soil Moisture',
    angleDescription: 'Detailed laboratory capture displaying the full setup bench including sensor leads, comparator daughterboard, and indicators.',
    aspectRatio: 'landscape',
    voltage: '3.3V – 5.0V DC',
    interfaceType: 'Analog AO + Digital DO',
    highlights: ['Clean laboratory bench capture', 'Verified electrical continuity', 'Full sensor kit configuration'],
    keyComponents: ['Comparator board', 'Fork sensor probe', 'Jumper wire interface'],
  },
];

type CategoryFilter = 'all' | 'environmental' | 'motion' | 'optical' | 'physical' | 'magnetic' | 'soil';
type ViewLayout = 'grid' | 'cards';

export const SensorPhotoGallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [layoutMode, setLayoutMode] = useState<ViewLayout>('grid');

  // Lightbox modal state
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxPhotos, setLightboxPhotos] = useState<string[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [lightboxTitle, setLightboxTitle] = useState('');
  const [lightboxModel, setLightboxModel] = useState('');

  // Sensor detail modal state
  const [activeSensorDetail, setActiveSensorDetail] = useState<SensorItem | null>(null);

  // Filtered photos
  const filteredPhotos = useMemo(() => {
    return SENSOR_GALLERY_PHOTOS.filter((photo) => {
      const matchesCategory = selectedCategory === 'all' || photo.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        photo.title.toLowerCase().includes(q) ||
        photo.sensorName.toLowerCase().includes(q) ||
        photo.sensorModel.toLowerCase().includes(q) ||
        photo.categoryLabel.toLowerCase().includes(q) ||
        photo.viewLabel.toLowerCase().includes(q) ||
        photo.highlights.some((h) => h.toLowerCase().includes(q)) ||
        photo.keyComponents.some((c) => c.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Handle opening lightbox
  const handleOpenLightbox = (photo: GalleryPhotoItem) => {
    const allUrls = filteredPhotos.map((p) => resolveMediaPath(p.imagePath));
    const targetIdx = filteredPhotos.findIndex((p) => p.id === photo.id);
    setLightboxPhotos(allUrls);
    setLightboxIndex(Math.max(0, targetIdx));
    setLightboxTitle(photo.sensorName);
    setLightboxModel(photo.sensorModel);
    setLightboxOpen(true);
  };

  // Open sensor telemetry modal
  const handleOpenSensorTelemetry = (sensorId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const sensor = SENSORS_DATA.find((s) => s.id === sensorId);
    if (sensor) {
      setActiveSensorDetail(sensor);
    }
  };

  const categories: { key: CategoryFilter; label: string; count: number }[] = [
    { key: 'all', label: 'All Captures', count: SENSOR_GALLERY_PHOTOS.length },
    {
      key: 'environmental',
      label: 'Environmental',
      count: SENSOR_GALLERY_PHOTOS.filter((p) => p.category === 'environmental').length,
    },
    {
      key: 'motion',
      label: 'Ultrasonic Sonar',
      count: SENSOR_GALLERY_PHOTOS.filter((p) => p.category === 'motion').length,
    },
    {
      key: 'optical',
      label: 'Infrared & Optical',
      count: SENSOR_GALLERY_PHOTOS.filter((p) => p.category === 'optical').length,
    },
    {
      key: 'physical',
      label: 'Tilt & Vibration',
      count: SENSOR_GALLERY_PHOTOS.filter((p) => p.category === 'physical').length,
    },
    {
      key: 'magnetic',
      label: 'Hall Magnetic',
      count: SENSOR_GALLERY_PHOTOS.filter((p) => p.category === 'magnetic').length,
    },
    {
      key: 'soil',
      label: 'Soil Moisture',
      count: SENSOR_GALLERY_PHOTOS.filter((p) => p.category === 'soil').length,
    },
  ];

  return (
    <section className="sensor-gallery-section" id="gallery">
      <div className="section-container">
        {/* Gallery Header Card */}
        <div className="gallery-header-card">
          <div className="gallery-header-badge">
            <Camera size={13} className="badge-icon" />
            <span>Hardware Bench Documentation</span>
          </div>

          <h2 className="section-title">
            Sensor Architecture & <span className="text-gradient">Hardware Photometry</span>
          </h2>

          <p className="section-lead">
            High-resolution bench captures of Aariz’s physical microcontroller sensor and transducer modules.
            Every capture highlights real PCB topography, sensor components, pinout headers, and analog comparator daughterboards.
          </p>

          {/* Stats Bar */}
          <div className="gallery-stats-bar">
            <div className="gallery-stat-item">
              <span className="stat-number">11</span>
              <span className="stat-label">Hardware Captures</span>
            </div>
            <div className="gallery-stat-divider" />
            <div className="gallery-stat-item">
              <span className="stat-number">6</span>
              <span className="stat-label">Sensor Domains</span>
            </div>
            <div className="gallery-stat-divider" />
            <div className="gallery-stat-item">
              <span className="stat-number">22</span>
              <span className="stat-label">Total Modules</span>
            </div>
            <div className="gallery-stat-divider" />
            <div className="gallery-stat-item">
              <span className="stat-number">HD</span>
              <span className="stat-label">Distraction-Free Lightbox</span>
            </div>
          </div>
        </div>

        {/* Toolbar: Category Filters, Search, and Layout Toggle */}
        <div className="gallery-toolbar">
          {/* Search Box */}
          <div className="gallery-search-wrap">
            <Search size={15} className="search-icon" />
            <input
              type="text"
              placeholder="Search by sensor model, type, or component (e.g. DHT11, Ultrasonic, LM393, Tilt, Hall)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search sensor gallery captures"
            />
            {searchQuery && (
              <button
                type="button"
                className="clear-search-btn"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search query"
              >
                Clear
              </button>
            )}
          </div>

          {/* View Mode Buttons */}
          <div className="gallery-view-mode-group">
            <button
              type="button"
              className={`view-mode-btn ${layoutMode === 'grid' ? 'active' : ''}`}
              onClick={() => setLayoutMode('grid')}
              title="Grid View"
              aria-label="Grid layout"
            >
              <Grid size={14} />
              <span className="view-mode-text">Grid</span>
            </button>
            <button
              type="button"
              className={`view-mode-btn ${layoutMode === 'cards' ? 'active' : ''}`}
              onClick={() => setLayoutMode('cards')}
              title="Detailed Cards View"
              aria-label="Cards layout"
            >
              <Columns3 size={14} />
              <span className="view-mode-text">Cards</span>
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="gallery-category-pills">
          {categories.map((cat) => (
            <button
              type="button"
              key={cat.key}
              className={`gallery-cat-pill ${selectedCategory === cat.key ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat.key)}
            >
              <span>{cat.label}</span>
              <span className="cat-pill-count">({cat.count})</span>
            </button>
          ))}
        </div>

        {/* Active Filter Notice */}
        <div className="gallery-filter-status">
          <span>
            Showing <strong>{filteredPhotos.length}</strong> of {SENSOR_GALLERY_PHOTOS.length} captures
          </span>
          {searchQuery && (
            <span className="search-active-chip">
              Filtered by &ldquo;{searchQuery}&rdquo;
            </span>
          )}
        </div>

        {/* Photo Gallery Display Grid */}
        <div className={`gallery-display-${layoutMode}`}>
          <AnimatePresence mode="popLayout">
            {filteredPhotos.map((photo, index) => {
              const resolvedUrl = resolveMediaPath(photo.imagePath);

              return (
                <motion.div
                  layout
                  key={photo.id}
                  initial={{ opacity: 0, y: 18, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96, y: 12 }}
                  transition={{
                    duration: 0.28,
                    delay: Math.min(index * 0.035, 0.35),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="gallery-photo-card-wrapper"
                >
                  <TiltCard className="gallery-photo-card">
                    {/* Photo Visual Box */}
                    <div
                      className="photo-card-media-box"
                      onClick={() => handleOpenLightbox(photo)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') handleOpenLightbox(photo);
                      }}
                      title="Click to inspect in distraction-free Lightbox"
                    >
                      <img
                        src={resolvedUrl}
                        alt={`${photo.sensorName} - ${photo.viewLabel}`}
                        loading="lazy"
                        className="gallery-main-img"
                      />

                      {/* Glass Gradient Scrim */}
                      <div className="photo-card-overlay-scrim" />

                      {/* Top Badges */}
                      <div className="photo-top-badges">
                        <span className="photo-model-badge">
                          <Cpu size={11} />
                          <span>{photo.sensorModel}</span>
                        </span>
                        <span className="photo-view-badge">
                          <span>{photo.viewLabel}</span>
                        </span>
                      </div>

                      {/* Hover Quick Action Buttons */}
                      <div className="photo-hover-actions">
                        <button
                          type="button"
                          className="hover-action-btn primary"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenLightbox(photo);
                          }}
                          title="Open HD Lightbox"
                        >
                          <ZoomIn size={14} />
                          <span>Inspect View</span>
                        </button>

                        <button
                          type="button"
                          className="hover-action-btn secondary"
                          onClick={(e) => handleOpenSensorTelemetry(photo.sensorId, e)}
                          title="Open Specs & Simulation"
                        >
                          <Sliders size={14} />
                          <span>Specs</span>
                        </button>
                      </div>
                    </div>

                    {/* Card Content & Metadata */}
                    <div className="photo-card-content">
                      <div className="photo-card-category-row">
                        <span className="photo-cat-tag">
                          <Tag size={10} /> {photo.categoryLabel}
                        </span>
                        <span className="photo-voltage-tag">
                          <Zap size={10} /> {photo.voltage}
                        </span>
                      </div>

                      <h3
                        className="photo-card-title"
                        onClick={() => handleOpenLightbox(photo)}
                      >
                        {photo.sensorName}
                      </h3>

                      <p className="photo-angle-text">{photo.angleDescription}</p>

                      {/* Key Components */}
                      <div className="photo-components-row">
                        {photo.keyComponents.map((comp, cIdx) => (
                          <span key={`${comp}-${cIdx}`} className="component-chip">
                            {comp}
                          </span>
                        ))}
                      </div>

                      {/* Bottom Footer Actions */}
                      <div className="photo-card-footer">
                        <span className="photo-interface-info">
                          <Activity size={12} /> {photo.interfaceType}
                        </span>

                        <div className="card-footer-btns">
                          <button
                            type="button"
                            className="card-telemetry-btn"
                            onClick={(e) => handleOpenSensorTelemetry(photo.sensorId, e)}
                            title="Open verified Arduino code and interactive simulation"
                          >
                            <Code2 size={12} />
                            <span>Driver & Logic</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Empty Search State */}
        {filteredPhotos.length === 0 && (
          <div className="gallery-empty-state">
            <Search size={32} className="empty-icon" />
            <h3>No Captures Found</h3>
            <p>No photos match your current search query &ldquo;{searchQuery}&rdquo;.</p>
            <button
              type="button"
              className="reset-filters-btn"
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
            >
              Reset Filter
            </button>
          </div>
        )}

        {/* Bottom Navigation CTA */}
        <div className="gallery-bottom-cta-banner">
          <div className="cta-banner-content">
            <div className="cta-banner-text">
              <span className="cta-badge">
                <Sparkles size={12} /> Comprehensive Telemetry Bench
              </span>
              <h3>Explore All 22 Sensors with Circuit Drivers & Pinouts</h3>
              <p>
                Interactive live telemetry simulations, operating physics, pinout specifications, and verified Arduino drivers.
              </p>
            </div>
            <a href="#sensors-lab" className="cta-bench-btn">
              <span>View Hardware Lab</span>
              <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </div>

      {/* High Definition Photo Lightbox Modal (Distraction-Free) */}
      <PhotoLightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        photos={lightboxPhotos}
        initialIndex={lightboxIndex}
        sensorName={lightboxTitle}
        sensorModel={lightboxModel}
      />

      {/* Sensor Detail & Telemetry Modal */}
      {activeSensorDetail && (
        <SensorDetailModal
          sensor={activeSensorDetail}
          onClose={() => setActiveSensorDetail(null)}
          onOpenLightbox={(photoIdx) => {
            const photos = (activeSensorDetail.photos || []).map((p) => resolveMediaPath(p));
            setLightboxPhotos(photos);
            setLightboxIndex(photoIdx);
            setLightboxTitle(activeSensorDetail.name);
            setLightboxModel(activeSensorDetail.model);
            setLightboxOpen(true);
          }}
        />
      )}
    </section>
  );
};

export default SensorPhotoGallery;
