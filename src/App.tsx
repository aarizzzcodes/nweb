import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  AnalyticsStore,
  DEFAULT_PORTFOLIO_DATA,
  PortfolioData,
  WorkItem,
  loadAnalytics,
  loadPortfolioData,
  recordPageVisit,
  resolveMediaPath,
  sanitizeHref,
  savePortfolioData,
} from './data';
import { Link, RouterProvider, useRouter } from './router';
import { playClickSound } from './sound';
import { AdminDrawer } from './components/AdminDrawer';

// ============================================================================
// 1. INTERACTIVE PIXEL-GRID CANVAS (28px Hero Background Grid + Cursor Trails)
// ============================================================================
const PixelGridCanvas: React.FC<{ dark: boolean }> = ({ dark }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const cellSize = 28;
    const trails: { col: number; row: number; alpha: number }[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) return;
      const col = Math.floor(x / cellSize);
      const row = Math.floor(y / cellSize);
      if (!trails.some((t) => t.col === col && t.row === row && t.alpha > 0.6)) {
        trails.push({ col, row, alpha: 0.9 });
        if (trails.length > 75) trails.shift();
      }
    };
    window.addEventListener('mousemove', onMove, { passive: true });

    const render = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = dark ? 'rgba(255,255,255,0.045)' : 'rgba(17,17,17,0.05)';
      ctx.lineWidth = 1;
      for (let x = 0; x <= w; x += cellSize) {
        ctx.beginPath();
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, h);
        ctx.stroke();
      }
      for (let y = 0; y <= h; y += cellSize) {
        ctx.beginPath();
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(w, y + 0.5);
        ctx.stroke();
      }

      for (let i = trails.length - 1; i >= 0; i--) {
        const t = trails[i];
        ctx.fillStyle = dark
          ? `rgba(244, 244, 242, ${t.alpha * 0.16})`
          : `rgba(17, 17, 17, ${t.alpha * 0.1})`;
        ctx.fillRect(t.col * cellSize + 1, t.row * cellSize + 1, cellSize - 1, cellSize - 1);
        t.alpha -= 0.018;
        if (t.alpha <= 0) trails.splice(i, 1);
      }

      animId = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
    };
  }, [dark]);

  return <canvas ref={canvasRef} className="tlp-pixel-canvas" aria-hidden="true" />;
};

