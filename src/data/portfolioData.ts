import {
  ProjectCaseStudy,
  ServiceItem,
  MarqueeCardItem,
  TimelineEntry,
} from '../types';

export const PROFILE = {
  brandName: 'Aariz',
  fullName: 'Sheik Ali Aariz',
  role: 'Full-Stack Systems & Hardware Engineer',
  location: 'Bengaluru, India',
  email: 'asheikQBTECH26@stu.alliance.edu.in',
  githubUrl: 'https://github.com/aarizzzcodes',
  githubHandle: '@aarizzzcodes',
  linkedinUrl:
    'https://www.linkedin.com/in/sheik-ali-aariz-315261353?utm_source=share_via&utm_content=profile&utm_medium=member_ios',
  eyebrow: 'It starts with a pixel — Software, IoT & Hardware',
  heroLines: ['Building interfaces', 'and real-world', 'hardware systems.'],
  heroSubheadline:
    "I'm Sheik Ali Aariz — a computer science & electronics builder crafting crisp web architectures, 22-sensor microcontroller rigs, CNC/3D-printed prototypes, and circuit teardowns.",
  startYear: 2022,
  endYear: 2026,
  portraitImage: './assets/aistudio/WhatsApp_Image_2026-12-03_at_14.22.01__1__7d8d7359.jpeg',
  portraitAlt: 'Sheik Ali Aariz inspecting a disassembled Dish TV satellite receiver PCB on the workbench',
  bioParagraphs: [
    "I'm a computer science and electronics enthusiast who loves bridging clean software architecture with real, tangible hardware. Whether I'm building reactive TypeScript interfaces, calibrating an Arduino sensor rig, or tracing a switched-mode power supply on the bench, I care about clarity, precision, and maintainability.",
    'Over the last four years I have moved fluidly between web engineering, embedded C++ telemetry, reverse-engineering consumer electronics, and operating FDM 3D printers and CNC wood routers hands-on.',
    'Every system—digital or physical—begins with a single disciplined building block: one pixel, one pin, one clean commit.',
  ],
};

