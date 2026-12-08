export interface SocialItem {
  label: string;
  url: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
}

export interface WorkGalleryItem {
  src: string;
  label: string;
}

export interface WorkItem {
  id: string;
  slug: string;
  title: string;
  year: string;
  tagline: string;
  category: string;
  primaryCategory: string;
  accent: string;
  summary: string;
  problem: string;
  architecture: string;
  outcome: string;
  details: string[];
  stack: string[];
  image?: string;
  imageAlt?: string;
  gallery?: WorkGalleryItem[];
  link: string;
  liveUrl?: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
}

export interface TimelineItem {
  period: string;
  title: string;
  organization: string;
  summary: string;
}

export interface LabHighlight {
  label: string;
  metric: string;
  detail: string;
}

export interface WorkflowStep {
  num: string;
  title: string;
  description: string;
}

export interface PortfolioData {
  brand: string;
  fullName: string;
  eyebrow: string;
  role: string;
  headline: string;
  subheadline: string;
  email: string;
  location: string;
  odometerStart: string;
  odometerEnd: string;
  availability: string;
  socials: SocialItem[];
  services: ServiceItem[];
  workflow: WorkflowStep[];
  work: WorkItem[];
  stack: string[];
  about: string[];
  timeline: TimelineItem[];
  labHighlights: LabHighlight[];
  testimonials: TestimonialItem[];
}

export interface AnalyticsStore {
  totalViews: number;
  uniqueSessions: number;
  routeCounts: Record<string, number>;
  dailyCounts: Record<string, number>;
  webhookUrl: string;
}

export const PORTFOLIO_STORAGE_KEY = 'aariz_tlp_portfolio_data_v1';
export const ANALYTICS_STORAGE_KEY = 'aariz_tlp_analytics_v1';
export const SESSION_STORAGE_KEY = 'aariz_tlp_session_counted_v1';
export const ADMIN_PIN_STORAGE_KEY = 'aariz_tlp_admin_pin_v1';
export const DEFAULT_ADMIN_PIN = '2026';