// ============================================================================
// 2. MECHANICAL SLOT-MACHINE ODOMETER COUNTER (2022 to 2026)
// ============================================================================
const OdometerDigits: React.FC<{ value: string; active: boolean }> = ({ value, active }) => {
  const digits = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
  return (
    <span className="tlp-odometer-group" aria-label={value}>
      {value.split('').map((char, idx) => {
        const num = parseInt(char, 10);
        if (Number.isNaN(num)) return <span key={idx}>{char}</span>;
        return (
          <span key={idx} className="tlp-digit-window">
            <span
              className="tlp-digit-track"
              style={{
                transform: active ? `translateY(-${num * 10}%)` : 'translateY(0%)',
                transitionDelay: `${idx * 90}ms`,
              }}
            >
              {digits.map((d) => (
                <span key={d} className="tlp-digit-cell">
                  {d}
                </span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
};

// ============================================================================
// 3. PLAYABLE 16x16 PIXEL-ART CANVAS ("Draw me a picture" in Contact Drawer)
// ============================================================================
const PixelArtDrawer: React.FC<{ sound: boolean }> = ({ sound }) => {
  const SIZE = 16;
  const PALETTE = ['#111111', '#2563EB', '#E11D48', '#16A34A', '#F59E0B', '#FFFFFF'];
  const [grid, setGrid] = useState<string[]>(() => Array(SIZE * SIZE).fill(''));
  const [color, setColor] = useState('#111111');
  const [eraser, setEraser] = useState(false);
  const [drawing, setDrawing] = useState(false);

  const paint = (index: number) => {
    setGrid((prev) => {
      const nextColor = eraser ? '' : color;
      if (prev[index] === nextColor) return prev;
      const next = [...prev];
      next[index] = nextColor;
      return next;
    });
  };

  return (
    <div className="tlp-pixel-pad">
      <div className="tlp-pixel-pad-header">
        <span className="tlp-mono-label">02 · Draw me a pixel picture</span>
        <div className="tlp-pixel-tools">
          {PALETTE.map((swatch) => (
            <button
              key={swatch}
              type="button"
              aria-label={`Color ${swatch}`}
              className={`tlp-swatch ${!eraser && color === swatch ? 'active' : ''}`}
              style={{ backgroundColor: swatch }}
              onClick={() => {
                setEraser(false);
                setColor(swatch);
                playClickSound(sound, 740);
              }}
            />
          ))}
          <button
            type="button"
            className={`tlp-mini-btn ${eraser ? 'active' : ''}`}
            onClick={() => {
              setEraser((prev) => !prev);
              playClickSound(sound, 480);
            }}
          >
            Eraser
          </button>
          <button
            type="button"
            className="tlp-mini-btn"
            onClick={() => {
              setGrid(Array(SIZE * SIZE).fill(''));
              playClickSound(sound, 340);
            }}
          >
            Clear
          </button>
        </div>
      </div>

      <div
        className="tlp-pixel-grid-board"
        onPointerLeave={() => setDrawing(false)}
        onPointerUp={() => setDrawing(false)}
        role="grid"
        aria-label="16 by 16 pixel art drawing canvas"
      >
        {grid.map((cellColor, idx) => (
          <div
            key={idx}
            className="tlp-pixel-cell"
            style={{ backgroundColor: cellColor || 'transparent' }}
            onPointerDown={(e) => {
              e.preventDefault();
              setDrawing(true);
              paint(idx);
              playClickSound(sound, 820, 0.02);
            }}
            onPointerEnter={() => {
              if (drawing) paint(idx);
            }}
          />
        ))}
      </div>
    </div>
  );
};

// ============================================================================
// 4. SHARED EDITORIAL BUILDING BLOCKS (Work Card & Pixel Portrait Card)
// ============================================================================
const WorkCard: React.FC<{
  item: WorkItem;
  sound: boolean;
  broken: boolean;
  onImageError: (id: string) => void;
  onHoverChange: (hovering: boolean) => void;
  onOpen: (slug: string) => void;
}> = ({ item, sound, broken, onImageError, onHoverChange, onOpen }) => {
  const showPhoto = Boolean(item.image) && !broken;

  return (
    <article
      className="tlp-work-card"
      role="link"
      tabIndex={0}
      onMouseEnter={() => {
        onHoverChange(true);
        playClickSound(sound, 540, 0.02);
      }}
      onMouseLeave={() => onHoverChange(false)}
      onClick={() => {
        onHoverChange(false);
        onOpen(item.slug);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onHoverChange(false);
          onOpen(item.slug);
        }
      }}
    >
      <div
        className="tlp-work-visual"
        style={{
          background: `radial-gradient(circle at 30% 30%, ${item.accent}24, transparent 72%)`,
        }}
      >
        {showPhoto ? (
          <div className="tlp-work-photo-shell">
            <img
              src={resolveMediaPath(item.image)}
              alt={item.imageAlt || item.title}
              className="tlp-work-photo"
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => onImageError(item.id)}
            />
            <div className="tlp-work-photo-scrim" aria-hidden="true" />
            <div className="tlp-work-photo-overlay">
              <span className="tlp-work-year">{item.year}</span>
              <span className="tlp-work-cat">{item.category}</span>
            </div>
          </div>
        ) : (
          <div className="tlp-work-visual-frame">
            <span className="tlp-work-year">{item.year}</span>
            <div
              className="tlp-work-pixel-art"
              style={{ borderColor: item.accent }}
              aria-hidden="true"
            >
              <span style={{ backgroundColor: item.accent }} />
            </div>
            <span className="tlp-work-cat">{item.category}</span>
          </div>
        )}
      </div>

      <div className="tlp-work-meta">
        <div className="tlp-work-meta-top">
          <h3>{item.title}</h3>
          <span className="tlp-work-meta-year">{item.year}</span>
        </div>
        <p>{item.tagline}</p>
      </div>
    </article>
  );
};

const PixelAvatarCard: React.FC<{ fullName: string; role: string }> = ({ fullName, role }) => (
  <div className="tlp-about-card">
    <div className="tlp-about-card-inner">
      <div className="tlp-pixel-avatar" aria-hidden="true">
        <div className="tlp-pixel-row">
          <span />
          <span className="on" />
          <span className="on" />
          <span className="on" />
          <span />
        </div>
        <div className="tlp-pixel-row">
          <span className="on" />
          <span />
          <span className="on" />
          <span />
          <span className="on" />
        </div>
        <div className="tlp-pixel-row">
          <span className="on" />
          <span className="on" />
          <span className="on" />
          <span className="on" />
          <span className="on" />
        </div>
        <div className="tlp-pixel-row">
          <span />
          <span className="on" />
          <span />
          <span className="on" />
          <span />
        </div>
      </div>
      <p className="tlp-about-card-name">{fullName}</p>
      <p className="tlp-mono-label">{role}</p>
    </div>
  </div>
);

// ============================================================================
// 5. PAGE VIEWS (/, /work, /work/:slug, /services, /about)
// ============================================================================
const HomePage: React.FC<{
  data: PortfolioData;
  dark: boolean;
  sound: boolean;
  brokenImages: Record<string, boolean>;
  onImageError: (id: string) => void;
  onHoverWork: (hovering: boolean) => void;
  onOpenContact: () => void;
}> = ({ data, dark, sound, brokenImages, onImageError, onHoverWork, onOpenContact }) => {
  const { navigate } = useRouter();
  const [odometerVisible, setOdometerVisible] = useState(false);
  const odometerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = odometerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setOdometerVisible(true);
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const featuredWork = data.work.slice(0, 4);

  return (
    <>
      {/* HERO SECTION ("It starts with a pixel") */}
      <section className="tlp-hero">
        <PixelGridCanvas dark={dark} />
        <div className="tlp-container tlp-hero-inner">
          <div className="tlp-eyebrow">
            <span className="tlp-pixel-dot" aria-hidden="true" />
            <span>{data.eyebrow}</span>
            <span className="tlp-sep" aria-hidden="true">
              ·
            </span>
            <span>{data.role}</span>
          </div>

          <h1 className="tlp-hero-title">
            {data.headline.split('. ').map((line, i, arr) => (
              <span key={i} className="tlp-mask-line">
                <span
                  className="tlp-mask-inner"
                  style={{ animationDelay: `${0.18 + i * 0.11}s` }}
                >
                  {line}
                  {i < arr.length - 1 ? '.' : ''}
                </span>
              </span>
            ))}
          </h1>

          <p className="tlp-hero-sub">{data.subheadline}</p>

          <div className="tlp-hero-actions">
            <button
              type="button"
              className="tlp-btn-primary"
              onClick={() => {
                onOpenContact();
                playClickSound(sound, 780);
              }}
            >
              Get in touch
            </button>
            <Link to="/work" className="tlp-btn-secondary">
              View my work
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURED WORK PREVIEW */}
      <section className="tlp-section">
        <div className="tlp-container">
          <div className="tlp-section-head tlp-section-head--split">
            <div>
              <span className="tlp-mono-label">Selected Work [{data.work.length}]</span>
              <h2 className="tlp-section-title">Some of my latest builds</h2>
            </div>
            <Link to="/work" className="tlp-btn-secondary">
              View all work →
            </Link>
          </div>

          <div className="tlp-work-grid">
            {featuredWork.map((item) => (
              <WorkCard
                key={item.id}
                item={item}
                sound={sound}
                broken={Boolean(brokenImages[item.id])}
                onImageError={onImageError}
                onHoverChange={onHoverWork}
                onOpen={(slug) => navigate(`/work/${slug}`)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* MECHANICAL ODOMETER COUNTER & STACK STRIP */}
      <section ref={odometerRef} className="tlp-section tlp-odometer-section">
        <div className="tlp-container">
          <span className="tlp-mono-label">Building &amp; Experimenting</span>
          <div className="tlp-odometer-display">
            <OdometerDigits value={data.odometerStart} active={odometerVisible} />
            <span className="tlp-odometer-to">to</span>
            <OdometerDigits value={data.odometerEnd} active={odometerVisible} />
          </div>

          <div className="tlp-stack-strip">
            {data.stack.map((tech) => (
              <span key={tech} className="tlp-stack-badge">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT TEASER */}
      <section className="tlp-section">
        <div className="tlp-container tlp-about-grid">
          <div className="tlp-about-copy">
            <span className="tlp-mono-label">About Me</span>
            <h2 className="tlp-section-title">
              Software precision meets hardware curiosity.
            </h2>
            {data.about.slice(0, 2).map((para, idx) => (
              <p key={idx} className="tlp-body-p">
                {para}
              </p>
            ))}
            <div className="tlp-about-teaser-actions">
              <div className="tlp-status-pill">
                <span className="tlp-pixel-dot" aria-hidden="true" />
                <span>
                  {data.availability} · {data.location}
                </span>
              </div>
              <Link to="/about" className="tlp-inline-route-link">
                Read full story &amp; lab timeline →
              </Link>
            </div>
          </div>

          <PixelAvatarCard fullName={data.fullName} role={data.role} />
        </div>
      </section>

      {/* INFINITE HORIZONTAL MARQUEE */}
      <section className="tlp-section tlp-marquee-section">
        <div className="tlp-container">
          <span className="tlp-mono-label">Collaborations &amp; Lab Notes</span>
          <h2 className="tlp-section-title">What teammates &amp; peers say</h2>
        </div>

        <div className="tlp-marquee-wrapper">
          <div className="tlp-marquee-track">
            {[...data.testimonials, ...data.testimonials].map((t, idx) => (
              <blockquote key={`${t.id}-${idx}`} className="tlp-quote-card">
                <p>“{t.quote}”</p>
                <footer>
                  <strong>{t.author}</strong>
                  <span>{t.role}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES OVERVIEW */}
      <section className="tlp-section">
        <div className="tlp-container">
          <div className="tlp-section-head tlp-section-head--split">
            <div>
              <span className="tlp-mono-label">What I Do [{data.services.length}]</span>
              <h2 className="tlp-section-title">Capabilities &amp; engineering focus</h2>
            </div>
            <Link to="/services" className="tlp-btn-secondary">
              Explore process →
            </Link>
          </div>

          <div className="tlp-services-list">
            {data.services.map((srv) => (
              <Link
                key={srv.id}
                to="/services"
                className="tlp-service-row"
                onMouseEnter={() => playClickSound(sound, 580, 0.02)}
              >
                <span className="tlp-service-num">{srv.id}</span>
                <div className="tlp-service-main">
                  <div className="tlp-service-head">
                    <h3>{srv.title}</h3>
                    <span className="tlp-service-tagline">{srv.tagline}</span>
                  </div>
                  <p>{srv.description}</p>
                </div>
                <span className="tlp-service-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

const WorkArchivePage: React.FC<{
  data: PortfolioData;
  sound: boolean;
  brokenImages: Record<string, boolean>;
  onImageError: (id: string) => void;
  onHoverWork: (hovering: boolean) => void;
}> = ({ data, sound, brokenImages, onImageError, onHoverWork }) => {
  const { navigate } = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(data.work.map((w) => w.primaryCategory || 'Other').filter(Boolean))
    );
    return ['All', ...unique];
  }, [data.work]);

  useEffect(() => {
    if (!categories.includes(selectedCategory)) {
      setSelectedCategory('All');
    }
  }, [categories, selectedCategory]);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return data.work;
    return data.work.filter((item) => item.primaryCategory === selectedCategory);
  }, [data.work, selectedCategory]);

  return (
    <section className="tlp-section tlp-page-section">
      <div className="tlp-container">
        <div className="tlp-page-head">
          <div className="tlp-eyebrow">
            <span className="tlp-pixel-dot" aria-hidden="true" />
            <span>Work Archive [{data.work.length}]</span>
          </div>
          <h1 className="tlp-page-title">Selected builds &amp; engineering logs</h1>
          <p className="tlp-page-lead">
            Full-stack interfaces, microcontroller telemetry benches, hardware teardowns, and
            hands-on CAD/CNC fabrications—each documented with problem, architecture, and outcome.
          </p>
        </div>

        {/* Dynamic Category Filter Pills */}
        <div className="tlp-filter-bar" role="tablist" aria-label="Filter projects by category">
          {categories.map((cat) => {
            const count =
              cat === 'All'
                ? data.work.length
                : data.work.filter((item) => item.primaryCategory === cat).length;
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                className={`tlp-filter-pill ${active ? 'is-active' : ''}`}
                onClick={() => {
                  setSelectedCategory(cat);
                  playClickSound(sound, 640);
                }}
              >
                <span>{cat}</span>
                <sup>[{count}]</sup>
              </button>
            );
          })}
        </div>

        {filtered.length === 0 ? (
          <div className="tlp-empty-state">
            <p className="tlp-body-p">No projects match this filter yet.</p>
          </div>
        ) : (
          <div className="tlp-work-grid">
            {filtered.map((item) => (
              <WorkCard
                key={item.id}
                item={item}
                sound={sound}
                broken={Boolean(brokenImages[item.id])}
                onImageError={onImageError}
                onHoverChange={onHoverWork}
                onOpen={(slug) => navigate(`/work/${slug}`)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

const CaseStudyPage: React.FC<{
  slug: string;
  data: PortfolioData;
  sound: boolean;
  brokenImages: Record<string, boolean>;
  onImageError: (id: string) => void;
  onOpenContact: () => void;
}> = ({ slug, data, sound, brokenImages, onImageError, onOpenContact }) => {
  const index = data.work.findIndex((item) => item.slug === slug);
  const project = index >= 0 ? data.work[index] : null;

  if (!project) {
    return (
      <section className="tlp-section tlp-page-section">
        <div className="tlp-container">
          <Link to="/work" className="tlp-breadcrumb">
            ← All Work
          </Link>
          <div className="tlp-empty-state">
            <span className="tlp-mono-label">404 · Route Not Found</span>
            <h1 className="tlp-page-title">Project not found.</h1>
            <p className="tlp-body-p">
              The case study <code>/work/{slug}</code> does not exist or may have been renamed in
              the Admin CMS.
            </p>
            <Link to="/work" className="tlp-btn-primary">
              Browse all projects
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const nextProject =
    data.work.length > 1 ? data.work[(index + 1) % data.work.length] : null;
  const showHeroPhoto = Boolean(project.image) && !brokenImages[project.id];

  return (
    <article className="tlp-section tlp-page-section">
      <div className="tlp-container">
        <Link to="/work" className="tlp-breadcrumb">
          ← All Work
        </Link>

        {/* Case Study Header */}
        <header className="tlp-case-header">
          <div className="tlp-eyebrow">
            <span className="tlp-pixel-dot" aria-hidden="true" />
            <span>{project.year}</span>
            <span className="tlp-sep" aria-hidden="true">
              ·
            </span>
            <span>{project.category}</span>
          </div>

          <h1 className="tlp-page-title">{project.title}</h1>
          <p className="tlp-case-tagline">{project.tagline}</p>

          <div className="tlp-case-meta-bar">
            <div className="tlp-stack-strip">
              {project.stack.map((tech) => (
                <span key={tech} className="tlp-stack-badge">
                  {tech}
                </span>
              ))}
            </div>

            <div className="tlp-hero-actions">
              {project.link && (
                <a
                  href={sanitizeHref(project.link)}
                  target="_blank"
                  rel="noreferrer"
                  className="tlp-btn-primary"
                  onClick={() => playClickSound(sound, 720)}
                >
                  Inspect on GitHub ↗
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={sanitizeHref(project.liveUrl)}
                  target="_blank"
                  rel="noreferrer"
                  className="tlp-btn-secondary"
                  onClick={() => playClickSound(sound, 680)}
                >
                  Live Preview ↗
                </a>
              )}
              <button
                type="button"
                className="tlp-btn-secondary"
                onClick={() => {
                  onOpenContact();
                  playClickSound(sound, 740);
                }}
              >
                Discuss a similar build
              </button>
            </div>
          </div>
        </header>

        {/* Hero Media Banner */}
        <div
          className="tlp-case-hero"
          style={{
            background: `radial-gradient(circle at 30% 30%, ${project.accent}22, transparent 72%)`,
          }}
        >
          {showHeroPhoto ? (
            <img
              src={resolveMediaPath(project.image)}
              alt={project.imageAlt || project.title}
              className="tlp-case-hero-img"
              referrerPolicy="no-referrer"
              onError={() => onImageError(project.id)}
            />
          ) : (
            <div className="tlp-work-visual-frame tlp-case-hero-placeholder">
              <span className="tlp-work-year">{project.year}</span>
              <div
                className="tlp-work-pixel-art"
                style={{ borderColor: project.accent }}
                aria-hidden="true"
              >
                <span style={{ backgroundColor: project.accent }} />
              </div>
              <span className="tlp-work-cat">{project.category}</span>
            </div>
          )}
        </div>

        {/* Problem / Architecture / Outcome Breakdown */}
        <div className="tlp-case-trio">
          <div className="tlp-case-card">
            <span className="tlp-mono-label">01 · Problem</span>
            <p>{project.problem}</p>
          </div>
          <div className="tlp-case-card">
            <span className="tlp-mono-label">02 · Architecture</span>
            <p>{project.architecture}</p>
          </div>
          <div className="tlp-case-card">
            <span className="tlp-mono-label">03 · Outcome</span>
            <p>{project.outcome}</p>
          </div>
        </div>

        {/* Summary & Key Engineering Details */}
        <div className="tlp-case-body">
          <div className="tlp-case-summary">
            <span className="tlp-mono-label">Overview</span>
            <p className="tlp-body-p">{project.summary}</p>
          </div>

          {project.details.length > 0 && (
            <div className="tlp-case-details">
              <span className="tlp-mono-label">Engineering Highlights</span>
              <ul className="tlp-modal-list">
                {project.details.map((detail, idx) => (
                  <li key={idx}>{detail}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Workbench Photo Gallery */}
        {project.gallery && project.gallery.length > 0 && (
          <div className="tlp-case-gallery">
            <span className="tlp-mono-label">Workbench Captures [{project.gallery.length}]</span>
            <div className="tlp-modal-gallery-grid">
              {project.gallery.map((shot) => (
                <figure key={shot.src} className="tlp-modal-shot">
                  <img
                    src={resolveMediaPath(shot.src)}
                    alt={shot.label}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <figcaption>{shot.label}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}

        {/* Next Project Navigation Card */}
        {nextProject && (
          <Link to={`/work/${nextProject.slug}`} className="tlp-next-project">
            <div>
              <span className="tlp-mono-label">Next Project →</span>
              <h2>{nextProject.title}</h2>
              <p>{nextProject.tagline}</p>
            </div>
            <span className="tlp-next-project-arrow" aria-hidden="true">
              ↗
            </span>
          </Link>
        )}
      </div>
    </article>
  );
};

const ServicesPage: React.FC<{
  data: PortfolioData;
  sound: boolean;
  onOpenContact: () => void;
}> = ({ data, sound, onOpenContact }) => (
  <>
    <section className="tlp-section tlp-page-section">
      <div className="tlp-container">
        <div className="tlp-page-head">
          <div className="tlp-eyebrow">
            <span className="tlp-pixel-dot" aria-hidden="true" />
            <span>Services &amp; Capabilities [{data.services.length}]</span>
          </div>
          <h1 className="tlp-page-title">What I build &amp; how I ship</h1>
          <p className="tlp-page-lead">
            From high-craft React &amp; TypeScript interfaces to physical microcontroller rigs,
            hardware diagnostics, and digital fabrication—built cleanly from first principles.
          </p>
        </div>

        <div className="tlp-services-expanded">
          {data.services.map((srv) => (
            <div
              key={srv.id}
              className="tlp-service-detail-card"
              onMouseEnter={() => playClickSound(sound, 580, 0.02)}
            >
              <div className="tlp-service-detail-left">
                <span className="tlp-service-num">{srv.id}</span>
                <h2>{srv.title}</h2>
                <span className="tlp-service-tagline">{srv.tagline}</span>
              </div>
              <div className="tlp-service-detail-right">
                <p className="tlp-body-p">{srv.description}</p>
                {srv.deliverables && srv.deliverables.length > 0 && (
                  <ul className="tlp-modal-list">
                    {srv.deliverables.map((deliv, i) => (
                      <li key={i}>{deliv}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* 4-Step Engineering Workflow */}
    <section className="tlp-section tlp-odometer-section">
      <div className="tlp-container">
        <div className="tlp-section-head">
          <span className="tlp-mono-label">Engineering Process [{data.workflow.length}]</span>
          <h2 className="tlp-section-title">From first pixel to working system</h2>
        </div>

        <div className="tlp-workflow-grid">
          {data.workflow.map((step) => (
            <div key={step.num} className="tlp-workflow-card">
              <span className="tlp-mono-label">{step.num}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>

        <div className="tlp-services-cta-banner">
          <div>
            <span className="tlp-mono-label">Ready when you are</span>
            <h3>Have a web app, embedded prototype, or hardware build in mind?</h3>
          </div>
          <button
            type="button"
            className="tlp-btn-primary"
            onClick={() => {
              onOpenContact();
              playClickSound(sound, 780);
            }}
          >
            Start a project
          </button>
        </div>
      </div>
    </section>
  </>
);

const AboutPage: React.FC<{
  data: PortfolioData;
  sound: boolean;
  onOpenContact: () => void;
}> = ({ data, sound, onOpenContact }) => (
  <>
    <section className="tlp-section tlp-page-section">
      <div className="tlp-container">
        <div className="tlp-page-head">
          <div className="tlp-eyebrow">
            <span className="tlp-pixel-dot" aria-hidden="true" />
            <span>About · {data.location}</span>
          </div>
          <h1 className="tlp-page-title">Software precision meets hardware curiosity.</h1>
        </div>

        <div className="tlp-about-grid">
          <div className="tlp-about-copy">
            {data.about.map((para, idx) => (
              <p key={idx} className="tlp-body-p">
                {para}
              </p>
            ))}

            <div className="tlp-about-teaser-actions">
              <div className="tlp-status-pill">
                <span className="tlp-pixel-dot" aria-hidden="true" />
                <span>
                  {data.availability} · {data.location}
                </span>
              </div>
              <button
                type="button"
                className="tlp-btn-primary"
                onClick={() => {
                  onOpenContact();
                  playClickSound(sound, 780);
                }}
              >
                Get in touch
              </button>
            </div>
          </div>

          <PixelAvatarCard fullName={data.fullName} role={data.role} />
        </div>
      </div>
    </section>

    {/* Education & Experience Timeline */}
    <section className="tlp-section tlp-odometer-section">
      <div className="tlp-container">
        <div className="tlp-section-head">
          <span className="tlp-mono-label">Timeline</span>
          <h2 className="tlp-section-title">Education &amp; engineering milestones</h2>
        </div>

        <div className="tlp-timeline">
          {data.timeline.map((entry, idx) => (
            <div key={idx} className="tlp-timeline-row">
              <span className="tlp-timeline-period">{entry.period}</span>
              <div className="tlp-timeline-body">
                <h3>{entry.title}</h3>
                <span className="tlp-timeline-org">{entry.organization}</span>
                <p>{entry.summary}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Hardware & Software Lab Highlights */}
    <section className="tlp-section">
      <div className="tlp-container">
        <div className="tlp-section-head">
          <span className="tlp-mono-label">Lab Highlights</span>
          <h2 className="tlp-section-title">Inside the workbench</h2>
        </div>

        <div className="tlp-lab-grid">
          {data.labHighlights.map((item, idx) => (
            <div key={idx} className="tlp-lab-card">
              <span className="tlp-mono-label">{item.label}</span>
              <strong className="tlp-lab-metric">{item.metric}</strong>
              <p>{item.detail}</p>
            </div>
          ))}
        </div>

        <div className="tlp-stack-strip tlp-about-stack">
          {data.stack.map((tech) => (
            <span key={tech} className="tlp-stack-badge">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  </>
);

// ============================================================================
// 6. APPLICATION SHELL (Connected to Router, Live Data, Analytics & CMS)
// ============================================================================
const AppShell: React.FC<{
  dark: boolean;
  setDark: React.Dispatch<React.SetStateAction<boolean>>;
  sound: boolean;
  setSound: React.Dispatch<React.SetStateAction<boolean>>;
}> = ({ dark, setDark, sound, setSound }) => {
  const { path } = useRouter();
  const [data, setData] = useState<PortfolioData>(() => loadPortfolioData());
  const [analytics, setAnalytics] = useState<AnalyticsStore>(() => loadAnalytics());
  const [loaded, setLoaded] = useState<boolean>(false);
  const [contactOpen, setContactOpen] = useState<boolean>(false);
  const [hoveredWork, setHoveredWork] = useState<boolean>(false);
  const [cursorPos, setCursorPos] = useState({ x: -200, y: -200 });
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [formSent, setFormSent] = useState<boolean>(false);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  // Guard against StrictMode double-counting identical consecutive mounts
  const lastTrackedPathRef = useRef<string | null>(null);

  // 0.65s Pixel Entry Preloader
  useEffect(() => {
    const timer = window.setTimeout(() => setLoaded(true), 650);
    return () => window.clearTimeout(timer);
  }, []);

  // Track route page visits + update document title
  useEffect(() => {
    if (lastTrackedPathRef.current !== path) {
      lastTrackedPathRef.current = path;
      const updated = recordPageVisit(path);
      setAnalytics(updated);
    }

    if (path === '/') {
      document.title = `${data.brand} — ${data.fullName}`;
    } else if (path === '/work') {
      document.title = `Work — ${data.brand}`;
    } else if (path === '/services') {
      document.title = `Services — ${data.brand}`;
    } else if (path === '/about') {
      document.title = `About — ${data.brand}`;
    } else if (path.startsWith('/work/')) {
      const slug = decodeURIComponent(path.slice('/work/'.length));
      const matched = data.work.find((w) => w.slug === slug);
      document.title = matched ? `${matched.title} — ${data.brand}` : `Project — ${data.brand}`;
    }
  }, [path, data.brand, data.fullName, data.work]);

  // Smooth floating cursor tracking for Work cards
  useEffect(() => {
    const onMove = (e: MouseEvent) => setCursorPos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  // Escape key & scroll lock for contact drawer
  useEffect(() => {
    if (!contactOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setContactOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [contactOpen]);

  const handleChangeData = (next: PortfolioData) => {
    setData(next);
    savePortfolioData(next);
  };

  const handleResetDefaults = () => {
    setData(DEFAULT_PORTFOLIO_DATA);
    savePortfolioData(DEFAULT_PORTFOLIO_DATA);
    setBrokenImages({});
  };

  const handleImageError = (id: string) => {
    setBrokenImages((prev) => ({ ...prev, [id]: true }));
  };

  const copyEmail = () => {
    navigator.clipboard?.writeText(data.email).catch(() => {});
    setCopiedEmail(true);
    playClickSound(sound, 880);
    window.setTimeout(() => setCopiedEmail(false), 2000);
  };

  const isWorkActive = path === '/work' || path.startsWith('/work/');

  // Route switcher
  const renderPage = () => {
    if (path === '/') {
      return (
        <HomePage
          data={data}
          dark={dark}
          sound={sound}
          brokenImages={brokenImages}
          onImageError={handleImageError}
          onHoverWork={setHoveredWork}
          onOpenContact={() => setContactOpen(true)}
        />
      );
    }
    if (path === '/work') {
      return (
        <WorkArchivePage
          data={data}
          sound={sound}
          brokenImages={brokenImages}
          onImageError={handleImageError}
          onHoverWork={setHoveredWork}
        />
      );
    }
    if (path.startsWith('/work/')) {
      const slug = decodeURIComponent(path.slice('/work/'.length));
      return (
        <CaseStudyPage
          slug={slug}
          data={data}
          sound={sound}
          brokenImages={brokenImages}
          onImageError={handleImageError}
          onOpenContact={() => setContactOpen(true)}
        />
      );
    }
    if (path === '/services') {
      return (
        <ServicesPage
          data={data}
          sound={sound}
          onOpenContact={() => setContactOpen(true)}
        />
      );
    }
    if (path === '/about') {
      return (
        <AboutPage
          data={data}
          sound={sound}
          onOpenContact={() => setContactOpen(true)}
        />
      );
    }
    // Fallback unknown top-level paths cleanly to Home
    return (
      <HomePage
        data={data}
        dark={dark}
        sound={sound}
        brokenImages={brokenImages}
        onImageError={handleImageError}
        onHoverWork={setHoveredWork}
        onOpenContact={() => setContactOpen(true)}
      />
    );
  };

  return (
    <div className="tlp-root">
      {/* 1. PIXEL ENTRY PRELOADER (0.65s) */}
      <div className={`tlp-preloader ${loaded ? 'is-done' : ''}`} aria-hidden="true">
        <div className="tlp-preloader-pixel" />
      </div>

      {/* FLOATING CUSTOM CURSOR PILL FOR WORK CARDS */}
      <div
        className={`tlp-cursor-pill ${hoveredWork ? 'visible' : ''}`}
        style={{ transform: `translate3d(${cursorPos.x + 16}px, ${cursorPos.y + 16}px, 0)` }}
        aria-hidden="true"
      >
        View Case Study ↗
      </div>

      {/* 2. STICKY MINIMAL HEADER */}
      <header className="tlp-header">
        <div className="tlp-header-inner">
          <div className="tlp-header-left">
            <Link to="/" className="tlp-brand">
              <span className="tlp-pixel-dot" aria-hidden="true" />
              <span>{data.brand}</span>
            </Link>

            <nav className="tlp-nav" aria-label="Primary">
              <Link
                to="/services"
                className={path === '/services' ? 'is-active' : ''}
                onMouseEnter={() => playClickSound(sound, 520)}
              >
                Services <sup>[{data.services.length}]</sup>
              </Link>
              <Link
                to="/work"
                className={isWorkActive ? 'is-active' : ''}
                onMouseEnter={() => playClickSound(sound, 560)}
              >
                Work <sup>[{data.work.length}]</sup>
              </Link>
              <Link
                to="/about"
                className={path === '/about' ? 'is-active' : ''}
                onMouseEnter={() => playClickSound(sound, 600)}
              >
                About
              </Link>
            </nav>
          </div>

          <div className="tlp-header-right">
            <button
              type="button"
              className="tlp-util-btn"
              onClick={() => {
                const next = !sound;
                setSound(next);
                if (next) playClickSound(true, 760);
              }}
            >
              Sound: {sound ? 'On' : 'Off'}
            </button>

            <button
              type="button"
              className="tlp-util-btn"
              onClick={() => {
                setDark((prev) => !prev);
                playClickSound(sound, 640);
              }}
            >
              {dark ? 'Light mode' : 'Dark mode'}
            </button>

            <button
              type="button"
              className="tlp-contact-pill"
              onClick={() => {
                setContactOpen(true);
                playClickSound(sound, 780);
              }}
            >
              Contact
            </button>
          </div>
        </div>

        {/* Compact Mobile Navigation Row (< 768px) */}
        <nav className="tlp-mobile-nav" aria-label="Mobile navigation">
          <Link to="/" className={path === '/' ? 'is-active' : ''}>
            Home
          </Link>
          <Link to="/work" className={isWorkActive ? 'is-active' : ''}>
            Work [{data.work.length}]
          </Link>
          <Link to="/services" className={path === '/services' ? 'is-active' : ''}>
            Services [{data.services.length}]
          </Link>
          <Link to="/about" className={path === '/about' ? 'is-active' : ''}>
            About
          </Link>
        </nav>
      </header>

      {/* ACTIVE ROUTE VIEW */}
      <main>{renderPage()}</main>

      {/* EDITORIAL FOOTER */}
      <footer className="tlp-footer">
        <div className="tlp-container">
          <div className="tlp-footer-cta">
            <span className="tlp-mono-label">Got a project or idea in mind?</span>
            <h2>Let’s build something sharp together.</h2>
            <div className="tlp-hero-actions">
              <button
                type="button"
                className="tlp-btn-primary"
                onClick={() => {
                  setContactOpen(true);
                  playClickSound(sound, 780);
                }}
              >
                Start a conversation
              </button>
              <button type="button" className="tlp-btn-secondary" onClick={copyEmail}>
                {copiedEmail ? 'Copied email!' : data.email}
              </button>
            </div>
          </div>

          <div className="tlp-footer-bottom">
            <span>
              © {new Date().getFullYear()} {data.fullName}. All rights reserved.
            </span>
            <div className="tlp-footer-links">
              <Link to="/work">Work</Link>
              <Link to="/services">Services</Link>
              <Link to="/about">About</Link>
              {data.socials.map((s) => (
                <a
                  key={`${s.label}-${s.url}`}
                  href={sanitizeHref(s.url)}
                  target="_blank"
                  rel="noreferrer"
                >
                  {s.label}
                </a>
              ))}
              <button
                type="button"
                className="tlp-top-btn"
                onClick={() => {
                  playClickSound(sound, 640);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                Top ↑
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* SLIDE-OVER CONTACT DRAWER + PLAYABLE 16x16 PIXEL-ART CANVAS */}
      {contactOpen && (
        <div
          className="tlp-overlay tlp-overlay--drawer"
          onClick={() => setContactOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Contact drawer"
        >
          <aside className="tlp-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="tlp-modal-head">
              <span className="tlp-mono-label">01 · Tell me about your project</span>
              <button
                type="button"
                className="tlp-close-btn"
                onClick={() => setContactOpen(false)}
              >
                Close ✕
              </button>
            </div>

            {formSent ? (
              <div className="tlp-sent-box">
                <h3>Pixel received.</h3>
                <p>Thanks for reaching out — I’ll get back to you shortly.</p>
                <button
                  type="button"
                  className="tlp-btn-secondary"
                  onClick={() => setFormSent(false)}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                className="tlp-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  setFormSent(true);
                  playClickSound(sound, 880);
                }}
              >
                <input type="text" required placeholder="Your name" aria-label="Your name" />
                <input type="email" required placeholder="Your email" aria-label="Your email" />
                <textarea
                  rows={3}
                  required
                  placeholder="What are we building?"
                  aria-label="Project details"
                />
                <PixelArtDrawer sound={sound} />
                <button type="submit" className="tlp-btn-primary tlp-submit-btn">
                  Send message
                </button>
              </form>
            )}
          </aside>
        </div>
      )}

      {/* DISCREET PIN-GATED ADMIN CMS & ANALYTICS DRAWER */}
      <AdminDrawer
        data={data}
        analytics={analytics}
        sound={sound}
        onChangeData={handleChangeData}
        onChangeAnalytics={setAnalytics}
        onResetDefaults={handleResetDefaults}
      />
    </div>
  );
};

// ============================================================================
// 7. ROOT EXPORT WITH CLEAN URL ROUTER PROVIDER
// ============================================================================
export default function App() {
  const [dark, setDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return localStorage.getItem('tlp-theme') === 'dark';
    } catch {
      return false;
    }
  });
  const [sound, setSound] = useState<boolean>(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    try {
      localStorage.setItem('tlp-theme', dark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [dark]);

  return (
    <RouterProvider soundEnabled={sound}>
      <AppShell dark={dark} setDark={setDark} sound={sound} setSound={setSound} />
    </RouterProvider>
  );
}
