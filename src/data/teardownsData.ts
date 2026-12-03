export type CalloutHAlign = 'left' | 'right' | 'center';
export type CalloutVAlign = 'top' | 'bottom' | 'center';

export interface TeardownPin {
  id: string;
  index: number;
  name: string;
  role: string;
  /** Exact pin position on the natural image in percentage (0–100) */
  x: number;
  y: number;
  /** Anchor coordinate where the SVG leader line meets the HUD callout (0–100) */
  labelX: number;
  labelY: number;
  /** Controls which direction the callout extends from (labelX, labelY) so it stays inside the frame */
  hAlign: CalloutHAlign;
  vAlign: CalloutVAlign;
}

export interface TeardownTerm {
  term: string;
  definition: string;
}

export interface TeardownItem {
  id: string;
  deviceName: string;
  category: string;
  subtitle: string;
  diagnosticNote?: string;
  image: string;
  imageAlt: string;
  naturalWidth: number;
  naturalHeight: number;
  pins: TeardownPin[];
  glossary: TeardownTerm[];
}

export const HARDWARE_TEARDOWNS: TeardownItem[] = [
  {
    id: 'led-tv-smps',
    deviceName: 'LED TV — SMPS & LED Driver Board',
    category: 'LED Television · Power Electronics',
    subtitle:
      'Dual-zone switched-mode power supply clearly segregated into HOT (high-voltage AC input & filtering) and COLD (stepped-down 12V/5V DC & constant-current LED backlight booster) zones.',
    diagnosticNote:
      'Primary diagnostic board when troubleshooting no standby power, backlight flicker, or "sound with no picture" TV faults.',
    image: './assets/aistudio/WhatsApp_Image_2026-12-03_at_15.08.52_c6a75586.jpeg',
    imageAlt:
      'LED Television Switched-Mode Power Supply (SMPS) and LED backlight driver board showing HOT/COLD zones, EMI chokes, bulk capacitors, MOSFET heatsink, isolation transformer, and DC output connectors',
    naturalWidth: 1600,
    naturalHeight: 716,
    pins: [
      {
        id: 'tv-emi-filter',
        index: 1,
        name: 'AC Input & EMI Choke Filter',
        role: 'Filters electrical noise and voltage surges from the 100V–240V AC wall supply before rectification.',
        x: 62.0,
        y: 48.2,
        labelX: 95.5,
        labelY: 22.0,
        hAlign: 'right',
        vAlign: 'center',
      },
      {
        id: 'tv-bulk-caps',
        index: 2,
        name: 'HOT-Zone Bulk Capacitors',
        role: 'Smooth rectified high-voltage AC into a steady ~320V DC reservoir for the primary switching stage.',
        x: 61.2,
        y: 76.0,
        labelX: 95.5,
        labelY: 82.0,
        hAlign: 'right',
        vAlign: 'center',
      },
      {
        id: 'tv-mosfet-heatsink',
        index: 3,
        name: 'Switching MOSFET & Heatsink',
        role: 'Rapidly chops high-voltage DC at tens of kilohertz while the finned aluminum sink dissipates heat.',
        x: 50.6,
        y: 55.0,
        labelX: 50.0,
        labelY: 13.5,
        hAlign: 'center',
        vAlign: 'top',
      },
      {
        id: 'tv-transformer',
        index: 4,
        name: 'Isolation Switching Transformer',
        role: 'Steps high-frequency primary pulses down to safe low voltages while galvanically isolating HOT from COLD.',
        x: 41.8,
        y: 34.5,
        labelX: 4.5,
        labelY: 22.0,
        hAlign: 'left',
        vAlign: 'center',
      },
      {
        id: 'tv-cold-led-driver',
        index: 5,
        name: 'COLD DC Out & LED Backlight Driver',
        role: 'Delivers regulated 12V/5V DC to the mainboard and drives constant current to the screen LED backlight strips.',
        x: 32.5,
        y: 73.5,
        labelX: 4.5,
        labelY: 82.0,
        hAlign: 'left',
        vAlign: 'center',
      },
    ],
    glossary: [
      {
        term: 'SMPS (Switched-Mode Power Supply)',
        definition:
          'A high-efficiency power supply that switches transistors on and off thousands of times per second to convert wall AC power into regulated DC with minimal heat and weight.',
      },
      {
        term: 'HOT vs. COLD Zones',
        definition:
          'The HOT side connects directly to dangerous mains AC voltage; the COLD side is electrically isolated by the transformer so low-voltage TV circuits are safe.',
      },
      {
        term: 'EMI Choke Filter',
        definition:
          'A copper-wound magnetic coil that blocks high-frequency electromagnetic interference (EMI) from leaking back into your home wiring or entering the TV.',
      },
      {
        term: 'MOSFET (Power Transistor)',
        definition:
          'A fast electronic switch capable of toggling high voltages tens of thousands of times per second to feed energy pulses into the transformer.',
      },
      {
        term: 'LED Backlight Driver',
        definition:
          'A dedicated boost regulator circuit that supplies a steady, controlled current to illuminate the LED strips behind the LCD panel without flickering.',
      },
    ],
  },
  {
    id: 'lcd-tcon-board',
    deviceName: 'LCD Display Timing Controller (T-Con)',
    category: '4K / UHD Display Panel · HF500QUB-F20',
    subtitle:
      'Precision digital timing board (Model HF500QUB-F20) mounted between the TV mainboard cable and TFT glass panel to coordinate exact row, column, and color pixel updates.',
    diagnosticNote:
      'Key failure point when diagnosing vertical/horizontal lines, distorted or solarized colors, or negative-image screen artifacts.',
    image: './assets/aistudio/WhatsApp_Image_2026-12-03_at_15.08.53_f67aee6c.jpeg',
    imageAlt:
      'LCD Display Timing Controller Board (T-Con) Model HF500QUB-F20 showing top mainboard ribbon input, T-Con ASIC chip, PMIC power inductor, level shifter IC, and dual bottom FFC panel ribbon outputs',
    naturalWidth: 1600,
    naturalHeight: 742,
    pins: [
      {
        id: 'tcon-input',
        index: 1,
        name: 'LVDS / V-by-One Video Input',
        role: 'Receives high-speed serialized video frames and clock data over a shielded flat ribbon from the TV mainboard.',
        x: 51.2,
        y: 28.5,
        labelX: 50.0,
        labelY: 10.5,
        hAlign: 'center',
        vAlign: 'top',
      },
      {
        id: 'tcon-asic',
        index: 2,
        name: 'Timing Controller (T-Con) ASIC',
        role: 'Decodes incoming video streams and generates microsecond-accurate row and column pixel scan pulses.',
        x: 67.2,
        y: 52.0,
        labelX: 95.5,
        labelY: 72.0,
        hAlign: 'right',
        vAlign: 'center',
      },
      {
        id: 'tcon-pmic',
        index: 3,
        name: 'Panel PMIC & 100µH Power Inductor',
        role: 'Converts 12V input into specialized LCD bias rails (AVDD, VGH, VGL, VCOM) needed to polarize liquid crystals.',
        x: 80.0,
        y: 33.5,
        labelX: 95.5,
        labelY: 22.0,
        hAlign: 'right',
        vAlign: 'center',
      },
      {
        id: 'tcon-level-shifter',
        index: 4,
        name: 'Level Shifter & Gamma IC',
        role: 'Steps low-voltage timing signals up to gate-driver voltages and calibrates accurate panel brightness/color curves.',
        x: 35.2,
        y: 51.5,
        labelX: 4.5,
        labelY: 26.0,
        hAlign: 'left',
        vAlign: 'center',
      },
      {
        id: 'tcon-ffc-out',
        index: 5,
        name: 'Dual TFT Panel FFC Outputs',
        role: 'Split-screen ZIF ribbon ports carrying synchronized pixel drive lines to the left and right halves of the LCD glass.',
        x: 38.5,
        y: 84.5,
        labelX: 4.5,
        labelY: 78.0,
        hAlign: 'left',
        vAlign: 'center',
      },
    ],
    glossary: [
      {
        term: 'T-Con (Timing Controller)',
        definition:
          'The "conductor" board of an LCD screen—it tells every single row and column of pixels the exact microsecond to switch on and which color shade to display.',
      },
      {
        term: 'LVDS / V-by-One',
        definition:
          'High-speed, low-noise differential signaling standards used to transmit massive 4K/UHD video data from the TV mainboard to the T-Con over a thin ribbon cable.',
      },
      {
        term: 'ASIC (Application-Specific IC)',
        definition:
          'A custom-engineered microchip designed specifically for one job—here, real-time display timing synchronization and pixel frame buffering.',
      },
      {
        term: 'PMIC & Bias Rails (VGH / VGL / AVDD)',
        definition:
          'Power Management IC that generates positive high (VGH), negative low (VGL), and analog (AVDD) voltages required to twist liquid crystal molecules.',
      },
      {
        term: 'FFC / ZIF Connector',
        definition:
          'Flexible Flat Cable locked into a Zero-Insertion-Force latch connector, carrying dozens of parallel microscopic traces into the TFT glass panel.',
      },
      {
        term: 'Gamma & Level Shifter',
        definition:
          'Adjusts voltage steps so colors look natural to human eyes (gamma) and amplifies logic pulses to switch the panel’s thin-film transistors.',
      },
    ],
  },
  {
    id: 'dish-tv-stb',
    deviceName: 'Dish TV Set-Top Box',
    category: 'Satellite Broadcast & Digital Video',
    subtitle:
      'Compact DTH satellite receiver motherboard integrating a shielded RF tuner, central MPEG/DVB-S2 decoder SoC, conditional access smart-card slot, and AV output stage.',
    image: './assets/aistudio/WhatsApp_Image_2026-12-03_at_14.22.01__1__7d8d7359.jpeg',
    imageAlt:
      'Disassembled Dish TV satellite set-top box PCB showing DVB-S2 decoder SoC, shielded RF tuner with coaxial LNB F-connector, RCA AV jacks, smart card reader slot, and IR receiver LED',
    naturalWidth: 2276,
    naturalHeight: 1114,
    pins: [
      {
        id: 'stb-soc',
        index: 1,
        name: 'DVB-S2 Main Decoder SoC',
        role: 'Demodulates compressed satellite MPEG/H.264 video & audio streams and runs the on-screen TV guide interface.',
        x: 48.8,
        y: 59.8,
        labelX: 50.0,
        labelY: 13.0,
        hAlign: 'center',
        vAlign: 'top',
      },
      {
        id: 'stb-tuner',
        index: 2,
        name: 'RF Satellite Tuner & LNB Connector',
        role: 'Receives coaxial dish signals inside a metal EMI shield can and tunes into the selected transponder frequency.',
        x: 60.2,
        y: 65.5,
        labelX: 95.5,
        labelY: 82.0,
        hAlign: 'right',
        vAlign: 'center',
      },
      {
        id: 'stb-av-io',
        index: 3,
        name: 'RCA Composite AV & I/O Bank',
        role: 'Outputs decoded analog video and stereo audio signals alongside USB service/media connectivity.',
        x: 56.6,
        y: 46.2,
        labelX: 95.5,
        labelY: 32.0,
        hAlign: 'right',
        vAlign: 'center',
      },
      {
        id: 'stb-smartcard',
        index: 4,
        name: 'Conditional Access Smart Card Slot',
        role: 'Reads the subscriber viewing card’s encryption keys to authorize and descramble paid DTH TV channels.',
        x: 49.5,
        y: 71.2,
        labelX: 4.5,
        labelY: 84.0,
        hAlign: 'left',
        vAlign: 'center',
      },
      {
        id: 'stb-ir-led',
        index: 5,
        name: 'Front-Panel IR Sensor & Status LED',
        role: 'Captures infrared pulses from the handheld remote control and indicates standby/active power states.',
        x: 36.3,
        y: 58.8,
        labelX: 4.5,
        labelY: 36.0,
        hAlign: 'left',
        vAlign: 'center',
      },
    ],
    glossary: [
      {
        term: 'DVB-S2 (Digital Video Broadcasting – Satellite 2)',
        definition:
          'The digital broadcast standard used by satellite dishes to pack dozens of HD channels efficiently over microwave links from orbiting satellites.',
      },
      {
        term: 'SoC (System on a Chip)',
        definition:
          'A single main processor chip that combines the CPU, video decoder, audio processor, and graphics engine needed to run the set-top box.',
      },
      {
        term: 'LNB & F-Connector',
        definition:
          'The threaded coaxial port connecting to the dish’s Low-Noise Block downconverter (LNB), which amplifies faint satellite signals and shifts them to lower frequencies.',
      },
      {
        term: 'Conditional Access (Smart Card)',
        definition:
          'A hardware security system that verifies your subscription card and supplies live decryption keys so only authorized channels play.',
      },
      {
        term: 'RCA Composite AV',
        definition:
          'Standard round color-coded jacks (Yellow video, Red/White stereo audio) that carry decoded analog picture and sound to a television.',
      },
      {
        term: 'IR (Infrared) Sensor',
        definition:
          'A photodiode tuned to invisible infrared light that decodes rapid light-blink patterns sent by your TV remote control.',
      },
    ],
  },
  {
    id: 'hairdryer',
    deviceName: 'Electric Hairdryer',
    category: 'Electro-Thermal Appliance',
    subtitle:
      'Classic forced-convection thermal blower pairing a coiled nichrome resistance heater on a mica frame with a compact DC motor, axial fan impeller, and multi-mode switch.',
    image: './assets/aistudio/WhatsApp_Image_2026-12-03_at_14.31.51__1__7645b1a3.jpeg',
    imageAlt:
      'Disassembled electric hairdryer showing yellow barrel with mica heat liner, coiled nichrome heating wire on mica frame, DC blower motor, orange axial fan impeller, and rocker switch',
    naturalWidth: 2083,
    naturalHeight: 1648,
    pins: [
      {
        id: 'hd-nichrome',
        index: 1,
        name: 'Coiled Nichrome Heating Element',
        role: 'High-resistance nickel-chromium wire wound on a cross-shaped mica core that glows hot via Joule heating.',
        x: 55.5,
        y: 56.2,
        labelX: 50.0,
        labelY: 13.0,
        hAlign: 'center',
        vAlign: 'top',
      },
      {
        id: 'hd-barrel-mica',
        index: 2,
        name: 'Insulated Nozzle Barrel & Mica Liner',
        role: 'Heat-resistant mica sheet lines the outer barrel to shield the plastic shell from intense radiant heat.',
        x: 33.8,
        y: 63.5,
        labelX: 4.5,
        labelY: 30.0,
        hAlign: 'left',
        vAlign: 'center',
      },
      {
        id: 'hd-motor',
        index: 3,
        name: 'DC Blower Motor Housing',
        role: 'Spins the fan shaft continuously; powered via a tapped section of the heater coil and rectifier diodes.',
        x: 61.5,
        y: 69.5,
        labelX: 95.5,
        labelY: 30.0,
        hAlign: 'right',
        vAlign: 'center',
      },
      {
        id: 'hd-impeller',
        index: 4,
        name: 'Axial Fan Impeller',
        role: 'Angled orange blades pull cool ambient air through the intake grille and force it evenly over the hot coils.',
        x: 64.5,
        y: 77.5,
        labelX: 4.5,
        labelY: 84.0,
        hAlign: 'left',
        vAlign: 'center',
      },
      {
        id: 'hd-switch',
        index: 5,
        name: 'Heat & Speed Rocker Switch',
        role: 'Routes AC mains through either a half-wave diode (low heat/speed) or full-wave connection (high power).',
        x: 72.0,
        y: 65.0,
        labelX: 95.5,
        labelY: 84.0,
        hAlign: 'right',
        vAlign: 'center',
      },
    ],
    glossary: [
      {
        term: 'Nichrome Wire',
        definition:
          'An alloy of nickel and chromium with high electrical resistance that heats up rapidly when current flows through it without oxidizing or melting.',
      },
      {
        term: 'Joule Heating',
        definition:
          'The physical process where electrical energy passing through a resistive conductor converts directly into thermal energy (heat = I²R).',
      },
      {
        term: 'Mica Insulator',
        definition:
          'A naturally layered mineral sheet that withstands extreme heat while blocking electricity, making it ideal for holding bare heater coils safely inside plastic.',
      },
      {
        term: 'Axial Fan Impeller',
        definition:
          'A propeller-like rotor that pushes air straight along the axis of its spinning shaft so airflow blows steadily through the heating barrel.',
      },
      {
        term: 'Half-Wave Diode Switching',
        definition:
          'A clever trick in hairdryers: switching a single diode in series blocks half of the AC waveform, instantly cutting heating power in half for a "Low" mode.',
      },
    ],
  },
  {
    id: 'wireless-receiver',
    deviceName: 'Controller Wireless Receiver',
    category: '2.4 GHz RF & USB HID',
    subtitle:
      'Minimalist USB wireless dongle PCB featuring a chip-on-board RF transceiver, etched PCB trace antenna, reference crystal, and USB-A connector.',
    image: './assets/aistudio/photo_1_2026-11-30_00-54-57_fb149f1c.jpg',
    imageAlt:
      'Teardown of a 2.4 GHz controller wireless USB receiver showing RF transceiver COB, etched PCB trace antenna, crystal oscillator, and USB-A connector',
    naturalWidth: 1920,
    naturalHeight: 2560,
    pins: [
      {
        id: 'rx-usb',
        index: 1,
        name: 'USB-A Host Interface',
        role: 'Delivers 5V bus power and carries differential D+/D− serial HID packets to the host computer.',
        x: 59.5,
        y: 41.5,
        labelX: 95.5,
        labelY: 20.5,
        hAlign: 'right',
        vAlign: 'center',
      },
      {
        id: 'rx-xtal',
        index: 2,
        name: 'Crystal Oscillator',
        role: 'Generates a high-stability reference clock to lock the 2.4 GHz radio carrier and USB timing.',
        x: 49.0,
        y: 57.2,
        labelX: 4.5,
        labelY: 34.5,
        hAlign: 'left',
        vAlign: 'center',
      },
      {
        id: 'rx-antenna',
        index: 3,
        name: 'PCB Trace Antenna',
        role: 'Captures and radiates 2.4 GHz RF signals through a tuned copper microstrip on the board edge.',
        x: 47.0,
        y: 61.0,
        labelX: 4.5,
        labelY: 80.0,
        hAlign: 'left',
        vAlign: 'center',
      },
      {
        id: 'rx-soc',
        index: 4,
        name: '2.4 GHz RF & HID Transceiver (COB)',
        role: 'Demodulates low-latency wireless controller packets and bridges them directly into USB HID reports.',
        x: 54.5,
        y: 60.2,
        labelX: 95.5,
        labelY: 80.0,
        hAlign: 'right',
        vAlign: 'center',
      },
    ],
    glossary: [
      {
        term: '2.4 GHz RF Transceiver',
        definition:
          'A radio chip that both transmits and receives wireless data in the license-free 2.4 GHz band used by gamepads, Wi-Fi, and Bluetooth.',
      },
      {
        term: 'COB (Chip-on-Board)',
        definition:
          'A manufacturing technique where the bare silicon die is bonded straight to the PCB and sealed under a protective black epoxy dome to save cost and space.',
      },
      {
        term: 'PCB Trace Antenna',
        definition:
          'A precisely shaped copper track etched directly onto the circuit board that acts as a miniature radio antenna without needing an external wire.',
      },
      {
        term: 'Crystal Oscillator',
        definition:
          'A tiny quartz crystal that vibrates at an exact frequency when energized, acting as the heartbeat clock so radio signals stay locked in sync.',
      },
      {
        term: 'USB HID (Human Interface Device)',
        definition:
          'A universal USB protocol that lets keyboards, mice, and game controllers work instantly on any PC without installing custom drivers.',
      },
    ],
  },
];