export function resolveMediaPath(rawPath?: string): string {
  if (!rawPath) return '';
  if (
    rawPath.startsWith('blob:') ||
    rawPath.startsWith('data:') ||
    rawPath.startsWith('http://') ||
    rawPath.startsWith('https://')
  ) {
    return rawPath;
  }
  const trimmed = rawPath.replace(/^(\.\/|\/)/, '');
  const encodedPath = trimmed
    .split('/')
    .map((segment) => encodeURIComponent(segment))
    .join('/');
  const base = (import.meta as { env?: { BASE_URL?: string } }).env?.BASE_URL || '/';
  const normalizedBase = base === './' ? '/' : base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${encodedPath}`;
}

export function sanitizeHref(rawUrl?: string): string {
  if (!rawUrl) return '#';
  const trimmed = rawUrl.trim();
  if (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('mailto:') ||
    trimmed.startsWith('/')
  ) {
    return trimmed;
  }
  return '#';
}

export function slugify(input: string): string {
  return (
    input
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'project'
  );
}

export const DEFAULT_PORTFOLIO_DATA: PortfolioData = {
  brand: 'Aariz.',
  fullName: 'Sheik Ali Aariz',
  eyebrow: 'It starts with a pixel',
  role: 'Full-Stack Systems & Hardware Engineer',
  headline: 'Building interfaces. And real-world hardware systems',
  subheadline:
    "I'm Sheik Ali Aariz — a computer science & electronics builder at Alliance University crafting crisp web architectures, 22-sensor microcontroller rigs, CNC/3D-printed prototypes, and circuit teardowns.",
  email: 'asheikQBTECH26@stu.alliance.edu.in',
  location: 'Bengaluru, India',
  odometerStart: '2022',
  odometerEnd: '2026',
  availability: 'Open for internships & freelance builds',
  socials: [
    { label: 'GitHub', url: 'https://github.com/aarizzzcodes' },
    { label: 'Portfolio', url: 'https://aarizzzcodes.github.io/nweb/' },
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/sheik-ali-aariz-315261353?utm_source=share_via&utm_content=profile&utm_medium=member_ios',
    },
  ],
  services: [
    {
      id: '01',
      title: 'Full-Stack Web Engineering',
      tagline: 'React · TypeScript · Node.js',
      description:
        'Editorial-grade frontend interfaces and resilient backend APIs built for speed, accessibility, 60fps motion, and clean long-term maintainability.',
      deliverables: [
        'Design systems & tactile micro-interactions',
        'Type-safe React & TypeScript multi-page SPAs',
        'Real-time WebSocket dashboards & REST APIs',
        'Responsive layouts tuned for desktop & mobile',
      ],
    },
    {
      id: '02',
      title: 'IoT & Embedded Sensor Systems',
      tagline: 'ESP32 · Arduino · C++',
      description:
        'End-to-end physical computing rigs connecting environmental, ultrasonic, optical, and magnetic sensors across I2C, SPI, and 1-Wire buses to live telemetry.',
      deliverables: [
        'Arduino UNO R4 & ESP32 firmware in C++',
        'Multi-sensor fusion & automated alert relays',
        'Signal calibration for analog & digital transducers',
        'Serial-to-web live monitoring pipelines',
      ],
    },
    {
      id: '03',
      title: 'Hardware Reverse Engineering & Diagnostics',
      tagline: 'SMPS · T-Con · RF / PCB',
      description:
        'Systematic bench disassembly, HOT/COLD power-stage tracing, and clear board-level documentation across power supplies, display boards, and RF modules.',
      deliverables: [
        'Component-level PCB photography & hotspot mapping',
        'Isolated SMPS & LED backlight driver fault tracing',
        '4K LCD T-Con / LVDS signal-rail analysis',
        'Plain-English engineering term glossaries',
      ],
    },
    {
      id: '04',
      title: 'Rapid Prototyping, CAD & CNC Fabrication',
      tagline: 'Fusion 360 · FDM · CNC',
      description:
        'Hands-on digital fabrication from parametric 3D modeling to tolerance-tuned print-in-place mechanical parts and G-Code CNC wood router cuts.',
      deliverables: [
        'Parametric mechanical assemblies in Fusion 360',
        'Support-free print-in-place FDM 3D printing',
        '2D/3D CAM toolpaths & CNC router calibration',
        'Custom enclosures for microcontroller builds',
      ],
    },
  ],
  workflow: [
    {
      num: '01',
      title: 'Scope & First Principles',
      description:
        'Break the software or hardware challenge down to measurable constraints—latency budgets, pinouts, mechanical clearances, and user flow.',
    },
    {
      num: '02',
      title: 'System & Interface Architecture',
      description:
        'Design clean component boundaries, data schemas, circuit schematics, or CAD tolerances before committing to production.',
    },
    {
      num: '03',
      title: 'Iterative Build & Bench Testing',
      description:
        'Write strict TypeScript or embedded C++, verify live signals on the breadboard or browser, and polish every transition to 60fps.',
    },
    {
      num: '04',
      title: 'Document & Ship Cleanly',
      description:
        'Deliver maintainable repositories, crisp engineering notes, and reliable deployments built to keep working long after handoff.',
    },
  ],
  work: [
    {
      id: 'hardware-teardowns-lab',
      slug: 'hardware-teardowns-lab',
      title: 'Hardware Teardowns Interactive Lab',
      year: '2026',
      tagline:
        'Five disassembled consumer electronics mapped down to core silicon, power rails, and plain-English engineering glossaries.',
      category: 'Hardware · Reverse Engineering',
      primaryCategory: 'Hardware',
      accent: '#2563EB',
      summary:
        'Hands-on hardware disassembly study spanning an LED TV SMPS & LED Driver Board, 4K LCD Timing Controller (T-Con), Dish TV Set-Top Box, Electric Hairdryer, and 2.4 GHz Controller Wireless Receiver—complete with component mapping and plain-language term definitions.',
      problem:
        'Consumer electronics hide critical safety isolation, high-voltage power conversion, and display timing silicon behind sealed enclosures, making board-level fault diagnosis intimidating for students.',
      architecture:
        'Disassembled five real household devices on the bench, photographed every PCB cleanly, mapped HOT vs COLD SMPS boundaries, 4K T-Con FFC ribbons, DVB-S2 RF tuners, and thermal cutoffs, and structured each board into annotated engineering notes.',
      outcome:
        'Produced a reusable five-device diagnostic archive explaining real-world power electronics, display timing controllers, and RF front-ends in plain language.',
      details: [
        'Mapped isolated HOT/COLD SMPS power stages, high-frequency MOSFET heatsinks, and constant-current LED backlight drivers.',
        'Documented the HF500QUB-F20 4K T-Con board including LVDS/V-by-One input, timing ASIC, PMIC bias rails, and dual TFT FFC ribbons.',
        'Captured Dish TV DVB-S2 tuner/demodulator silicon and electric hairdryer nichrome heating coil + thermal fuse safety circuits.',
      ],
      stack: ['SMPS Diagnostics', 'T-Con / LVDS', 'DVB-S2 RF', 'PCB Analysis', 'Documentation'],
      image: './assets/aistudio/WhatsApp_Image_2026-12-03_at_15.08.52_c6a75586.jpeg',
      imageAlt: 'Disassembled LED TV SMPS and LED backlight driver board showing HOT and COLD power zones',
      gallery: [
        {
          src: './assets/aistudio/WhatsApp_Image_2026-12-03_at_15.08.52_c6a75586.jpeg',
          label: 'LED TV SMPS & LED Backlight Driver (HOT / COLD Zones)',
        },
        {
          src: './assets/aistudio/WhatsApp_Image_2026-12-03_at_15.08.53_f67aee6c.jpeg',
          label: 'HF500QUB-F20 4K LCD Timing Controller (T-Con Board)',
        },
        {
          src: './assets/aistudio/WhatsApp_Image_2026-12-03_at_14.22.01__1__7d8d7359.jpeg',
          label: 'Dish TV DVB-S2 Satellite Receiver Mainboard',
        },
        {
          src: './assets/aistudio/WhatsApp_Image_2026-12-03_at_14.31.51__1__7645b1a3.jpeg',
          label: 'Electric Hairdryer Nichrome Heating Core & DC Motor',
        },
      ],
      link: 'https://github.com/aarizzzcodes',
      liveUrl: 'https://aarizzzcodes.github.io/nweb/',
    },
    {
      id: 'cnc-geometric-star',
      slug: 'cnc-geometric-star',
      title: 'CNC Wood-Carved Geometric Star',
      year: '2026',
      tagline:
        'Precision five-pointed wooden star fabricated from 2D vector CAM toolpaths with zero tear-out.',
      category: 'Fabrication · CNC Machining',
      primaryCategory: 'Fabrication',
      accent: '#D97706',
      summary:
        'Learned to set up, calibrate, and operate a CNC wood-carving router hands-on to fabricate a precision five-pointed wooden star with a centered through-hole.',
      problem:
        'Cutting acute inner and outer star vertices in solid timber easily causes wood-grain tear-out, burn marks, or dimensional drift when spindle feed rate and pass depth are poorly calibrated.',
      architecture:
        'Authored clean 2D vector CAM geometry, zeroed X/Y/Z work-coordinate datums on the router bed, clamped stock rigidly, and ran stepped multi-pass G-Code profiles for both the center bore and outer star perimeter.',
      outcome:
        'Delivered a sharp, symmetrical five-pointed wooden piece with smooth edge finish and zero tear-out directly off the CNC router.',
      details: [
        'Executed workpiece clamping, axis zeroing (X/Y/Z datum), and spindle feed-rate calibration prior to cutting.',
        'Configured 2D vector CAM toolpaths and stepped cut-depth passes in G-Code for sharp vertex geometry.',
        'Achieved clean outer contours and smooth timber edges without surface tear-out.',
      ],
      stack: ['CNC Wood Router', 'CAD/CAM Toolpaths', 'G-Code', 'Machine Calibration'],
      image: './assets/aistudio/photo_2_2026-11-30_00-54-57_204eace0.jpg',
      imageAlt: 'CNC wood-carved five-pointed star with center bore',
      link: 'https://github.com/aarizzzcodes',
    },
    {
      id: 'concentric-fidget',
      slug: 'concentric-fidget',
      title: '3D-Printed Concentric Gyro / Fidget',
      year: '2026',
      tagline:
        'Multi-ring print-in-place mechanical gyro tuned for smooth rotation straight off the print bed.',
      category: 'Fabrication · CAD & 3D Printing',
      primaryCategory: 'Fabrication',
      accent: '#0D9488',
      summary:
        'Learned how to operate and calibrate an FDM 3D printing machine hands-on and fabricated a multi-ring concentric print-in-place mechanical fidget requiring zero support material or post-print assembly.',
      problem:
        'Print-in-place concentric mechanisms fuse shut if radial clearances are too tight or wobble loosely if overhangs droop—requiring tight alignment between CAD tolerances and printer calibration.',
      architecture:
        'Modeled nested concentric rings with chamfered self-supporting pivot clearances in Fusion 360, tuned bed leveling, extrusion temperature, and layer height in PLA, and printed the complete assembly in a single run.',
      outcome:
        'Produced a fully articulated multi-ring fidget that spins freely right off the build plate with zero support removal or post-assembly.',
      details: [
        'Modeled concentric nested rings in Fusion 360 with tuned radial clearances and chamfered pivot geometry.',
        'Calibrated bed leveling, nozzle temperature, and layer tolerances in PLA to eliminate ring fusion.',
        'Verified smooth, low-friction independent rotation directly off the build plate.',
      ],
      stack: ['Fusion 360', 'FDM 3D Printing', 'PLA', 'Print-in-Place Tolerances'],
      image: './assets/aistudio/3d-fidget_01623c01.jpg',
      imageAlt: '3D-printed black concentric print-in-place ring fidget',
      link: 'https://github.com/aarizzzcodes',
    },
    {
      id: 'sensors-telemetry-suite',
      slug: 'sensors-telemetry-suite',
      title: '22-Sensor Microcontroller Telemetry Suite',
      year: '2025',
      tagline:
        'Physical computing workbench & driver suite spanning environmental, acoustic, optical, and Hall magnetic modules.',
      category: 'Embedded · IoT & Firmware',
      primaryCategory: 'Embedded',
      accent: '#4F46E5',
      summary:
        'Comprehensive microcontroller testbench integrating 22 distinct analog and digital sensors across Arduino UNO R4 Minima and ESP32 platforms—covering Ultrasonic HC-SR04, DHT11, BMP280, PIR Motion, Soil Moisture, Raindrop, Water Level, Capacitive Touch, IR obstacle, Tilt, and Linear Hall modules.',
      problem:
        'Working across dozens of heterogeneous analog, 1-Wire, I2C, and pulse-timing sensors quickly becomes error-prone without standardized wiring references, voltage rail discipline, and verified C++ driver code.',
      architecture:
        'Built repeatable breadboard circuits on Arduino UNO R4 Minima—including a DHT11 climate monitor, parallel-trace water-level detector, 4-module ultrasonic/IR/capacitive-touch/buzzer alarm rig, and dual-board raindrop weather station—paired with clean C++ readout drivers.',
      outcome:
        'Established a verified 22-sensor lab archive with real workbench photography, calibrated threshold triggers, and plug-and-play embedded drivers.',
      details: [
        'Authored modular C++ drivers across I2C, SPI, 1-Wire, ADC, and digital interrupt interfaces.',
        'Wired live Arduino UNO R4 Minima builds for climate telemetry, liquid depth sensing, proximity alarms, and rainfall detection.',
        'Photographed and documented real hardware pinouts, working principles, and serial telemetry calibration.',
      ],
      stack: ['Arduino UNO R4', 'ESP32', 'C++', 'I2C / SPI / 1-Wire', '22 Sensor Modules'],
      image: './media/sensors/ultrasonic.JPG',
      imageAlt: 'HC-SR04 Ultrasonic distance sensor photographed on Aariz hardware workbench',
      gallery: [
        { src: './media/sensors/ultrasonic.JPG', label: 'HC-SR04 Ultrasonic Distance Module' },
        { src: './media/sensors/temp hum.JPG', label: 'DHT11 Temperature & Humidity Sensor' },
        { src: './media/sensors/magnetuc hallineear.JPG', label: 'Linear Hall Magnetic Field Sensor' },
        { src: './media/sensors/soil moisture.JPG', label: 'Soil Moisture Hygrometer Probe' },
        { src: './media/sensors/ir.jpg', label: 'Infrared Obstacle Detection Module' },
        { src: './media/sensors/angle tilt.JPG', label: 'SW-520D Angle & Tilt Switch Module' },
      ],
      link: 'https://github.com/aarizzzcodes',
    },
    {
      id: 'pulseflow-analytics',
      slug: 'pulseflow-analytics',
      title: 'PulseFlow Analytics Dashboard',
      year: '2025',
      tagline:
        'Real-time WebSocket telemetry dashboard with composable visualization widgets and sub-100ms updates.',
      category: 'Web · React & TypeScript',
      primaryCategory: 'Web',
      accent: '#E11D48',
      summary:
        'High-contrast real-time metrics workspace designed to stream live telemetry events over WebSockets with customizable panels, zero-jank chart transitions, and modular React + TypeScript architecture.',
      problem:
        'High-frequency streaming dashboards often suffer from React re-render cascades, layout shift, and unreadable metric jitter under rapid WebSocket bursts.',
      architecture:
        'Engineered an event-batched WebSocket state layer in TypeScript with isolated memoized KPI tiles, tabular-numeral alignment, threshold alert states, and responsive CSS grid panels.',
      outcome:
        'Achieved smooth 60fps real-time updates with predictable sub-100ms UI latency and clean keyboard-first navigation.',
      details: [
        'Engineered an event-driven WebSocket state layer handling high-frequency metric streams without layout thrash.',
        'Designed composable KPI tiles, time-series graphs, and threshold alert indicators in TypeScript.',
        'Focused on crisp typographic hierarchy, responsive layouts, and keyboard-first navigation.',
      ],
      stack: ['React', 'TypeScript', 'Node.js', 'WebSockets', 'CSS Grid'],
      link: 'https://github.com/aarizzzcodes',
    },
    {
      id: 'neuralvision-aqua',
      slug: 'neuralvision-aqua',
      title: 'NeuralVision & Smart Aqua Sentinel',
      year: '2024',
      tagline:
        'High-throughput Python CV inference pipeline paired with automated ultrasonic IoT level monitoring.',
      category: 'Systems · Python & Vision',
      primaryCategory: 'Systems',
      accent: '#16A34A',
      summary:
        'Two sister systems bridging automated perception and control: a batched OpenCV + PyTorch FastAPI visual detection pipeline alongside an Arduino-driven ultrasonic liquid level sentinel with automated flow alerts.',
      problem:
        'Real-time perception pipelines and physical reservoir monitors both fail when blocking I/O stalls inference or noisy sensor readings trigger false shutoff alerts.',
      architecture:
        'Implemented asynchronous FastAPI frame batching for OpenCV/PyTorch inference alongside rolling-median ultrasonic distance filtering on Arduino with automated relay triggers and cloud telemetry logging.',
      outcome:
        'Delivered dependable low-latency detection and stable overflow protection with clean cross-stack telemetry schemas.',
      details: [
        'Implemented asynchronous FastAPI batching for low-latency OpenCV / PyTorch frame inference.',
        'Paired non-contact HC-SR04 ultrasonic measurements with automated alert relays and cloud logging.',
        'Built resilient error recovery and clean telemetry schemas across Python and embedded C++.',
      ],
      stack: ['Python', 'OpenCV', 'PyTorch', 'FastAPI', 'Arduino C++'],
      link: 'https://github.com/aarizzzcodes',
    },
  ],
  stack: [
    'TypeScript',
    'React',
    'Node.js',
    'Python',
    'C++',
    'ESP32 & Arduino',
    'PostgreSQL',
    'Fusion 360',
    'CNC G-Code',
    'FDM 3D Printing',
    'SMPS & T-Con Lab',
    'Alliance University',
  ],
  about: [
    "I'm Sheik Ali Aariz — a computer science and electronics enthusiast at Alliance University, Bengaluru who loves bridging clean software architecture with real, tangible hardware. Whether I'm building reactive TypeScript interfaces, calibrating an Arduino sensor rig, or tracing a switched-mode power supply on the bench, I care about clarity, precision, and maintainability.",
    'Over the last four years I have moved fluidly between full-stack web engineering, embedded C++ telemetry, reverse-engineering consumer electronics, and operating FDM 3D printers and CNC wood routers hands-on.',
    'Every system—digital or physical—begins with a single disciplined building block: one pixel, one pin, one clean commit.',
  ],
  timeline: [
    {
      period: '2026 — Present',
      title: 'B.Tech CS, AI & Hardware Systems Lab',
      organization: 'Alliance University · Bengaluru',
      summary:
        'Building multi-page React/TypeScript architectures, dissecting LED TV SMPS/T-Con & DVB-S2 electronics, and fabricating precision CAD/CNC parts.',
    },
    {
      period: '2024 — 2025',
      title: 'Embedded Telemetry & Full-Stack Prototyping',
      organization: 'Independent Engineering Workbench',
      summary:
        'Constructed a 22-sensor Arduino/ESP32 microcontroller testbench, WebSocket telemetry dashboards, and FastAPI computer-vision pipelines.',
    },
    {
      period: '2022 — 2024',
      title: 'Foundations in Computing & Circuit Theory',
      organization: 'Core CS & Electronics Track',
      summary:
        'Developed strong fundamentals in algorithms, modern web APIs, low-level C++ firmware, and analog/digital circuit diagnostics.',
    },
  ],
  labHighlights: [
    {
      label: 'Sensor Testbench',
      metric: '22 Modules',
      detail: 'Ultrasonic, DHT11, BMP280, Raindrop, Water Level, Touch, IR, Tilt & Hall sensors calibrated on Arduino UNO R4 & ESP32.',
    },
    {
      label: 'Hardware Teardowns',
      metric: '5 Devices',
      detail: 'Board-level documentation across LED TV SMPS, 4K LCD T-Con, Dish TV STB, Hairdryer, and 2.4 GHz RF hardware.',
    },
    {
      label: 'Digital Fabrication',
      metric: 'CAD + CNC',
      detail: 'Hands-on Fusion 360 print-in-place FDM 3D printing and G-Code CNC wood router calibration with zero tear-out.',
    },
  ],
  testimonials: [
    {
      id: 't1',
      quote:
        'Aariz translates messy hardware pinouts and power stages into crystal-clear interactive documentation anyone on the team can follow.',
      author: 'Hardware Lab Review',
      role: 'Alliance University · B.Tech Workbench',
    },
    {
      id: 't2',
      quote:
        'Clean TypeScript structure, zero layout jank, and real attention to tactile micro-interactions across desktop and mobile.',
      author: 'Frontend Architecture Note',
      role: 'PulseFlow Telemetry Sprint',
    },
    {
      id: 't3',
      quote:
        'From calibrating radial clearances on a print-in-place gyro to dialing in CNC wood router feed rates—he actually learns the machine.',
      author: 'Maker Lab Observation',
      role: 'CAD & Digital Fabrication Studio',
    },
    {
      id: 't4',
      quote:
        'Integrating 22 distinct analog and digital sensors under a single clean driver workflow showed serious embedded discipline.',
      author: 'Embedded Systems Critique',
      role: 'IoT Telemetry Workbench',
    },
    {
      id: 't5',
      quote:
        'Rare blend of someone who can debug a React render tree in the morning and trace an LCD T-Con ribbon in the afternoon.',
      author: 'Peer Engineering Feedback',
      role: 'Full-Stack & Electronics Track',
    },
  ],
};

export function loadPortfolioData(): PortfolioData {
  if (typeof window === 'undefined') return DEFAULT_PORTFOLIO_DATA;
  try {
    const raw = localStorage.getItem(PORTFOLIO_STORAGE_KEY);
    if (!raw) return DEFAULT_PORTFOLIO_DATA;
    const parsed = JSON.parse(raw) as Partial<PortfolioData>;
    return {
      ...DEFAULT_PORTFOLIO_DATA,
      ...parsed,
      socials: Array.isArray(parsed.socials) ? parsed.socials : DEFAULT_PORTFOLIO_DATA.socials,
      services: Array.isArray(parsed.services) ? parsed.services : DEFAULT_PORTFOLIO_DATA.services,
      workflow: Array.isArray(parsed.workflow) ? parsed.workflow : DEFAULT_PORTFOLIO_DATA.workflow,
      work: Array.isArray(parsed.work) ? parsed.work : DEFAULT_PORTFOLIO_DATA.work,
      stack: Array.isArray(parsed.stack) ? parsed.stack : DEFAULT_PORTFOLIO_DATA.stack,
      about: Array.isArray(parsed.about) ? parsed.about : DEFAULT_PORTFOLIO_DATA.about,
      timeline: Array.isArray(parsed.timeline) ? parsed.timeline : DEFAULT_PORTFOLIO_DATA.timeline,
      labHighlights: Array.isArray(parsed.labHighlights)
        ? parsed.labHighlights
        : DEFAULT_PORTFOLIO_DATA.labHighlights,
      testimonials: Array.isArray(parsed.testimonials)
        ? parsed.testimonials
        : DEFAULT_PORTFOLIO_DATA.testimonials,
    };
  } catch {
    return DEFAULT_PORTFOLIO_DATA;
  }
}

export function savePortfolioData(data: PortfolioData): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(PORTFOLIO_STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadAdminPin(): string {
  if (typeof window === 'undefined') return DEFAULT_ADMIN_PIN;
  try {
    return localStorage.getItem(ADMIN_PIN_STORAGE_KEY) || DEFAULT_ADMIN_PIN;
  } catch {
    return DEFAULT_ADMIN_PIN;
  }
}

export function saveAdminPin(pin: string): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(ADMIN_PIN_STORAGE_KEY, pin);
  } catch {
    // Ignore storage errors
  }
}

export function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getLast7DayKeys(): string[] {
  const keys: string[] = [];
  const today = new Date();
  for (let i = 6; i >= 0; i--) {
    const dt = new Date(today);
    dt.setDate(today.getDate() - i);
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, '0');
    const d = String(dt.getDate()).padStart(2, '0');
    keys.push(`${y}-${m}-${d}`);
  }
  return keys;
}

export function loadAnalytics(): AnalyticsStore {
  const fallback: AnalyticsStore = {
    totalViews: 0,
    uniqueSessions: 0,
    routeCounts: {},
    dailyCounts: {},
    webhookUrl: '',
  };
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = localStorage.getItem(ANALYTICS_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<AnalyticsStore>;
    return {
      totalViews: typeof parsed.totalViews === 'number' ? parsed.totalViews : 0,
      uniqueSessions: typeof parsed.uniqueSessions === 'number' ? parsed.uniqueSessions : 0,
      routeCounts:
        parsed.routeCounts && typeof parsed.routeCounts === 'object' ? parsed.routeCounts : {},
      dailyCounts:
        parsed.dailyCounts && typeof parsed.dailyCounts === 'object' ? parsed.dailyCounts : {},
      webhookUrl: typeof parsed.webhookUrl === 'string' ? parsed.webhookUrl : '',
    };
  } catch {
    return fallback;
  }
}

export function saveAnalytics(store: AnalyticsStore): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(ANALYTICS_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage errors
  }
}

export function recordPageVisit(routePath: string): AnalyticsStore {
  const store = loadAnalytics();
  const normalized = routePath || '/';
  const today = getTodayKey();

  let isNewSession = false;
  try {
    if (!sessionStorage.getItem(SESSION_STORAGE_KEY)) {
      sessionStorage.setItem(SESSION_STORAGE_KEY, '1');
      isNewSession = true;
    }
  } catch {
    isNewSession = false;
  }

  const next: AnalyticsStore = {
    ...store,
    totalViews: store.totalViews + 1,
    uniqueSessions: store.uniqueSessions + (isNewSession ? 1 : 0),
    routeCounts: {
      ...store.routeCounts,
      [normalized]: (store.routeCounts[normalized] || 0) + 1,
    },
    dailyCounts: {
      ...store.dailyCounts,
      [today]: (store.dailyCounts[today] || 0) + 1,
    },
  };

  saveAnalytics(next);

  // Optional user-configured visitor counter / webhook ping (fire-and-forget)
  if (next.webhookUrl && next.webhookUrl.startsWith('https://')) {
    try {
      fetch(next.webhookUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          route: normalized,
          timestamp: new Date().toISOString(),
        }),
      }).catch(() => {});
    } catch {
      // Ignore network errors
    }
  }

  return next;
}
