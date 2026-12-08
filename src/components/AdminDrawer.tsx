import React, { useState, useEffect } from 'react';
import {
  AnalyticsStore,
  DEFAULT_PORTFOLIO_DATA,
  PortfolioData,
  WorkItem,
  ServiceItem,
  TestimonialItem,
  getLast7DayKeys,
  loadAdminPin,
  saveAdminPin,
  saveAnalytics,
  slugify,
} from '../data';
import { playClickSound } from '../sound';

type AdminTab = 'analytics' | 'projects' | 'profile' | 'services';

interface AdminDrawerProps {
  data: PortfolioData;
  analytics: AnalyticsStore;
  sound: boolean;
  onChangeData: (next: PortfolioData) => void;
  onChangeAnalytics: (next: AnalyticsStore) => void;
  onResetDefaults: () => void;
}

const EMPTY_PROJECT_DRAFT = {
  title: '',
  slug: '',
  year: String(new Date().getFullYear()),
  primaryCategory: 'Web',
  category: 'Web · Engineering',
  tagline: '',
  summary: '',
  problem: '',
  architecture: '',
  outcome: '',
  accent: '#2563EB',
  link: 'https://github.com/aarizzzcodes',
  liveUrl: '',
  image: '',
  stackText: 'React, TypeScript',
};