export const PROJECTS_DATA: ProjectCaseStudy[] = [
  {
    id: 'hardware-teardowns-lab',
    index: '01',
    title: 'Hardware Teardowns Interactive Lab',
    year: '2026',
    tagline: 'Five disassembled consumer electronics mapped down to core silicon, power rails, and plain-English engineering glossaries.',
    categories: ['Reverse Engineering', 'Electronics'],
    summary:
      'Hands-on hardware disassembly study spanning an LED TV SMPS & LED Driver Board, 4K LCD Timing Controller (T-Con), Dish TV Set-Top Box, Electric Hairdryer, and 2.4 GHz Controller Wireless Receiver—complete with interactive component hotspots and plain-language term definitions.',
    details: [
      'Mapped isolated HOT/COLD SMPS power stages, high-frequency MOSFET heatsinks, and constant-current LED backlight drivers.',
      'Documented the HF500QUB-F20 4K T-Con board including LVDS/V-by-One input, timing ASIC, PMIC bias rails, and dual TFT FFC ribbons.',
      'Built interactive SVG leader-line overlays and plain-English engineering term explainers for each device.',
    ],
    stack: ['SMPS Diagnostics', 'T-Con / LVDS', 'DVB-S2 RF', 'PCB Analysis', 'Interactive SVG'],
    image: './assets/aistudio/WhatsApp_Image_2026-12-03_at_15.08.52_c6a75586.jpeg',
    imageAlt: 'Disassembled LED TV SMPS and LED backlight driver board showing HOT and COLD power zones',
    visualType: 'photo',
    interactiveMode: 'teardowns',
  },
  {
    id: 'cnc-geometric-star',
    index: '02',
    title: 'CNC Wood-Carved Geometric Star',
    year: '2026',
    tagline: 'Precision five-pointed wooden star fabricated from 2D vector CAM toolpaths with zero tear-out.',
    categories: ['CNC Machining', 'Fabrication'],
    summary:
      'Learned to set up, calibrate, and operate a CNC wood-carving router hands-on to fabricate a precision five-pointed wooden star with a centered through-hole.',
    details: [
      'Executed workpiece clamping, axis zeroing (X/Y/Z datum), and spindle feed-rate calibration prior to cutting.',
      'Configured 2D vector CAM toolpaths and stepped cut-depth passes in G-Code for sharp vertex geometry.',
      'Achieved clean outer contours and smooth timber edges without surface tear-out.',
    ],
    stack: ['CNC Wood Router', 'CAD/CAM Toolpaths', 'G-Code', 'Machine Calibration'],
    image: './assets/aistudio/photo_2_2026-11-30_00-54-57_204eace0.jpg',
    imageAlt: 'CNC wood-carved five-pointed star with center bore',
    visualType: 'photo',
  },
  {
    id: 'concentric-fidget',
    index: '03',
    title: '3D-Printed Concentric Gyro / Fidget',
    year: '2026',
    tagline: 'Multi-ring print-in-place mechanical gyro tuned for smooth rotation straight off the print bed.',
    categories: ['CAD', '3D Printing'],
    summary:
      'Learned how to operate and calibrate an FDM 3D printing machine hands-on and fabricated a multi-ring concentric print-in-place mechanical fidget requiring zero support material or post-print assembly.',
    details: [
      'Modeled concentric nested rings in Fusion 360 with tuned radial clearances and chamfered pivot geometry.',
      'Calibrated bed leveling, nozzle temperature, and layer tolerances in PLA to eliminate ring fusion.',
      'Verified smooth, low-friction independent rotation directly off the build plate.',
    ],
    stack: ['Fusion 360', 'FDM 3D Printing', 'PLA', 'Print-in-Place Tolerances'],
    image: './assets/aistudio/3d-fidget_01623c01.jpg',
    imageAlt: '3D-printed black concentric print-in-place ring fidget',
    visualType: 'photo',
  },
  {
    id: 'sensors-telemetry-suite',
    index: '04',
    title: '22-Sensor Microcontroller Telemetry Suite',
    year: '2025',
    tagline: 'Physical computing workbench & driver suite spanning environmental, acoustic, optical, and Hall magnetic modules.',
    categories: ['IoT & Embedded', 'Firmware'],
    summary:
      'Comprehensive microcontroller testbench integrating 22 distinct analog and digital sensors across Arduino and ESP32 platforms—covering Ultrasonic HC-SR04, DHT11, BMP280, PIR Motion, Soil Moisture, IR obstacle, Tilt, and Linear Hall magnetic modules.',
    details: [
      'Authored modular C++ drivers across I2C, SPI, 1-Wire, ADC, and digital interrupt interfaces.',
      'Photographed and documented real hardware pinouts, working principles, and live serial telemetry calibration.',
      'Built automated threshold triggers for climate monitoring, liquid-level sensing, and motion detection.',
    ],
    stack: ['Arduino', 'ESP32', 'C++', 'I2C / SPI / 1-Wire', '22 Sensor Modules'],
    image: './media/sensors/ultrasonic.JPG',
    imageAlt: 'HC-SR04 Ultrasonic distance sensor photographed on Aariz hardware workbench',
    visualType: 'photo',
    interactiveMode: 'sensors',
    githubUrl: 'https://github.com/aarizzzcodes',
    gallery: [
      { src: './media/sensors/ultrasonic.JPG', label: 'HC-SR04 Ultrasonic Distance Module' },
      { src: './media/sensors/temp hum.JPG', label: 'DHT11 Temperature & Humidity Sensor' },
      { src: './media/sensors/magnetuc hallineear.JPG', label: 'Linear Hall Magnetic Field Sensor' },
      { src: './media/sensors/soil moisture.JPG', label: 'Capacitive / Resistive Soil Moisture Probe' },
      { src: './media/sensors/ir.jpg', label: 'Infrared Obstacle Detection Module' },
      { src: './media/sensors/angle tilt.JPG', label: 'SW-520D Angle & Tilt Switch Module' },
    ],
  },
  {
    id: 'pulseflow-analytics',
    index: '05',
    title: 'PulseFlow Analytics Dashboard',
    year: '2025',
    tagline: 'Real-time WebSocket telemetry dashboard with composable visualization widgets and sub-100ms updates.',
    categories: ['Web Architecture', 'React & TS'],
    summary:
      'High-contrast real-time metrics workspace designed to stream live telemetry events over WebSockets with customizable panels, zero-jank chart transitions, and modular React + TypeScript architecture.',
    details: [
      'Engineered an event-driven WebSocket state layer handling high-frequency metric streams without layout thrash.',
      'Designed composable KPI tiles, time-series graphs, and threshold alert indicators in TypeScript.',
      'Focused on crisp typographic hierarchy, responsive layouts, and keyboard-first navigation.',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'WebSockets', 'Tailwind CSS'],
    visualType: 'dashboard',
    githubUrl: 'https://github.com/aarizzzcodes',
  },
  {
    id: 'neuralvision-aqua',
    index: '06',
    title: 'NeuralVision & Smart Aqua Sentinel',
    year: '2024',
    tagline: 'High-throughput Python CV inference pipeline paired with automated ultrasonic IoT level monitoring.',
    categories: ['Systems & Python', 'Computer Vision'],
    summary:
      'Two sister systems bridging automated perception and control: a batched OpenCV + PyTorch FastAPI visual detection pipeline alongside an Arduino-driven ultrasonic liquid level sentinel with automated flow alerts.',
    details: [
      'Implemented asynchronous FastAPI batching for low-latency OpenCV / PyTorch frame inference.',
      'Paired non-contact HC-SR04 ultrasonic measurements with automated alert relays and cloud logging.',
      'Built resilient error recovery and clean telemetry schemas across Python and embedded C++.',
    ],
    stack: ['Python', 'OpenCV', 'PyTorch', 'FastAPI', 'Arduino C++'],
    visualType: 'pipeline',
    githubUrl: 'https://github.com/aarizzzcodes',
  },
];

