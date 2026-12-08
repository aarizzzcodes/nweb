export interface ExplainedSensorInApp {
  name: string;
  model: string;
  sensorId?: string;
  signalType: string;
  voltage: string;
  whatItIs: string;
  measures: string;
  calculates: string;
  howItWorks: string;
  roleInCircuit: string;
}

export interface SensorApplicationItem {
  id: string;
  title: string;
  domain: string;
  controller: string;
  photo: string;
  photoAlt: string;
  summary: string;
  circuitOperation: string;
  sensors: ExplainedSensorInApp[];
}

export const SENSOR_APPLICATIONS_DATA: SensorApplicationItem[] = [
  {
    id: 'app-climate-telemetry',
    title: 'Ambient Climate & Thermal Telemetry Circuit',
    domain: 'Environmental Monitoring',
    controller: 'Arduino UNO R4 Minima',
    photo: './assets/aistudio/1b9e6f74-abe2-4ab1-9323-da79597ca7bd_64906026.JPG',
    photoAlt: 'Arduino UNO R4 Minima wired via mini breadboard to a blue DHT11 temperature and humidity sensor',
    summary:
      'Live USB-C powered bench monitor measuring real-time ambient temperature (°C) and relative humidity (%RH) through a breadboard-bridged DHT11 sensor stage.',
    circuitOperation:
      'The Arduino UNO R4 Minima supplies regulated 5V and ground across the mini solderless breadboard hub to the DHT11 breakout module while polling its single-wire digital data pin every 2 seconds to stream calibrated climate packets over serial.',
    sensors: [
      {
        name: 'DHT11 Temperature & Humidity Sensor',
        model: 'DHT11 (3-Pin Breakout)',
        sensorId: 'dht11',
        signalType: '1-Wire Digital Bus',
        voltage: '3.3V – 5.5V DC',
        whatItIs:
          'A compact digital climate module inside a blue perforated housing mounted on a 3-pin breakout PCB with an onboard pull-up resistor.',
        measures:
          'Capacitive dielectric shifts in a moisture-sensitive polymer film and resistance changes across an internal NTC thermistor.',
        calculates:
          'Calibrated ambient temperature (°C) and relative humidity (%RH) transmitted over a single-wire digital bus.',
        howItWorks:
          'Pairs a capacitive polymer humidity element (whose electrical capacitance shifts with ambient moisture) with an NTC thermistor (whose resistance drops as temperature rises). An internal 8-bit MCU digitizes both values into a calibrated 40-bit serial frame.',
        roleInCircuit:
          'Serves as the primary climate front-end, enabling real-time temperature/humidity logging, indoor comfort tracking, and automated HVAC or fan threshold control.',
      },
    ],
  },
  {
    id: 'app-water-level-monitor',
    title: 'Liquid Depth & Leak Detection Monitor',
    domain: 'Fluid & Overflow Sensing',
    controller: 'Arduino UNO R4 Minima',
    photo: './assets/aistudio/IMG_9286_1077806f.JPG',
    photoAlt: 'Red parallel-trace water level depth sensor wired to breadboard and Arduino testbench',
    summary:
      'Submersible parallel-trace liquid sensing testbench wired through a full-size breadboard with bench multimeter continuity and voltage calibration for tank depth or flood alerts.',
    circuitOperation:
      'Regulated 5V (`+`) and ground (`-`) power the exposed parallel copper rails on the red probe. As liquid submerges more of the trace area, conductivity increases and the analog signal wire (`S`) outputs a rising voltage directly to an Arduino ADC pin.',
    sensors: [
      {
        name: 'Submersible Water Level Depth Sensor',
        model: 'Parallel-Trace Analog Probe',
        sensorId: 'water-level',
        signalType: 'Analog Voltage (S Pin)',
        voltage: '3V – 5V DC',
        whatItIs:
          'A red PCB depth probe with 10 alternating exposed tinned-copper tracks and an onboard SMD transistor amplification stage.',
        measures:
          'Electrical conductance across submerged parallel copper tracks as water bridges more exposed trace height.',
        calculates:
          'Fluid level depth (0–40 mm) and spill/overflow alerts by converting the rising analog voltage (0–5V) in the Arduino ADC.',
        howItWorks:
          'When dry, the interleaved power and sense traces form an open circuit (~0V output). Because water conducts electrical current, submerging more copper height reduces resistance proportionally and produces a smooth analog voltage climb.',
        roleInCircuit:
          'Converts physical water height or leak contact into a readable 0–5V analog signal so the Arduino can measure reservoir depth, detect spills, or trigger overflow shutoff alarms.',
      },
    ],
  },
  {
    id: 'app-multi-sensor-alarm',
    title: 'Multi-Sensor Proximity, Touch & Intrusion Alarm Rig',
    domain: 'Security & Robotics Sensing',
    controller: 'Arduino UNO R4 Minima',
    photo: './assets/aistudio/IMG_9252__2__d341c50f.JPG',
    photoAlt: 'Arduino UNO R4 Minima wired on a breadboard with HC-SR04 ultrasonic sensor, IR obstacle sensor, TTP223B touch sensor, and piezo buzzer',
    summary:
      'Four-module embedded security and collision-avoidance prototype combining ultrasonic sonar ranging, infrared short-range detection, capacitive touch control, and audible alarm feedback.',
    circuitOperation:
      'The Arduino UNO R4 Minima fuses long-range distance readings from the HC-SR04 with fast close-range reflection checks from the IR sensor. Crossing a preset threshold energizes the active piezo buzzer, while touching the external TTP223B capacitive pad arms, disarms, or resets the alert state.',
    sensors: [
      {
        name: 'HC-SR04 Ultrasonic Distance Sensor',
        model: 'HC-SR04 (40 kHz Sonar)',
        sensorId: 'hc-sr04',
        signalType: 'Digital TRIG / ECHO',
        voltage: '5V DC',
        whatItIs:
          'Dual silver 40 kHz piezoelectric sonar transducers (Transmitter & Receiver) seated along the lower-right breadboard rail.',
        measures:
          'Round-trip echo travel time (in µs) of a 40 kHz ultrasonic sound burst reflecting off a target.',
        calculates:
          'Exact non-contact distance (2–400 cm) via Distance = (Echo Time × 0.0343 cm/µs) / 2.',
        howItWorks:
          'Emits an 8-cycle 40 kHz ultrasonic sound burst when pulsed on `TRIG` and measures the echo return duration on `ECHO`, computing target distance via acoustic time-of-flight (`Distance = Time × 0.034 / 2`).',
        roleInCircuit:
          'Monitors non-contact approach distance from 2 cm up to 400 cm to detect intruders or approaching obstacles well before physical contact.',
      },
      {
        name: 'Infrared (IR) Obstacle Avoidance Sensor',
        model: 'IR Emitter + Photodiode',
        sensorId: 'obstacle-avoidance',
        signalType: 'Digital Active-Low OUT',
        voltage: '3.3V – 5V DC',
        whatItIs:
          'A clear 950 nm infrared emitter LED paired alongside a dark IR photodiode receiver mounted next to the ultrasonic module.',
        measures:
          'Reflected 950 nm infrared light energy bouncing back from objects inside its 2–30 cm cone.',
        calculates:
          'Fast binary close-range obstacle confirmation (LOW = obstruction ahead, HIGH = clear path).',
        howItWorks:
          'Projects invisible infrared light forward; when a nearby object reflects IR energy back onto the photodiode, its comparator circuitry switches the output pin `LOW` in microseconds.',
        roleInCircuit:
          'Covers close-proximity blind spots (2 cm – 30 cm) where ultrasonic echoes ring or scatter, providing rapid reflex obstacle confirmation.',
      },
      {
        name: 'TTP223B Capacitive Touch Switch Module',
        model: 'TTP223B Capacitive Pad',
        sensorId: 'ttp223b',
        signalType: 'Digital SIG (Active-High)',
        voltage: '2V – 5.5V DC',
        whatItIs:
          'A square blue PCB with a concentric circular copper sensing pad (`Touch Sensor`) connected off the right side of the breadboard.',
        measures:
          'Picofarad shifts in electrostatic capacitance on its spiral copper pad when a human finger touches or approaches.',
        calculates:
          'Solid-state touch/tap state (HIGH = touched) to arm, disarm, or silence the alarm without mechanical buttons.',
        howItWorks:
          'Continuously measures the baseline electrical capacitance of its spiral copper pad. A fingertip adds human-body capacitance, which the TTP223B IC detects and converts into a crisp `HIGH` logic output with zero moving parts.',
        roleInCircuit:
          'Acts as a solid-state human interface to arm/disarm the proximity monitor or silence an active alarm with a single tap.',
      },
      {
        name: 'Active Piezo Buzzer (Acoustic Actuator)',
        model: '5V Piezo Transducer',
        signalType: 'Digital 5V Output',
        voltage: '5V DC',
        whatItIs:
          'A round black cylindrical acoustic sounder mounted on the lower-left breadboard corner.',
        measures:
          'Active output actuator (receives a 5V digital drive signal from the Arduino rather than measuring a physical input).',
        calculates:
          'Converts digital alarm logic from the microcontroller into an immediate audible warning tone.',
        howItWorks:
          'Houses an internal drive oscillator and piezoelectric ceramic disc that vibrates at an audible tone frequency the instant DC voltage is applied from an Arduino digital pin.',
        roleInCircuit:
          'Provides immediate real-time audio alerts whenever the ultrasonic or IR proximity rules trigger.',
      },
    ],
  },
  {
    id: 'app-weather-rain-station',
    title: 'Dual-Board Rain & Water Accumulation Weather Station',
    domain: 'Weather & Precipitation Automation',
    controller: 'Dual Arduino UNO R4 Minima',
    photo: './assets/aistudio/WhatsApp_Image_2026-12-04_at_10.48.35_6e03c638.jpeg',
    photoAlt: 'Dual Arduino UNO R4 Minima weather bench with DSK Raindrops collector plate, LM393 comparator, red water level sensor, and 3-pin Hall sensor',
    summary:
      'Dual-microcontroller precipitation and flood-monitoring bench pairing an interdigitated raindrop collector and LM393 threshold comparator with a standing-water depth probe and auxiliary discrete 3-pin sensor.',
    circuitOperation:
      'The USB-C powered foreground Arduino UNO R4 Minima continuously evaluates rainfall onset via the Raindrops module + blue LM393 comparator board alongside a resistor-biased 3-pin TO-92 sensor, while the paired second Arduino board tracks standing water accumulation through the red parallel-trace depth sensor.',
    sensors: [
      {
        name: 'Raindrops Detection Module + LM393 Comparator',
        model: 'DSK Rain Board + LM393',
        sensorId: 'raindrop',
        signalType: 'Analog (AO) & Digital (DO)',
        voltage: '3.3V – 5V DC',
        whatItIs:
          'A black PCB collector plate patterned with wide interdigitated copper fingers wired into a blue LM393 voltage-comparator module with an adjustable blue trimmer potentiometer.',
        measures:
          'Electrical resistance drop across exposed copper tracks as raindrops bridge adjacent conductors.',
        calculates:
          'Precipitation intensity (dry, drizzle, heavy rain) on AO and an instant rain-onset trigger on DO.',
        howItWorks:
          'Dry interdigitated tracks present near-infinite resistance. Falling raindrops bridge adjacent conductors and lower resistance proportionally—providing a continuous wetness reading on `AO` and a sharp digital `DO` trigger once moisture passes the potentiometer setpoint.',
        roleInCircuit:
          'Detects first rainfall droplets and storm intensity to automate motorized window closers, pause smart irrigation, or log weather events.',
      },
      {
        name: 'Submersible Water Level Depth Sensor',
        model: 'Parallel-Trace Depth Probe',
        sensorId: 'water-level',
        signalType: 'Analog Voltage (S Pin)',
        voltage: '3V – 5V DC',
        whatItIs:
          'A red parallel-trace liquid depth sensor wired to the upper Arduino UNO R4 Minima board in the background.',
        measures:
          'Conductance across exposed parallel copper tracks as standing water rises along the strip.',
        calculates:
          'Accumulated standing-water depth (mm) and runoff/flood level from its rising analog voltage.',
        howItWorks:
          'Parallel copper tracks bridge progressively as collected water rises along the sensor strip, outputting a higher analog voltage to the microcontroller ADC.',
        roleInCircuit:
          'Pairs with the rain collector to measure actual standing water depth and drainage runoff rather than surface droplets alone.',
      },
      {
        name: '3-Pin TO-92 Discrete Hall / Analog Sensor Stage',
        model: 'TO-92 Element + Bias Resistor',
        sensorId: 'ky024',
        signalType: 'Analog / Pull-Up Digital',
        voltage: '3.3V – 5V DC',
        whatItIs:
          'A compact 3-lead TO-92 semiconductor sensor wired directly on foreground jumper leads with an external pull-up/bias resistor into the powered Arduino headers.',
        measures:
          'Hall voltage shifts induced across the semiconductor die by passing magnetic fields.',
        calculates:
          'Magnetic flux intensity or discrete magnetic pulses (e.g., anemometer wind RPM or tipping-bucket rain gauge counts).',
        howItWorks:
          'Biased via the external resistor, the solid-state sensing die shifts its output voltage cleanly in response to external magnetic flux or state changes without needing a carrier breakout PCB.',
        roleInCircuit:
          'Demonstrates direct component-level microcontroller interfacing for auxiliary weather-station sensing such as magnetic anemometer pulses or rain-gauge tipping-bucket counts.',
      },
    ],
  },
];
