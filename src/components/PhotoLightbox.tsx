// Portfolio module: PhotoLightbox
import React, { useState, useEffect, useCallback } from 'react';
import { X, ZoomIn, ZoomOut, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface PhotoLightboxProps {
  isOpen: boolean;
  onClose: () => void;
  sensorName: string;
  sensorModel: string;
  photos: string[];
  initialIndex?: number;
}

export const PhotoLightbox: React.FC<PhotoLightboxProps> = ({
  isOpen,
  onClose,
  sensorName,
  sensorModel,
  photos,
  initialIndex = 0,
}) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    setCurrentIndex(initialIndex);
    setZoomLevel(1);
    setImageLoaded(false);
  }, [initialIndex, isOpen]);

  const handleNext = useCallback(() => {
    if (photos.length <= 1) return;
    setCurrentIndex((prev) => (prev + 1) % photos.length);
    setZoomLevel(1);
    setImageLoaded(false);
  }, [photos.length]);

  const handlePrev = useCallback(() => {
    if (photos.length <= 1) return;
    setCurrentIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1));
    setZoomLevel(1);
    setImageLoaded(false);
  }, [photos.length]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && photos.length > 1) handleNext();
      if (e.key === 'ArrowLeft' && photos.length > 1) handlePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, photos.length, onClose, handleNext, handlePrev]);

  if (!isOpen || photos.length === 0) return null;

  const currentPhoto = photos[currentIndex] || photos[0];

  const zoomIn = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setZoomLevel((z) => Math.min(z + 0.35, 2.5));
  };

  const zoomOut = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setZoomLevel((z) => Math.max(z - 0.35, 0.75));
  };

  const resetZoom = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setZoomLevel(1);
  };

  const toggleZoom = () => {
    setZoomLevel((prev) => (prev === 1 ? 1.7 : 1));
  };

  return (
    <AnimatePresence>
      <div
        className="photo-lightbox-backdrop"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label={`${sensorName} inspection view`}
      >
        <motion.div
          className="photo-lightbox-modal"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Streamlined Minimalist Top Header Bar */}
          <div className="photo-lightbox-header">
            <div className="photo-lightbox-title-area">
              <div className="lightbox-headline-row">
                <h3 className="lightbox-sensor-title">{sensorName}</h3>
                {sensorModel && (
                  <span className="lightbox-model-chip">{sensorModel}</span>
                )}
              </div>
              {photos.length > 1 && (
                <div className="lightbox-index-indicator">
                  <span>Capture</span>
                  <span className="index-counter">
                    {String(currentIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
                  </span>
                </div>
              )}
            </div>

            {/* Subtle Top-Right Utility Dock & Minimal Close */}
            <div className="photo-lightbox-actions">
              <div className="lightbox-utility-dock">
                <button
                  type="button"
                  className="dock-tool-btn"
                  onClick={zoomOut}
                  title="Zoom Out"
                  aria-label="Zoom out"
                >
                  <ZoomOut size={15} />
                </button>
                <button
                  type="button"
                  className="dock-tool-btn zoom-level-btn"
                  onClick={resetZoom}
                  title="Reset Zoom to 100%"
                  aria-label="Reset zoom"
                >
                  <span>{Math.round(zoomLevel * 100)}%</span>
                </button>
                <button
                  type="button"
                  className="dock-tool-btn"
                  onClick={zoomIn}
                  title="Zoom In"
                  aria-label="Zoom in"
                >
                  <ZoomIn size={15} />
                </button>
              </div>

              <button
                type="button"
                className="lightbox-close-minimal"
                onClick={onClose}
                title="Close Lightbox (Esc)"
                aria-label="Close lightbox"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Dedicated Primary Viewport - Distraction Free */}
          <div className="photo-lightbox-viewport">
            {/* Subtle Loading Shimmer until image is ready */}
            {!imageLoaded && (
              <div className="lightbox-image-skeleton" aria-hidden="true" />
            )}

            <motion.img
              key={currentPhoto}
              src={currentPhoto}
              alt={`${sensorName} - Hardware detail`}
              className={`photo-lightbox-img ${imageLoaded ? 'loaded' : 'loading'}`}
              onLoad={() => setImageLoaded(true)}
              style={{
                transform: `scale(${zoomLevel})`,
                transition: 'transform 0.22s cubic-bezier(0.16, 1, 0.3, 1)',
                cursor: zoomLevel > 1 ? 'grab' : 'zoom-in',
              }}
              onClick={toggleZoom}
              draggable={false}
              referrerPolicy="no-referrer"
            />

            {/* Smooth Floating Chevron Arrows (Desktop Navigation >= 768px) */}
            {photos.length > 1 && (
              <>
                <button
                  type="button"
                  className="lightbox-nav-pill left desktop-nav-arrow"
                  onClick={handlePrev}
                  title="Previous capture (Left Arrow)"
                  aria-label="Previous capture"
                >
                  <ChevronLeft size={22} />
                </button>
                <button
                  type="button"
                  className="lightbox-nav-pill right desktop-nav-arrow"
                  onClick={handleNext}
                  title="Next capture (Right Arrow)"
                  aria-label="Next capture"
                >
                  <ChevronRight size={22} />
                </button>
              </>
            )}

            {/* Compact Floating Bottom Pill for Mobile (< 768px): [‹ Prev] [02 / 11] [Next ›] */}
            {photos.length > 1 && (
              <div className="lightbox-mobile-nav-pill" role="group" aria-label="Photo navigation controls">
                <button
                  type="button"
                  className="mobile-pill-btn prev"
                  onClick={handlePrev}
                  aria-label="Previous capture"
                >
                  <ChevronLeft size={16} />
                  <span>Prev</span>
                </button>
                <span className="mobile-pill-counter">
                  {String(currentIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  className="mobile-pill-btn next"
                  onClick={handleNext}
                  aria-label="Next capture"
                >
                  <span>Next</span>
                  <ChevronRight size={16} />
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default PhotoLightbox;
