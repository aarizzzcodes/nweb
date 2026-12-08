export type CalloutHAlign = 'left' | 'right' | 'center';
export type CalloutVAlign = 'top' | 'bottom' | 'center';

export interface TeardownPin {
  id: string;
  index: number;
  name: string;
  /** Short HUD callout summary shown directly on the image overlay */
  role: string;
  /** Key electrical/mechanical specification for quick engineering reference */
  keySpec: string;
  /** Elaborate step-by-step explanation strictly mapped 1-to-1 to this numbered pin */
  elaborateExplanation: string;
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
      'Dual-zone switched-mode power supply clearly segregated into HOT (high-voltage AC input & filtering) and COLD (stepped-down 12V/5V DC & constant-current LED backlight booster) zones. All 5 numbered pins below trace the connected lower SMPS board from AC wall entry (01) to DC mainboard & backlight output (05).',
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
        keySpec: '100–240V AC · Common-Mode Choke + X2 Safety Cap + Fuse',
        elaborateExplanation:
          'Part 01 is the mains entry and line-conditioning stage on the HOT side of the lower SMPS board. Wall AC power enters through a safety fuse, MOV surge protector, blue X2 film capacitor, and the copper-wound common-mode EMI choke coil. Together they suppress incoming power-line spikes and prevent the TV’s high-frequency switching noise from leaking back into your household wiring.',
        x: 61.8,
        y: 48.0,
        labelX: 95.5,
        labelY: 20.0,
        hAlign: 'right',
        vAlign: 'center',
      },
      {
        id: 'tv-bulk-caps',
        index: 2,
        name: 'HOT-Zone Bulk Electrolytic Capacitors',
        role: 'Smooth rectified high-voltage AC into a steady ~320V DC reservoir for the primary switching stage.',
        keySpec: '400V–450V DC · 105°C High-Ripple Electrolytic Bank',
        elaborateExplanation:
          'Part 02 marks the bank of three large black cylindrical high-voltage capacitors rated at 105°C right after the bridge rectifier. Once the bridge converts AC sine waves into pulsating DC, these reservoir capacitors store energy and flatten the waveform into a steady ~310V–390V DC bus. Bulging tops or dried electrolyte here cause dead standby power or random TV reboots.',
        x: 61.2,
        y: 76.5,
        labelX: 95.5,
        labelY: 82.0,
        hAlign: 'right',
        vAlign: 'center',
      },
      {
        id: 'tv-mosfet-heatsink',
        index: 3,
        name: 'Primary Switching MOSFET & Heatsink',
        role: 'Rapidly chops high-voltage DC at tens of kilohertz while the finned aluminum sink dissipates heat.',
        keySpec: '50–100 kHz PWM · High-Voltage N-Channel Power MOSFET',
        elaborateExplanation:
          'Part 03 points to the primary power MOSFET bolted against the dark finned aluminum heatsink. Driven by a PWM controller IC, this transistor switches the ~320V DC rail ON and OFF tens of thousands of times per second. Chopping DC into high-frequency pulses lets the board transfer high wattage through a compact transformer instead of a heavy 50/60 Hz iron brick.',
        x: 50.4,
        y: 54.5,
        labelX: 50.0,
        labelY: 13.5,
        hAlign: 'center',
        vAlign: 'top',
      },
      {
        id: 'tv-transformer',
        index: 4,
        name: 'Galvanic Isolation Switching Transformer',
        role: 'Steps high-frequency primary pulses down to safe low voltages while galvanically isolating HOT from COLD.',
        keySpec: 'Ferrite-Core Flyback · Primary-to-Secondary Safety Barrier',
        elaborateExplanation:
          'Part 04 is the large black-wrapped ferrite-core switching transformer straddling the white HOT/COLD isolation line on the lower board. It magnetically couples high-frequency energy from the HOT primary winding to the COLD secondary windings with zero direct copper connection—stepping lethal mains voltages down to safe 12V/5V logic rails and a boosted LED backlight rail.',
        x: 44.2,
        y: 78.0,
        labelX: 4.5,
        labelY: 82.0,
        hAlign: 'left',
        vAlign: 'center',
      },
      {
        id: 'tv-cold-led-driver',
        index: 5,
        name: 'COLD-Zone DC Out & LED Backlight Driver',
        role: 'Delivers regulated 12V/5V DC to the mainboard and drives constant current to the screen LED backlight strips.',
        keySpec: '12V/5V Mainboard Rail + Constant-Current LED Boost Output',
        elaborateExplanation:
          'Part 05 sits on the touch-safe COLD side where the red DC OUT harness bridges across to the green TV mainboard. Secondary Schottky diodes and low-voltage filter capacitors generate clean 12V and 5V logic rails, while the adjacent constant-current LED boost driver regulates exact current to the display’s internal LED backlight strips. A fault here typically leaves you with TV audio but a completely dark screen.',
        x: 28.5,
        y: 63.0,
        labelX: 4.5,
        labelY: 22.0,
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
        keySpec: '12V Panel Supply + Multi-Lane High-Speed Differential Pairs',
        elaborateExplanation:
          'Part 01 is the top ZIF flat-ribbon input header receiving both the 12V panel power rail (protected by a nearby SMD fuse) and gigabit-speed LVDS/V-by-One differential video lanes from the TV mainboard. Loose or oxidized contacts on this connector immediately cause no-picture symptoms, flickering colors, or half-screen dropouts.',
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
        keySpec: 'Custom QFP/BGA Video Timing Processor · 60/120 Hz Frame Sync',
        elaborateExplanation:
          'Part 02 is the central Timing Controller ASIC—the dedicated brain of the LCD glass. It unpacks every incoming video frame, splits the image cleanly into left and right panel zones, and outputs synchronized horizontal gate clocks and vertical source data lines so millions of sub-pixels refresh in exact lockstep without tearing.',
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
        keySpec: 'Buck/Boost DC-DC · VGH (+28V), VGL (-7V), AVDD (~16V)',
        elaborateExplanation:
          'Part 03 highlights the shielded grey `100` (100 µH) power inductor and companion Panel PMIC on the right side of the board. Standard 12V cannot twist TFT liquid crystal molecules directly, so this DC-DC stage boosts and inverts it into VGH (+26V to +30V to turn pixel gates ON), VGL (-6V to -8V to snap them OFF), AVDD (~16V analog pixel drive), and VCOM common reference.',
        x: 80.2,
        y: 30.0,
        labelX: 95.5,
        labelY: 22.0,
        hAlign: 'right',
        vAlign: 'center',
      },
      {
        id: 'tcon-level-shifter',
        index: 4,
        name: 'Level Shifter & Gamma Reference IC',
        role: 'Steps low-voltage timing signals up to gate-driver voltages and calibrates accurate panel brightness/color curves.',
        keySpec: '3.3V-to-VGH/VGL Gate Shifter · Multi-Tap Gamma Ladder',
        elaborateExplanation:
          'Part 04 is the left-side Level Shifter and Gamma correction IC. First, it translates fragile 3.3V timing clocks from the T-Con ASIC into high-swing VGH/VGL gate pulses powerful enough to drive the glass TFT rows. Second, its precision gamma voltage ladder shapes brightness steps so shadows and skin tones look natural—failure here produces washed-out, inverted, or solarized colors.',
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
        keySpec: 'Dual Wide-Pitch ZIF Connectors · Left / Right Half-Panel Bus',
        elaborateExplanation:
          'Part 05 points to the wide bottom ZIF ribbon latches that feed the LCD glass panel’s source COF (Chip-on-Film) drivers. Large panels split the screen into left and right halves to halve data latency—technicians often unplug one of these two ribbons at a time during troubleshooting to isolate whether a short-circuit fault lives on the left half or right half of the glass.',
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
        keySpec: 'Embedded MPEG-4/H.264 Decoder + CPU + OSD Graphics Engine',
        elaborateExplanation:
          'Part 01 is the central square System-on-a-Chip (SoC) processor at the heart of the green motherboard. It receives the digital transport stream from the tuner, decrypts paid channels using keys from the smart card, hardware-decodes compressed MPEG/H.264 video & audio in real time, and renders the Electronic Program Guide (EPG) menus.',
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
        keySpec: '950–2150 MHz L-Band · 13V/18V LNB Polarization Supply',
        elaborateExplanation:
          'Part 02 marks the silver metal-shielded RF tuner can and threaded coaxial F-connector. It sends 13V (vertical) or 18V (horizontal) DC power plus a 22 kHz tone up the coax cable to the rooftop dish LNB, then isolates and down-converts the chosen satellite transponder frequency while the metal Faraday shield blocks Wi-Fi and digital board noise.',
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
        keySpec: 'CVBS Video (Yellow) + Stereo L/R Audio (White/Red) + USB',
        elaborateExplanation:
          'Part 03 is the rear analog and service connector bank (yellow composite video, white/red stereo audio RCA jacks, and adjacent port). Digital video/audio from the SoC passes through on-chip DACs and low-pass filtering stages before exiting here to feed legacy CRT or LED televisions.',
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
        keySpec: 'ISO/IEC 7816 Smart-Card Contacts · Hardware CAS Security',
        elaborateExplanation:
          'Part 04 points to the long black Conditional Access smart-card reader housing along the lower PCB edge. Spring-loaded gold contacts communicate over a serial ISO 7816 bus with the subscriber viewing card’s secure chip, exchanging rotating ECM/EMM decryption control words every few seconds to unlock paid broadcast channels.',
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
        keySpec: '38 kHz Demodulating IR Photodiode + Bi-Color Power LED',
        elaborateExplanation:
          'Part 05 sits on the front-facing edge of the motherboard, pairing the 38 kHz infrared remote receiver dome with the bi-color standby/active status LED. When you press a button on the Dish TV remote, the IR photodiode filters out room light, demodulates the 38 kHz infrared blinks into clean digital bits, and interrupts the SoC to change channels or volume.',
        x: 36.4,
        y: 60.2,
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
        keySpec: 'NiCr 80/20 Alloy Wire · ~800–1200W Joule Heating + Thermal Cutoff',
        elaborateExplanation:
          'Part 01 is the tightly wound bare nichrome (nickel-chromium) wire suspended on a rigid cross-shaped mica frame. Because nichrome has high electrical resistivity and resists oxidation at red-hot temperatures, mains current converts directly into heat (P = I²R). A bimetallic thermal thermostat mounted along the coil automatically breaks the circuit if airflow gets blocked.',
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
        keySpec: 'Layered Mineral Mica Cylinder · High Dielectric & Thermal Barrier',
        elaborateExplanation:
          'Part 02 points to the yellow molded outer barrel and the grey-tan flexible mica insulating sleeve lining its interior wall. Mica withstands temperatures exceeding 500°C while remaining an electrical insulator, preventing both radiant meltdown of the outer ABS plastic casing and accidental live-wire shorts.',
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
        keySpec: '12V–24V Brushed DC Motor · Coil-Tap Voltage Dropper + Bridge Rectifier',
        elaborateExplanation:
          'Part 03 is the compact brushed DC motor seated inside the mint-green motor shroud directly behind the heater core. Rather than using an expensive bulky power transformer, hairdryers cleverly tap a small low-voltage drop (~18V AC) off one end of the nichrome heating wire and rectify it through four small diodes right next to the motor terminals.',
        x: 61.8,
        y: 70.0,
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
        keySpec: 'High-RPM 5-Blade Axial Rotor · Forced Convection Airflow',
        elaborateExplanation:
          'Part 04 is the bright orange molded plastic axial fan impeller press-fit onto the DC motor shaft. Spinning at high RPM, its pitched blades draw cool room air through the rear safety grille and push a steady axial column of air down the barrel—both carrying heat out the nozzle and continuously cooling the nichrome coils so they never melt.',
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
        keySpec: '3-Position Rocker (0 / Low / High) · Series Half-Wave Power Diode',
        elaborateExplanation:
          'Part 05 is the black handle-mounted 3-position rocker switch controlling OFF, LOW, and HIGH modes. In Position I (Low), it routes AC mains through a single power diode wired across the switch terminals, clipping off half of every AC cycle to immediately cut both heater wattage and fan speed by 50%. In Position II (High), it bypasses the diode for full AC power.',
        x: 71.8,
        y: 63.5,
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
        keySpec: 'USB 2.0 Full-Speed · 5V VBUS, GND, Differential D+ / D−',
        elaborateExplanation:
          'Part 01 is the metal-shielded USB-A plug soldered at the top end of the dongle PCB. Its four gold fingers supply regulated 5V bus power (dropped internally to 3.3V for the radio silicon) while the differential D+ and D− data lines carry low-latency USB HID gamepad reports directly into the host PC without needing custom drivers.',
        x: 60.5,
        y: 41.8,
        labelX: 95.5,
        labelY: 20.5,
        hAlign: 'right',
        vAlign: 'center',
      },
      {
        id: 'rx-xtal',
        index: 2,
        name: 'Quartz Reference Crystal Oscillator',
        role: 'Generates a high-stability reference clock to lock the 2.4 GHz radio carrier and USB timing.',
        keySpec: '12 MHz or 16 MHz Quartz Crystal · ±20 ppm Frequency Stability',
        elaborateExplanation:
          'Part 02 points to the miniature metallic rectangular quartz crystal resonator next to the main silicon dome. Piezoelectric vibrations in the quartz slice provide an ultra-precise clock reference that the RF chip multiplies up via an internal PLL (Phase-Locked Loop) to stay accurately tuned to the 2.4 GHz channels and keep USB bit timing synchronized.',
        x: 48.8,
        y: 57.0,
        labelX: 4.5,
        labelY: 34.5,
        hAlign: 'left',
        vAlign: 'center',
      },
      {
        id: 'rx-antenna',
        index: 3,
        name: 'Etched 2.4 GHz PCB Trace Antenna',
        role: 'Captures and radiates 2.4 GHz RF signals through a tuned copper microstrip on the board edge.',
        keySpec: 'Quarter-Wave Meander Copper Microstrip · ~31 mm Electrical Length',
        elaborateExplanation:
          'Part 03 highlights the zigzagging copper track etched directly onto the bottom-left edge of the fiberglass PCB (kept clear of ground copper beneath it). Because a 2.4 GHz electromagnetic wave has a ~12.5 cm wavelength, this tuned ~3.1 cm quarter-wave microstrip acts as a zero-cost integrated radio antenna capturing button and joystick packets from the handheld controller.',
        x: 46.8,
        y: 61.5,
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
        keySpec: 'Chip-on-Board Epoxy Blob · Integrated 2.4 GHz Radio + USB MCU',
        elaborateExplanation:
          'Part 04 is the black epoxy dome covering a bare silicon Chip-on-Board (COB) die bonded straight onto the PCB pads to minimize manufacturing cost and thickness. Inside that single die live the 2.4 GHz GFSK radio front-end, packet error-checking logic, pairing memory, and USB HID microcontroller translating wireless button presses into instant PC input.',
        x: 54.8,
        y: 60.0,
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
