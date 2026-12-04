import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X,
  Send,
  Copy,
  Check,
  Paintbrush,
  Eraser,
  Undo2,
  Trash2,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { soundEngine } from '../utils/sound';

interface ContactDrawerProps {
  open: boolean;
  onClose: () => void;
}

const GRID_SIZE = 16;
const TOTAL_CELLS = GRID_SIZE * GRID_SIZE;
const EMPTY_GRID = (): string[] => Array(TOTAL_CELLS).fill('');

const SWATCHES = [
  '#111111',
  '#FF4D1A',
  '#2563EB',
  '#10B981',
  '#F59E0B',
  '#F4F4F2',
];

const PROJECT_SCOPES = [
  'Web Application',
  'IoT / Embedded Rig',
  'Hardware Analysis',
  'CAD / 3D / CNC',
  'Collaboration',
];

export const ContactDrawer: React.FC<ContactDrawerProps> = ({ open, onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [scope, setScope] = useState('Web Application');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  // 16x16 Pixel-Art Canvas state
  const [pixels, setPixels] = useState<string[]>(EMPTY_GRID);
  const [history, setHistory] = useState<string[][]>([]);
  const [tool, setTool] = useState<'brush' | 'eraser'>('brush');
  const [color, setColor] = useState<string>(SWATCHES[1]);
  const drawingRef = useRef(false);
  const strokeSavedRef = useRef(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        soundEngine.modalClose();
        onClose();
      }
    };
    const stopDrawing = () => {
      drawingRef.current = false;
      strokeSavedRef.current = false;
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerup', stopDrawing);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerup', stopDrawing);
    };
  }, [open, onClose]);

  const paintCell = (index: number) => {
    if (index < 0 || index >= TOTAL_CELLS) return;
    const nextColor = tool === 'eraser' ? '' : color;

    setPixels((prev) => {
      if (prev[index] === nextColor) return prev;
      if (!strokeSavedRef.current) {
        strokeSavedRef.current = true;
        setHistory((h) => [...h.slice(-24), prev]);
      }
      const copy = [...prev];
      copy[index] = nextColor;
      soundEngine.pixelPaint(index);
      return copy;
    });
  };

  const handleBoardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!drawingRef.current) return;
    const el = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
    const cellIdx = el?.dataset?.pixelIdx;
    if (cellIdx !== undefined) {
      paintCell(Number(cellIdx));
    }
  };

  const handleUndo = () => {
    soundEngine.click();
    setHistory((prev) => {
      if (prev.length === 0) return prev;
      const last = prev[prev.length - 1];
      setPixels(last);
      return prev.slice(0, -1);
    });
  };

  const handleClear = () => {
    soundEngine.click();
    setHistory((prev) => [...prev.slice(-24), pixels]);
    setPixels(EMPTY_GRID());
  };

  const handleCopyEmail = () => {
    soundEngine.click();
    navigator.clipboard
      .writeText(PROFILE.email)
      .then(() => {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
      })
      .catch(() => {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
      });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; email?: string; message?: string } = {};

    if (!name.trim()) nextErrors.name = 'Please enter your name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 8) {
      nextErrors.message = 'Share at least a quick sentence about your idea.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    soundEngine.success();
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setMessage('');
    setErrors({});
  };

  const hasDoodle = pixels.some(Boolean);

  return (
    <AnimatePresence>
      {open && (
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
          aria-label="Contact Sheik Ali Aariz"
        >
          <motion.div
            className="lp-contact-drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="lp-drawer-header">
              <span className="lp-kicker">
                <span className="lp-pixel-dot" />
                Start a Conversation
              </span>
              <button
                type="button"
                className="lp-drawer-close"
                onClick={() => {
                  soundEngine.modalClose();
                  onClose();
                }}
                aria-label="Close contact drawer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="lp-contact-split">
              {/* Left / Main: Numbered Contact Form */}
              <div className="lp-contact-form-pane">
                {submitted ? (
                  <div className="lp-submit-card">
                    <span className="lp-kicker">
                      <span className="lp-pixel-dot" />
                      Message Queued
                    </span>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', margin: 0 }}>
                      Thanks, {name.trim()}!
                    </h3>
                    <p style={{ margin: 0, color: 'var(--ink-muted)', fontSize: '0.94rem' }}>
                      Your inquiry regarding <strong>{scope}</strong> is ready. For immediate direct replies, you can also open your email client below.
                    </p>

                    {hasDoodle && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
                        <div className="lp-doodle-preview" aria-label="Attached pixel art doodle">
                          {pixels.map((hex, i) => (
                            <span key={i} style={{ backgroundColor: hex || 'transparent' }} />
                          ))}
                        </div>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--ink-subtle)' }}>
                          Your 16×16 pixel doodle was attached!
                        </span>
                      </div>
                    )}

                    <div className="lp-hero-actions" style={{ marginTop: '0.4rem' }}>
                      <a
                        href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                          `[${scope}] Inquiry from ${name.trim()}`
                        )}&body=${encodeURIComponent(message.trim())}`}
                        className="lp-btn-primary"
                      >
                        Send via Email App <Send size={15} />
                      </a>
                      <button type="button" className="lp-btn-secondary" onClick={resetForm}>
                        Write another note
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div>
                      <div className="lp-contact-step-head">
                        <span>01</span> Tell me about you
                      </div>
                      <div className="lp-field-grid">
                        <div className="lp-field">
                          <label htmlFor="contact-name">Your name</label>
                          <input
                            id="contact-name"
                            type="text"
                            placeholder="Alex Rivera"
                            value={name}
                            onChange={(e) => {
                              setName(e.target.value);
                              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                            }}
                          />
                          {errors.name && <span className="lp-field-error">{errors.name}</span>}
                        </div>

                        <div className="lp-field">
                          <label htmlFor="contact-email">Email address</label>
                          <input
                            id="contact-email"
                            type="email"
                            placeholder="alex@studio.com"
                            value={email}
                            onChange={(e) => {
                              setEmail(e.target.value);
                              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                            }}
                          />
                          {errors.email && <span className="lp-field-error">{errors.email}</span>}
                        </div>
                      </div>
                    </div>

                    <div>
                      <div className="lp-contact-step-head">
                        <span>02</span> Project details
                      </div>

                      <div className="lp-scope-chips" role="group" aria-label="Project focus">
                        {PROJECT_SCOPES.map((item) => (
                          <button
                            key={item}
                            type="button"
                            className={`lp-scope-chip ${scope === item ? 'is-selected' : ''}`}
                            onClick={() => {
                              soundEngine.click();
                              setScope(item);
                            }}
                          >
                            {item}
                          </button>
                        ))}
                      </div>

                      <div className="lp-field">
                        <label htmlFor="contact-message">What are we building?</label>
                        <textarea
                          id="contact-message"
                          rows={4}
                          placeholder="Tell me about the product, hardware rig, or role you have in mind..."
                          value={message}
                          onChange={(e) => {
                            setMessage(e.target.value);
                            if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                          }}
                        />
                        {errors.message && <span className="lp-field-error">{errors.message}</span>}
                      </div>
                    </div>

                    <div>
                      <button
                        type="submit"
                        className="lp-btn-primary"
                        onMouseEnter={() => soundEngine.hover()}
                      >
                        Send inquiry <Send size={16} />
                      </button>
                    </div>
                  </form>
                )}

                <div className="lp-email-fallback">
                  <span>
                    Prefer direct email?{' '}
                    <a href={`mailto:${PROFILE.email}`} style={{ textDecoration: 'underline', color: 'var(--ink)' }}>
                      {PROFILE.email}
                    </a>
                  </span>
                  <button type="button" className="lp-copy-btn" onClick={handleCopyEmail}>
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copied ? 'Copied!' : 'Copy email'}</span>
                  </button>
                </div>
              </div>

              {/* Right: Playable 16x16 Pixel-Art Canvas */}
              <div className="lp-pixel-pane">
                <span className="lp-kicker">
                  <span className="lp-pixel-dot" />
                  16×16 Interactive Canvas
                </span>
                <h3>Draw me a picture</h3>
                <p>Leave a tiny pixel sketch with your note—click or drag across the grid.</p>

                <div
                  className="lp-pixel-board"
                  role="application"
                  aria-label="16 by 16 pixel art drawing grid"
                  onPointerMove={handleBoardPointerMove}
                >
                  {pixels.map((hex, i) => (
                    <div
                      key={i}
                      data-pixel-idx={i}
                      className="lp-pixel-cell"
                      style={{ backgroundColor: hex || 'transparent' }}
                      onPointerDown={(e) => {
                        e.preventDefault();
                        drawingRef.current = true;
                        strokeSavedRef.current = false;
                        paintCell(i);
                      }}
                    />
                  ))}
                </div>

                {/* Color Swatches */}
                <div className="lp-swatches" role="radiogroup" aria-label="Brush color">
                  {SWATCHES.map((hex) => (
                    <button
                      key={hex}
                      type="button"
                      className={`lp-swatch ${tool === 'brush' && color === hex ? 'is-selected' : ''}`}
                      style={{ backgroundColor: hex }}
                      aria-label={`Select color ${hex}`}
                      onClick={() => {
                        soundEngine.click();
                        setTool('brush');
                        setColor(hex);
                      }}
                    />
                  ))}
                </div>

                {/* Tools */}
                <div className="lp-pixel-tools">
                  <button
                    type="button"
                    className={`lp-tool-btn ${tool === 'brush' ? 'is-active' : ''}`}
                    onClick={() => {
                      soundEngine.click();
                      setTool('brush');
                    }}
                  >
                    <Paintbrush size={13} /> Brush
                  </button>
                  <button
                    type="button"
                    className={`lp-tool-btn ${tool === 'eraser' ? 'is-active' : ''}`}
                    onClick={() => {
                      soundEngine.click();
                      setTool('eraser');
                    }}
                  >
                    <Eraser size={13} /> Eraser
                  </button>
                  <button
                    type="button"
                    className="lp-tool-btn"
                    onClick={handleUndo}
                    disabled={history.length === 0}
                    style={{ opacity: history.length === 0 ? 0.45 : 1 }}
                  >
                    <Undo2 size={13} /> Undo
                  </button>
                  <button type="button" className="lp-tool-btn" onClick={handleClear}>
                    <Trash2 size={13} /> Clear
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