export const AdminDrawer: React.FC<AdminDrawerProps> = ({
  data,
  analytics,
  sound,
  onChangeData,
  onChangeAnalytics,
  onResetDefaults,
}) => {
  const [pinModalOpen, setPinModalOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [activeTab, setActiveTab] = useState<AdminTab>('analytics');

  // Projects tab state
  const [addingProject, setAddingProject] = useState(false);
  const [draft, setDraft] = useState(EMPTY_PROJECT_DRAFT);
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);

  // PIN change + Export feedback
  const [newPin, setNewPin] = useState('');
  const [pinSavedMsg, setPinSavedMsg] = useState('');
  const [exportMsg, setExportMsg] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  // Close overlays on Escape
  useEffect(() => {
    if (!pinModalOpen && !drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPinModalOpen(false);
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [pinModalOpen, drawerOpen]);

  const handleTriggerClick = () => {
    playClickSound(sound, 640);
    if (unlocked) {
      setDrawerOpen(true);
    } else {
      setPinInput('');
      setPinError('');
      setPinModalOpen(true);
    }
  };

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const expected = loadAdminPin();
    if (pinInput.trim() === expected) {
      playClickSound(sound, 880);
      setUnlocked(true);
      setPinModalOpen(false);
      setDrawerOpen(true);
      setPinError('');
    } else {
      playClickSound(sound, 260, 0.06);
      setPinError('Incorrect PIN. Default is 2026.');
    }
  };

  // --- Projects helpers ---
  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.title.trim()) return;
    const baseSlug = slugify(draft.slug || draft.title);
    const uniqueSlug = data.work.some((w) => w.slug === baseSlug)
      ? `${baseSlug}-${Date.now().toString().slice(-4)}`
      : baseSlug;

    const item: WorkItem = {
      id: uniqueSlug,
      slug: uniqueSlug,
      title: draft.title.trim(),
      year: draft.year.trim() || String(new Date().getFullYear()),
      primaryCategory: draft.primaryCategory.trim() || 'Web',
      category: draft.category.trim() || draft.primaryCategory.trim() || 'Web',
      tagline: draft.tagline.trim() || 'Custom engineering project.',
      summary: draft.summary.trim() || draft.tagline.trim(),
      problem:
        draft.problem.trim() ||
        'Identified core system requirements and performance constraints.',
      architecture:
        draft.architecture.trim() ||
        'Designed a modular architecture focused on speed, reliability, and clarity.',
      outcome:
        draft.outcome.trim() ||
        'Shipped cleanly with verified performance and documentation.',
      details: [draft.summary.trim() || draft.tagline.trim()].filter(Boolean),
      stack: draft.stackText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      accent: draft.accent || '#2563EB',
      link: draft.link.trim() || 'https://github.com/aarizzzcodes',
      liveUrl: draft.liveUrl.trim() || undefined,
      image: draft.image.trim() || undefined,
      imageAlt: draft.title.trim(),
    };

    onChangeData({ ...data, work: [item, ...data.work] });
    setDraft(EMPTY_PROJECT_DRAFT);
    setAddingProject(false);
    playClickSound(sound, 820);
  };

  const updateProject = (id: string, patch: Partial<WorkItem>) => {
    onChangeData({
      ...data,
      work: data.work.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    });
  };

  const moveProject = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= data.work.length) return;
    const next = [...data.work];
    const [removed] = next.splice(index, 1);
    next.splice(target, 0, removed);
    onChangeData({ ...data, work: next });
    playClickSound(sound, 600);
  };

  const deleteProject = (id: string) => {
    onChangeData({ ...data, work: data.work.filter((w) => w.id !== id) });
    if (editingProjectId === id) setEditingProjectId(null);
    playClickSound(sound, 380);
  };

  // --- Services helpers ---
  const updateService = (index: number, patch: Partial<ServiceItem>) => {
    const next = data.services.map((s, i) => (i === index ? { ...s, ...patch } : s));
    onChangeData({ ...data, services: next });
  };

  const addService = () => {
    const nextNum = String(data.services.length + 1).padStart(2, '0');
    onChangeData({
      ...data,
      services: [
        ...data.services,
        {
          id: nextNum,
          title: 'New Capability',
          tagline: 'Tools · Domain',
          description: 'Describe what you build and deliver in this area.',
          deliverables: ['Core deliverable'],
        },
      ],
    });
    playClickSound(sound, 760);
  };

  const removeService = (index: number) => {
    const next = data.services
      .filter((_, i) => i !== index)
      .map((s, i) => ({ ...s, id: String(i + 1).padStart(2, '0') }));
    onChangeData({ ...data, services: next });
    playClickSound(sound, 380);
  };

  // --- Testimonials helpers ---
  const updateTestimonial = (index: number, patch: Partial<TestimonialItem>) => {
    const next = data.testimonials.map((t, i) => (i === index ? { ...t, ...patch } : t));
    onChangeData({ ...data, testimonials: next });
  };

  const addTestimonial = () => {
    onChangeData({
      ...data,
      testimonials: [
        ...data.testimonials,
        {
          id: `t-${Date.now()}`,
          quote: 'Great collaboration and clean engineering execution.',
          author: 'Collaborator Name',
          role: 'Role · Organization',
        },
      ],
    });
    playClickSound(sound, 760);
  };

  const removeTestimonial = (index: number) => {
    onChangeData({
      ...data,
      testimonials: data.testimonials.filter((_, i) => i !== index),
    });
    playClickSound(sound, 380);
  };

  // --- Export & Reset helpers ---
  const handleExportJson = () => {
    const serialized = JSON.stringify(data, null, 2);
    navigator.clipboard?.writeText(serialized).catch(() => {});
    setExportMsg('Copied data.ts JSON to clipboard');
    playClickSound(sound, 880);
    window.setTimeout(() => setExportMsg(''), 2600);
  };

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolio-data.json';
    a.click();
    URL.revokeObjectURL(url);
    playClickSound(sound, 840);
  };

  const handleSaveNewPin = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newPin.trim();
    if (cleaned.length < 4) {
      setPinSavedMsg('PIN must be at least 4 characters.');
      return;
    }
    saveAdminPin(cleaned);
    setNewPin('');
    setPinSavedMsg('Admin PIN updated.');
    playClickSound(sound, 860);
    window.setTimeout(() => setPinSavedMsg(''), 2400);
  };

  // Analytics derived stats
  const last7Days = getLast7DayKeys();
  const maxDayCount = Math.max(
    1,
    ...last7Days.map((day) => analytics.dailyCounts[day] || 0)
  );
  const topRoutes = Object.entries(analytics.routeCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8);
  const maxRouteCount = Math.max(1, ...(topRoutes.map(([, c]) => c) || [1]));

  return (
    <>
      {/* Subtle Bottom-Right Admin Trigger */}
      <button
        type="button"
        className="tlp-admin-trigger"
        onClick={handleTriggerClick}
        title="Admin CMS & Analytics"
        aria-label="Open Admin CMS"
      >
        <span className="tlp-admin-pixel" aria-hidden="true" />
        <span className="tlp-admin-trigger-label">Admin</span>
      </button>

      {/* PIN / Passcode Gate Modal */}
      {pinModalOpen && (
        <div
          className="tlp-overlay"
          onClick={() => setPinModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Admin passcode gate"
        >
          <div className="tlp-pin-modal" onClick={(e) => e.stopPropagation()}>
            <div className="tlp-modal-head">
              <span className="tlp-mono-label">Admin Gate</span>
              <button
                type="button"
                className="tlp-close-btn"
                onClick={() => setPinModalOpen(false)}
              >
                Close ✕
              </button>
            </div>
            <h3>Enter Admin PIN</h3>
            <p className="tlp-pin-hint">
              Unlock live portfolio editing and visit analytics. Default PIN is <code>2026</code>.
            </p>
            <form onSubmit={handlePinSubmit} className="tlp-pin-form">
              <input
                type="password"
                inputMode="numeric"
                autoFocus
                value={pinInput}
                onChange={(e) => {
                  setPinInput(e.target.value);
                  setPinError('');
                }}
                placeholder="Enter PIN (e.g. 2026)"
                aria-label="Admin PIN"
              />
              {pinError && <p className="tlp-pin-error">{pinError}</p>}
              <button type="submit" className="tlp-btn-primary tlp-submit-btn">
                Unlock Dashboard
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Slide-Over 4-Tab Admin CMS & Analytics Dashboard */}
      {drawerOpen && (
        <div
          className="tlp-overlay tlp-overlay--drawer"
          onClick={() => setDrawerOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio Admin CMS Dashboard"
        >
          <aside className="tlp-admin-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="tlp-admin-head">
              <div>
                <span className="tlp-mono-label">Portfolio CMS &amp; Analytics</span>
                <h2>Admin Control</h2>
              </div>
              <div className="tlp-admin-head-actions">
                <button
                  type="button"
                  className="tlp-mini-btn"
                  onClick={() => {
                    setUnlocked(false);
                    setDrawerOpen(false);
                    playClickSound(sound, 420);
                  }}
                >
                  Lock
                </button>
                <button
                  type="button"
                  className="tlp-close-btn"
                  onClick={() => setDrawerOpen(false)}
                >
                  Close ✕
                </button>
              </div>
            </div>

            {/* 4 Dashboard Tabs */}
            <div className="tlp-admin-tabs" role="tablist">
              {(
                [
                  { id: 'analytics', label: 'Analytics' },
                  { id: 'projects', label: `Projects (${data.work.length})` },
                  { id: 'profile', label: 'Profile & Bio' },
                  { id: 'services', label: 'Services & Notes' },
                ] as { id: AdminTab; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  className={`tlp-admin-tab ${activeTab === tab.id ? 'is-active' : ''}`}
                  onClick={() => {
                    setActiveTab(tab.id);
                    playClickSound(sound, 640);
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="tlp-admin-body">
              {/* TAB 1: ANALYTICS (VISITS) */}
              {activeTab === 'analytics' && (
                <div className="tlp-admin-stack">
                  <div className="tlp-kpi-row">
                    <div className="tlp-kpi-box">
                      <span className="tlp-mono-label">Total Page Views</span>
                      <strong>{analytics.totalViews}</strong>
                    </div>
                    <div className="tlp-kpi-box">
                      <span className="tlp-mono-label">Unique Sessions</span>
                      <strong>{analytics.uniqueSessions}</strong>
                    </div>
                    <div className="tlp-kpi-box">
                      <span className="tlp-mono-label">Tracked Routes</span>
                      <strong>{Object.keys(analytics.routeCounts).length}</strong>
                    </div>
                  </div>

                  {/* 7-Day Bar Sparkline */}
                  <div className="tlp-admin-card">
                    <span className="tlp-mono-label">Last 7 Days Activity</span>
                    <div className="tlp-sparkline" role="img" aria-label="7-day page view bar chart">
                      {last7Days.map((dayKey) => {
                        const count = analytics.dailyCounts[dayKey] || 0;
                        const pct = Math.max(8, Math.round((count / maxDayCount) * 100));
                        const shortLabel = dayKey.slice(5);
                        return (
                          <div key={dayKey} className="tlp-spark-col">
                            <span className="tlp-spark-val">{count}</span>
                            <div className="tlp-spark-track">
                              <div
                                className="tlp-spark-bar"
                                style={{ height: `${count === 0 ? 4 : pct}%` }}
                              />
                            </div>
                            <span className="tlp-spark-day">{shortLabel}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Most Visited Routes */}
                  <div className="tlp-admin-card">
                    <span className="tlp-mono-label">Most Visited Routes</span>
                    {topRoutes.length === 0 ? (
                      <p className="tlp-admin-muted">Navigate around the site to record route views.</p>
                    ) : (
                      <div className="tlp-route-bars">
                        {topRoutes.map(([route, count]) => (
                          <div key={route} className="tlp-route-bar-item">
                            <div className="tlp-route-bar-meta">
                              <code>{route}</code>
                              <span>{count} views</span>
                            </div>
                            <div className="tlp-route-bar-bg">
                              <div
                                className="tlp-route-bar-fill"
                                style={{ width: `${Math.round((count / maxRouteCount) * 100)}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Optional Visitor Counter Webhook URL */}
                  <div className="tlp-admin-card">
                    <span className="tlp-mono-label">Optional External Counter / Webhook URL</span>
                    <p className="tlp-admin-muted">
                      Paste an HTTPS endpoint to forward route visit pings (stored locally in your browser).
                    </p>
                    <input
                      type="url"
                      value={analytics.webhookUrl}
                      onChange={(e) => {
                        const next = { ...analytics, webhookUrl: e.target.value };
                        saveAnalytics(next);
                        onChangeAnalytics(next);
                      }}
                      placeholder="https://your-counter-endpoint.example/hit"
                    />
                  </div>

                  <div className="tlp-admin-inline-actions">
                    <button
                      type="button"
                      className="tlp-mini-btn"
                      onClick={() => {
                        const cleared: AnalyticsStore = {
                          totalViews: 0,
                          uniqueSessions: 0,
                          routeCounts: {},
                          dailyCounts: {},
                          webhookUrl: analytics.webhookUrl,
                        };
                        saveAnalytics(cleared);
                        onChangeAnalytics(cleared);
                        playClickSound(sound, 420);
                      }}
                    >
                      Reset Visit Counters
                    </button>
                  </div>
                </div>
              )}

              {/* TAB 2: PROJECTS MANAGER */}
              {activeTab === 'projects' && (
                <div className="tlp-admin-stack">
                  <div className="tlp-admin-section-bar">
                    <span className="tlp-mono-label">Manage Case Studies ({data.work.length})</span>
                    <button
                      type="button"
                      className="tlp-btn-primary tlp-btn-compact"
                      onClick={() => {
                        setAddingProject((prev) => !prev);
                        playClickSound(sound, 720);
                      }}
                    >
                      {addingProject ? 'Cancel' : '+ Add Project'}
                    </button>
                  </div>

                  {addingProject && (
                    <form className="tlp-admin-card tlp-admin-form" onSubmit={handleAddProject}>
                      <span className="tlp-mono-label">New Project</span>
                      <div className="tlp-admin-two-col">
                        <label>
                          Title
                          <input
                            type="text"
                            required
                            value={draft.title}
                            onChange={(e) =>
                              setDraft((d) => ({
                                ...d,
                                title: e.target.value,
                                slug: d.slug ? d.slug : slugify(e.target.value),
                              }))
                            }
                            placeholder="Mini-Google Search Engine"
                          />
                        </label>
                        <label>
                          URL Slug (/work/slug)
                          <input
                            type="text"
                            value={draft.slug}
                            onChange={(e) => setDraft((d) => ({ ...d, slug: slugify(e.target.value) }))}
                            placeholder="mini-google"
                          />
                        </label>
                      </div>

                      <div className="tlp-admin-three-col">
                        <label>
                          Year
                          <input
                            type="text"
                            value={draft.year}
                            onChange={(e) => setDraft((d) => ({ ...d, year: e.target.value }))}
                          />
                        </label>
                        <label>
                          Filter Category
                          <input
                            type="text"
                            value={draft.primaryCategory}
                            onChange={(e) =>
                              setDraft((d) => ({ ...d, primaryCategory: e.target.value }))
                            }
                            placeholder="Web / Hardware / Embedded"
                          />
                        </label>
                        <label>
                          Accent Color
                          <input
                            type="color"
                            value={draft.accent}
                            onChange={(e) => setDraft((d) => ({ ...d, accent: e.target.value }))}
                          />
                        </label>
                      </div>

                      <label>
                        Category Label
                        <input
                          type="text"
                          value={draft.category}
                          onChange={(e) => setDraft((d) => ({ ...d, category: e.target.value }))}
                          placeholder="MATLAB · Algorithms"
                        />
                      </label>

                      <label>
                        Tagline
                        <input
                          type="text"
                          required
                          value={draft.tagline}
                          onChange={(e) => setDraft((d) => ({ ...d, tagline: e.target.value }))}
                          placeholder="Short crisp one-line summary"
                        />
                      </label>

                      <label>
                        Full Summary
                        <textarea
                          rows={2}
                          value={draft.summary}
                          onChange={(e) => setDraft((d) => ({ ...d, summary: e.target.value }))}
                          placeholder="Detailed overview of the project..."
                        />
                      </label>

                      <label>
                        Problem
                        <textarea
                          rows={2}
                          value={draft.problem}
                          onChange={(e) => setDraft((d) => ({ ...d, problem: e.target.value }))}
                          placeholder="What problem did this solve?"
                        />
                      </label>

                      <label>
                        Architecture
                        <textarea
                          rows={2}
                          value={draft.architecture}
                          onChange={(e) => setDraft((d) => ({ ...d, architecture: e.target.value }))}
                          placeholder="How was it built?"
                        />
                      </label>

                      <label>
                        Outcome
                        <textarea
                          rows={2}
                          value={draft.outcome}
                          onChange={(e) => setDraft((d) => ({ ...d, outcome: e.target.value }))}
                          placeholder="Measurable result or takeaway..."
                        />
                      </label>

                      <div className="tlp-admin-two-col">
                        <label>
                          GitHub / Repo URL
                          <input
                            type="url"
                            value={draft.link}
                            onChange={(e) => setDraft((d) => ({ ...d, link: e.target.value }))}
                          />
                        </label>
                        <label>
                          Live Demo URL (optional)
                          <input
                            type="url"
                            value={draft.liveUrl}
                            onChange={(e) => setDraft((d) => ({ ...d, liveUrl: e.target.value }))}
                            placeholder="https://..."
                          />
                        </label>
                      </div>

                      <div className="tlp-admin-two-col">
                        <label>
                          Image URL (optional)
                          <input
                            type="text"
                            value={draft.image}
                            onChange={(e) => setDraft((d) => ({ ...d, image: e.target.value }))}
                            placeholder="./assets/... or https://..."
                          />
                        </label>
                        <label>
                          Stack (comma-separated)
                          <input
                            type="text"
                            value={draft.stackText}
                            onChange={(e) => setDraft((d) => ({ ...d, stackText: e.target.value }))}
                          />
                        </label>
                      </div>

                      <button type="submit" className="tlp-btn-primary tlp-submit-btn">
                        Save Project
                      </button>
                    </form>
                  )}

                  {/* Existing Projects List with Inline Editor + Reorder + Delete */}
                  {data.work.map((item, idx) => {
                    const isEditing = editingProjectId === item.id;
                    return (
                      <div key={item.id} className="tlp-admin-card">
                        <div className="tlp-admin-item-row">
                          <div>
                            <strong>{item.title}</strong>
                            <span className="tlp-admin-submeta">
                              /work/{item.slug} · {item.year} · {item.primaryCategory}
                            </span>
                          </div>
                          <div className="tlp-admin-item-btns">
                            <button
                              type="button"
                              className="tlp-mini-btn"
                              disabled={idx === 0}
                              onClick={() => moveProject(idx, -1)}
                              title="Move up"
                            >
                              ↑
                            </button>
                            <button
                              type="button"
                              className="tlp-mini-btn"
                              disabled={idx === data.work.length - 1}
                              onClick={() => moveProject(idx, 1)}
                              title="Move down"
                            >
                              ↓
                            </button>
                            <button
                              type="button"
                              className={`tlp-mini-btn ${isEditing ? 'active' : ''}`}
                              onClick={() =>
                                setEditingProjectId(isEditing ? null : item.id)
                              }
                            >
                              {isEditing ? 'Done' : 'Edit'}
                            </button>
                            <button
                              type="button"
                              className="tlp-mini-btn tlp-mini-btn--danger"
                              onClick={() => deleteProject(item.id)}
                            >
                              Delete
                            </button>
                          </div>
                        </div>

                        {isEditing && (
                          <div className="tlp-admin-form tlp-admin-inline-edit">
                            <div className="tlp-admin-two-col">
                              <label>
                                Title
                                <input
                                  type="text"
                                  value={item.title}
                                  onChange={(e) =>
                                    updateProject(item.id, { title: e.target.value })
                                  }
                                />
                              </label>
                              <label>
                                Slug
                                <input
                                  type="text"
                                  value={item.slug}
                                  onChange={(e) =>
                                    updateProject(item.id, { slug: slugify(e.target.value) })
                                  }
                                />
                              </label>
                            </div>

                            <div className="tlp-admin-three-col">
                              <label>
                                Year
                                <input
                                  type="text"
                                  value={item.year}
                                  onChange={(e) =>
                                    updateProject(item.id, { year: e.target.value })
                                  }
                                />
                              </label>
                              <label>
                                Filter Group
                                <input
                                  type="text"
                                  value={item.primaryCategory}
                                  onChange={(e) =>
                                    updateProject(item.id, { primaryCategory: e.target.value })
                                  }
                                />
                              </label>
                              <label>
                                Accent
                                <input
                                  type="color"
                                  value={item.accent}
                                  onChange={(e) =>
                                    updateProject(item.id, { accent: e.target.value })
                                  }
                                />
                              </label>
                            </div>

                            <label>
                              Category Subtitle
                              <input
                                type="text"
                                value={item.category}
                                onChange={(e) =>
                                  updateProject(item.id, { category: e.target.value })
                                }
                              />
                            </label>

                            <label>
                              Tagline
                              <input
                                type="text"
                                value={item.tagline}
                                onChange={(e) =>
                                  updateProject(item.id, { tagline: e.target.value })
                                }
                              />
                            </label>

                            <label>
                              Full Summary
                              <textarea
                                rows={2}
                                value={item.summary}
                                onChange={(e) =>
                                  updateProject(item.id, { summary: e.target.value })
                                }
                              />
                            </label>

                            <label>
                              Problem
                              <textarea
                                rows={2}
                                value={item.problem}
                                onChange={(e) =>
                                  updateProject(item.id, { problem: e.target.value })
                                }
                              />
                            </label>

                            <label>
                              Architecture
                              <textarea
                                rows={2}
                                value={item.architecture}
                                onChange={(e) =>
                                  updateProject(item.id, { architecture: e.target.value })
                                }
                              />
                            </label>

                            <label>
                              Outcome
                              <textarea
                                rows={2}
                                value={item.outcome}
                                onChange={(e) =>
                                  updateProject(item.id, { outcome: e.target.value })
                                }
                              />
                            </label>

                            <div className="tlp-admin-two-col">
                              <label>
                                GitHub / Link
                                <input
                                  type="text"
                                  value={item.link}
                                  onChange={(e) =>
                                    updateProject(item.id, { link: e.target.value })
                                  }
                                />
                              </label>
                              <label>
                                Image URL
                                <input
                                  type="text"
                                  value={item.image || ''}
                                  onChange={(e) =>
                                    updateProject(item.id, { image: e.target.value || undefined })
                                  }
                                />
                              </label>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* TAB 3: PROFILE & BIO EDITOR */}
              {activeTab === 'profile' && (
                <div className="tlp-admin-stack">
                  <div className="tlp-admin-card tlp-admin-form">
                    <span className="tlp-mono-label">Identity &amp; Hero Copy</span>
                    <div className="tlp-admin-two-col">
                      <label>
                        Brand Mark
                        <input
                          type="text"
                          value={data.brand}
                          onChange={(e) => onChangeData({ ...data, brand: e.target.value })}
                        />
                      </label>
                      <label>
                        Full Name
                        <input
                          type="text"
                          value={data.fullName}
                          onChange={(e) => onChangeData({ ...data, fullName: e.target.value })}
                        />
                      </label>
                    </div>

                    <label>
                      Role / Subtitle
                      <input
                        type="text"
                        value={data.role}
                        onChange={(e) => onChangeData({ ...data, role: e.target.value })}
                      />
                    </label>

                    <label>
                      Hero Headline (use &ldquo;. &rdquo; for line break)
                      <input
                        type="text"
                        value={data.headline}
                        onChange={(e) => onChangeData({ ...data, headline: e.target.value })}
                      />
                    </label>

                    <label>
                      Hero Subheadline
                      <textarea
                        rows={3}
                        value={data.subheadline}
                        onChange={(e) => onChangeData({ ...data, subheadline: e.target.value })}
                      />
                    </label>

                    <div className="tlp-admin-two-col">
                      <label>
                        Email
                        <input
                          type="email"
                          value={data.email}
                          onChange={(e) => onChangeData({ ...data, email: e.target.value })}
                        />
                      </label>
                      <label>
                        Location
                        <input
                          type="text"
                          value={data.location}
                          onChange={(e) => onChangeData({ ...data, location: e.target.value })}
                        />
                      </label>
                    </div>

                    <label>
                      Availability Badge
                      <input
                        type="text"
                        value={data.availability}
                        onChange={(e) => onChangeData({ ...data, availability: e.target.value })}
                      />
                    </label>

                    <div className="tlp-admin-two-col">
                      <label>
                        Odometer Start Year
                        <input
                          type="text"
                          value={data.odometerStart}
                          onChange={(e) => onChangeData({ ...data, odometerStart: e.target.value })}
                        />
                      </label>
                      <label>
                        Odometer End Year
                        <input
                          type="text"
                          value={data.odometerEnd}
                          onChange={(e) => onChangeData({ ...data, odometerEnd: e.target.value })}
                        />
                      </label>
                    </div>
                  </div>

                  {/* About Paragraphs */}
                  <div className="tlp-admin-card tlp-admin-form">
                    <div className="tlp-admin-section-bar">
                      <span className="tlp-mono-label">About Bio Paragraphs</span>
                      <button
                        type="button"
                        className="tlp-mini-btn"
                        onClick={() =>
                          onChangeData({ ...data, about: [...data.about, ''] })
                        }
                      >
                        + Paragraph
                      </button>
                    </div>
                    {data.about.map((para, idx) => (
                      <div key={idx} className="tlp-admin-para-row">
                        <textarea
                          rows={3}
                          value={para}
                          onChange={(e) => {
                            const next = [...data.about];
                            next[idx] = e.target.value;
                            onChangeData({ ...data, about: next });
                          }}
                        />
                        {data.about.length > 1 && (
                          <button
                            type="button"
                            className="tlp-mini-btn tlp-mini-btn--danger"
                            onClick={() =>
                              onChangeData({
                                ...data,
                                about: data.about.filter((_, i) => i !== idx),
                              })
                            }
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Social Links */}
                  <div className="tlp-admin-card tlp-admin-form">
                    <div className="tlp-admin-section-bar">
                      <span className="tlp-mono-label">Social Links</span>
                      <button
                        type="button"
                        className="tlp-mini-btn"
                        onClick={() =>
                          onChangeData({
                            ...data,
                            socials: [...data.socials, { label: 'Link', url: 'https://' }],
                          })
                        }
                      >
                        + Social
                      </button>
                    </div>
                    {data.socials.map((soc, idx) => (
                      <div key={idx} className="tlp-admin-social-row">
                        <input
                          type="text"
                          value={soc.label}
                          onChange={(e) => {
                            const next = data.socials.map((s, i) =>
                              i === idx ? { ...s, label: e.target.value } : s
                            );
                            onChangeData({ ...data, socials: next });
                          }}
                          placeholder="Label"
                        />
                        <input
                          type="url"
                          value={soc.url}
                          onChange={(e) => {
                            const next = data.socials.map((s, i) =>
                              i === idx ? { ...s, url: e.target.value } : s
                            );
                            onChangeData({ ...data, socials: next });
                          }}
                          placeholder="https://..."
                        />
                        <button
                          type="button"
                          className="tlp-mini-btn tlp-mini-btn--danger"
                          onClick={() =>
                            onChangeData({
                              ...data,
                              socials: data.socials.filter((_, i) => i !== idx),
                            })
                          }
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Change Admin PIN */}
                  <form className="tlp-admin-card tlp-admin-form" onSubmit={handleSaveNewPin}>
                    <span className="tlp-mono-label">Security · Change Admin PIN</span>
                    <div className="tlp-admin-pin-change">
                      <input
                        type="password"
                        value={newPin}
                        onChange={(e) => setNewPin(e.target.value)}
                        placeholder="New PIN (min 4 chars)"
                      />
                      <button type="submit" className="tlp-mini-btn active">
                        Update PIN
                      </button>
                    </div>
                    {pinSavedMsg && <span className="tlp-admin-feedback">{pinSavedMsg}</span>}
                  </form>
                </div>
              )}

              {/* TAB 4: SERVICES, TESTIMONIALS & EXPORT/RESET */}
              {activeTab === 'services' && (
                <div className="tlp-admin-stack">
                  {/* Services Editor */}
                  <div className="tlp-admin-card tlp-admin-form">
                    <div className="tlp-admin-section-bar">
                      <span className="tlp-mono-label">Services ({data.services.length})</span>
                      <button type="button" className="tlp-mini-btn" onClick={addService}>
                        + Add Service
                      </button>
                    </div>

                    {data.services.map((srv, idx) => (
                      <div key={srv.id} className="tlp-admin-subblock">
                        <div className="tlp-admin-item-row">
                          <span className="tlp-mono-label">{srv.id}</span>
                          <button
                            type="button"
                            className="tlp-mini-btn tlp-mini-btn--danger"
                            onClick={() => removeService(idx)}
                          >
                            Remove
                          </button>
                        </div>
                        <input
                          type="text"
                          value={srv.title}
                          onChange={(e) => updateService(idx, { title: e.target.value })}
                          placeholder="Service title"
                        />
                        <input
                          type="text"
                          value={srv.tagline}
                          onChange={(e) => updateService(idx, { tagline: e.target.value })}
                          placeholder="Short tagline"
                        />
                        <textarea
                          rows={2}
                          value={srv.description}
                          onChange={(e) => updateService(idx, { description: e.target.value })}
                          placeholder="Description"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Testimonials Editor */}
                  <div className="tlp-admin-card tlp-admin-form">
                    <div className="tlp-admin-section-bar">
                      <span className="tlp-mono-label">
                        Testimonials ({data.testimonials.length})
                      </span>
                      <button type="button" className="tlp-mini-btn" onClick={addTestimonial}>
                        + Add Quote
                      </button>
                    </div>

                    {data.testimonials.map((t, idx) => (
                      <div key={t.id} className="tlp-admin-subblock">
                        <div className="tlp-admin-item-row">
                          <span className="tlp-mono-label">Quote {idx + 1}</span>
                          <button
                            type="button"
                            className="tlp-mini-btn tlp-mini-btn--danger"
                            onClick={() => removeTestimonial(idx)}
                          >
                            Remove
                          </button>
                        </div>
                        <textarea
                          rows={2}
                          value={t.quote}
                          onChange={(e) => updateTestimonial(idx, { quote: e.target.value })}
                          placeholder="Quote text"
                        />
                        <div className="tlp-admin-two-col">
                          <input
                            type="text"
                            value={t.author}
                            onChange={(e) => updateTestimonial(idx, { author: e.target.value })}
                            placeholder="Author"
                          />
                          <input
                            type="text"
                            value={t.role}
                            onChange={(e) => updateTestimonial(idx, { role: e.target.value })}
                            placeholder="Role / Context"
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Export JSON & Reset to Defaults */}
                  <div className="tlp-admin-card tlp-admin-form">
                    <span className="tlp-mono-label">Backup, Export &amp; Reset</span>
                    <p className="tlp-admin-muted">
                      Live edits are saved automatically in <code>localStorage</code>. Export JSON
                      to copy permanently into <code>src/data.ts</code>.
                    </p>
                    <div className="tlp-admin-inline-actions">
                      <button
                        type="button"
                        className="tlp-btn-primary tlp-btn-compact"
                        onClick={handleExportJson}
                      >
                        Export data.ts JSON
                      </button>
                      <button
                        type="button"
                        className="tlp-btn-secondary tlp-btn-compact"
                        onClick={handleDownloadJson}
                      >
                        Download .json
                      </button>
                      {!confirmReset ? (
                        <button
                          type="button"
                          className="tlp-mini-btn tlp-mini-btn--danger"
                          onClick={() => setConfirmReset(true)}
                        >
                          Reset to Defaults
                        </button>
                      ) : (
                        <button
                          type="button"
                          className="tlp-mini-btn tlp-mini-btn--danger active"
                          onClick={() => {
                            onResetDefaults();
                            setConfirmReset(false);
                            setExportMsg(
                              `Restored ${DEFAULT_PORTFOLIO_DATA.work.length} default projects.`
                            );
                            playClickSound(sound, 440);
                            window.setTimeout(() => setExportMsg(''), 2400);
                          }}
                        >
                          Confirm Reset
                        </button>
                      )}
                    </div>
                    {exportMsg && <span className="tlp-admin-feedback">{exportMsg}</span>}
                  </div>
                </div>
              )}
            </div>
          </aside>
        </div>
      )}
    </>
  );
};