export const TECH_AND_PLATFORMS = [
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
];

export const TIMELINE_DATA: TimelineEntry[] = [
  {
    period: '2026 — Present',
    title: 'Systems, Web Architecture & Hardware Reverse Engineering',
    summary:
      'Building modular full-stack web applications, dissecting TV SMPS/T-Con & DTH electronics, and fabricating CAD/CNC prototypes.',
  },
  {
    period: '2024 — 2025',
    title: 'IoT Telemetry & Open-Source Engineering',
    summary:
      'Constructed a 22-sensor microcontroller testbench, real-time dashboards, and Python computer-vision pipelines.',
  },
  {
    period: '2022 — 2024',
    title: 'Foundations in Computing & Embedded Electronics',
    summary:
      'Built strong fundamentals in data structures, modern web APIs, circuit theory, and low-level C++ firmware.',
  },
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'web-engineering',
    number: '01',
    title: 'Full-Stack Web Engineering',
    shortTag: 'React · TypeScript · Node.js',
    description:
      'Editorial-grade frontend interfaces and resilient backend APIs built for speed, accessibility, and clean long-term maintainability.',
    deliverables: ['Design Systems & Motion UI', 'React / TypeScript SPAs', 'REST & WebSocket APIs', 'PostgreSQL & MongoDB'],
  },
  {
    id: 'iot-telemetry',
    number: '02',
    title: 'IoT & Embedded Sensor Systems',
    shortTag: 'ESP32 · Arduino · C++',
    description:
      'End-to-end physical computing rigs connecting environmental, ultrasonic, optical, and magnetic sensors to live cloud dashboards.',
    deliverables: ['Microcontroller Firmware', 'I2C / SPI / 1-Wire Drivers', 'Real-Time Telemetry UI', 'Automated Alert Logic'],
  },
  {
    id: 'hardware-teardowns',
    number: '03',
    title: 'Hardware Reverse Engineering & Diagnostics',
    shortTag: 'SMPS · T-Con · RF / PCB',
    description:
      'Systematic bench disassembly, circuit tracing, and clear technical documentation across power supplies, display boards, and RF modules.',
    deliverables: ['Board-Level Component Mapping', 'HOT/COLD Power Stage Analysis', 'Diagnostic Fault Guides', 'Visual Documentation'],
  },
  {
    id: 'cad-fabrication',
    number: '04',
    title: 'Rapid Prototyping, CAD & CNC Fabrication',
    shortTag: 'Fusion 360 · FDM · CNC',
    description:
      'Hands-on digital fabrication from parametric 3D modeling to tolerance-tuned print-in-place parts and G-Code CNC router cuts.',
    deliverables: ['Parametric CAD Modeling', 'Print-in-Place Tolerances', '2D/3D CAM Toolpaths', 'Router & Printer Calibration'],
  },
];

export const MARQUEE_ITEMS: MarqueeCardItem[] = [
  {
    id: 'm1',
    quote: 'Aariz translates messy hardware pinouts and power stages into crystal-clear interactive documentation anyone on the team can follow.',
    author: 'Hardware Lab Review',
    role: 'Alliance University · B.Tech Workbench',
    metric: '5 Devices Mapped',
  },
  {
    id: 'm2',
    quote: 'Clean TypeScript structure, zero layout jank, and real attention to tactile micro-interactions across desktop and mobile.',
    author: 'Frontend Architecture Note',
    role: 'PulseFlow Telemetry Sprint',
    metric: '60fps Motion',
  },
  {
    id: 'm3',
    quote: 'From calibrating radial clearances on a print-in-place gyro to dialing in CNC wood router feed rates—he actually learns the machine.',
    author: 'Maker Lab Observation',
    role: 'CAD & Digital Fabrication Studio',
    metric: 'Zero Supports',
  },
  {
    id: 'm4',
    quote: 'Integrating 22 distinct analog and digital sensors under a single clean driver workflow showed serious embedded discipline.',
    author: 'Embedded Systems Critique',
    role: 'IoT Telemetry Workbench',
    metric: '22 Sensors Live',
  },
  {
    id: 'm5',
    quote: 'Rare blend of someone who can debug a React render tree in the morning and trace an LCD T-Con ribbon in the afternoon.',
    author: 'Peer Engineering Feedback',
    role: 'Full-Stack & Electronics Track',
    metric: 'Full-Stack + HW',
  },
];
