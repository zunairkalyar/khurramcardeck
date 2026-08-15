/**
 * Khurram Car Deck (khurramcardeck.pk) - Complete Data Layer
 * Master Catalog, Vehicles Fitment Database, TikTok Viral Reels, Customer Reviews
 */

const VEHICLES_DATABASE = [
  {
    make: "Toyota",
    models: [
      { name: "Corolla", years: ["2024", "2023", "2022", "2021", "2020", "2019", "2018", "2017", "2016", "2015", "2014", "2013", "2012", "2011", "2010", "2009", "2008", "2007", "2006", "2005", "2004", "2003", "2002"], frameType: "9-inch / 10.1-inch Dedicated Frame + OEM Canbus" },
      { name: "Yaris", years: ["2024", "2023", "2022", "2021", "2020"], frameType: "9-inch Dedicated Frame with Hazard Integration" },
      { name: "Fortuner", years: ["2024", "2023", "2022", "2021", "2020", "2019", "2018", "2017", "2016"], frameType: "10.1-inch QLED / 12.3-inch Tesla Style Fascia" },
      { name: "Hilux Revo / Rocco", years: ["2024", "2023", "2022", "2021", "2020", "2019", "2018", "2017", "2016"], frameType: "10.1-inch QLED / 12.3-inch Tesla Style Fascia" },
      { name: "Prado 120 / 150", years: ["2023", "2022", "2021", "2020", "2018", "2015", "2012", "2009", "2006", "2003"], frameType: "10-inch Frame / 12.3-inch Tesla Screen" },
      { name: "Land Cruiser LC200 / LC300", years: ["2024", "2022", "2020", "2018", "2016", "2014", "2010", "2008"], frameType: "12.3-inch / 13.6-inch Vertical Android Console" },
      { name: "Aqua / Prius", years: ["2022", "2020", "2018", "2016", "2014", "2012", "2010"], frameType: "9-inch Dedicated Panel with Hybrid System Canbus" },
      { name: "Vitz / Passo", years: ["2020", "2018", "2016", "2014", "2012", "2010", "2008"], frameType: "9-inch Gloss Black OEM Frame" }
    ]
  },
  {
    make: "Honda",
    models: [
      { name: "Civic RS / Oriel (11th Gen)", years: ["2025", "2024", "2023", "2022"], frameType: "10.25-inch Horizontal Floating Panel + Canbus" },
      { name: "Civic X (10th Gen)", years: ["2021", "2020", "2019", "2018", "2017", "2016"], frameType: "10.1-inch IPS / 12.3-inch Tesla Screen" },
      { name: "Civic Rebirth (9th Gen)", years: ["2016", "2015", "2014", "2013", "2012"], frameType: "10.1-inch Upper-Lower Cockpit Fascia" },
      { name: "Civic Reborn (8th Gen)", years: ["2012", "2011", "2010", "2009", "2008", "2007", "2006"], frameType: "9-inch / 10-inch Custom Curved Frame" },
      { name: "City (6th Gen / New Shape)", years: ["2025", "2024", "2023", "2022", "2021"], frameType: "9-inch QLED Dedicated Console" },
      { name: "City (5th Gen / Old Shape)", years: ["2021", "2020", "2018", "2016", "2014", "2012", "2010", "2009"], frameType: "9-inch Matte Frame + Wire Grip" },
      { name: "BR-V", years: ["2024", "2023", "2022", "2021", "2020", "2019", "2018", "2017"], frameType: "9-inch Piano Black Console Frame" },
      { name: "Vezel / HR-V", years: ["2024", "2023", "2021", "2019", "2017", "2015"], frameType: "10.1-inch Floating Display + Canbus" }
    ]
  },
  {
    make: "Suzuki",
    models: [
      { name: "Alto (660cc)", years: ["2025", "2024", "2023", "2022", "2021", "2020", "2019"], frameType: "9-inch Dedicated Alto Fascia Panel" },
      { name: "Cultus (New Shape)", years: ["2025", "2024", "2023", "2022", "2021", "2020", "2019", "2018", "2017"], frameType: "9-inch OEM Moulding Trim Frame" },
      { name: "Swift (New Shape)", years: ["2025", "2024", "2023", "2022"], frameType: "9-inch & 10.1-inch High Gloss Canbus Frame" },
      { name: "Swift (Old Shape)", years: ["2021", "2019", "2017", "2015", "2013", "2011"], frameType: "9-inch Factory Spec Panel" },
      { name: "Wagon R", years: ["2024", "2023", "2022", "2021", "2019", "2017", "2015"], frameType: "9-inch Custom Center Stack Trim" },
      { name: "Every / Bolan / Mehran", years: ["2024", "2022", "2020", "2018", "2015", "2010"], frameType: "Universal 7-inch / 9-inch Double DIN Mount" }
    ]
  },
  {
    make: "Kia",
    models: [
      { name: "Sportage Alpha / FWD / AWD", years: ["2025", "2024", "2023", "2022", "2021", "2020", "2019"], frameType: "10.1-inch QLED OEM Factory Finish + Steering Canbus" },
      { name: "Picanto", years: ["2025", "2024", "2023", "2022", "2021", "2020", "2019"], frameType: "9-inch Piano Black Floating Dash Panel" },
      { name: "Stonic", years: ["2024", "2023", "2022", "2021"], frameType: "9-inch / 10.1-inch High Precision Fascia" },
      { name: "Sorento / Carnival", years: ["2024", "2023", "2022", "2021"], frameType: "10.1-inch Luxury Console with Amp Retention Canbus" }
    ]
  },
  {
    make: "Hyundai",
    models: [
      { name: "Tucson", years: ["2025", "2024", "2023", "2022", "2021", "2020"], frameType: "10.25-inch Wide Floating Android Console" },
      { name: "Elantra GLS / Hybrid", years: ["2025", "2024", "2023", "2022", "2021"], frameType: "10.1-inch Integrated Curved Frame" },
      { name: "Sonata 2.0 / 2.5", years: ["2024", "2023", "2022", "2021"], frameType: "10.25-inch Ultra HD Console with Dual AC Sync" },
      { name: "Porter H-100", years: ["2024", "2023", "2022", "2021"], frameType: "Universal 9-inch Heavy Commercial Kit" }
    ]
  },
  {
    make: "Changan & MG & Haval",
    models: [
      { name: "Changan Alsvin", years: ["2025", "2024", "2023", "2022", "2021"], frameType: "9-inch Alsvin OEM Replacement Console" },
      { name: "Changan Oshan X7", years: ["2025", "2024", "2023", "2022"], frameType: "10.25-inch Dual Screen Android Expansion" },
      { name: "MG HS / ZS", years: ["2024", "2023", "2022", "2021", "2020"], frameType: "10.1-inch QLED with Full Digital Climate Integration" },
      { name: "Haval H6 / Jolion", years: ["2025", "2024", "2023", "2022"], frameType: "12.3-inch Panoramic Display System" }
    ]
  }
];

const PRODUCTS_DATA = [
  // --- ANDROID PANELS ---
  {
    id: "kd-panel-ts18-4-64",
    name: "Khurram Apex TS18 Octa-Core 2K QLED Panel (4GB + 64GB)",
    category: "android_panels",
    badge: "Best Seller",
    rating: 4.9,
    reviewsCount: 142,
    price: 34500,
    originalPrice: 42000,
    image: "assets/images/android_panel_qled.jpg",
    specs: {
      screen: '9.0" or 10.1" 2K 1280x720 QLED IPS Optical Glass',
      cpu: "Octa-Core 1.8GHz TS18 64-bit Processor",
      ramRom: "4GB RAM + 64GB High Speed UFS Storage",
      carplay: "Built-in Wireless Apple CarPlay & Wireless Android Auto",
      dsp: "48-Band True Hardware DSP Equalizer with DTS Surround",
      cameraSupport: "Full 1080P AHD / CVBS Auto-Switching Camera Support",
      connectivity: "4G SIM Card Slot + 5GHz Dual-Band High Speed Wi-Fi + BT 5.1",
      warranty: "1 Year Official Khurram Car Deck Replacement Warranty"
    },
    shortDesc: "Flagship Octa-Core performance with zero lag, instant cold boot in 1.5s, 48-Band DSP equalizer, and wireless Apple CarPlay.",
    fullDesc: "Upgrade your driving cockpit with the Khurram Apex TS18 Octa-Core Android Head Unit. Engineered for extreme thermal stability under Pakistan's scorching summers, it delivers buttery-smooth 60fps animations, crisp 2K QLED sunlight readability, and audiophile-grade 48-Band digital sound enhancement.",
    features: [
      "Zero Lag multitasking with Octa-Core TS18 CPU",
      "Wireless Apple CarPlay & Android Auto seamless auto-connect",
      "48-Band True DSP with Time Alignment & Subwoofer Phase switch",
      "Plug & play installation with car-specific frame & harness (No wire cutting)",
      "Supports 360° Panoramic AHD Camera system"
    ],
    inStock: true,
    tags: ["TS18", "Octa-Core", "4GB/64GB", "QLED", "Wireless CarPlay", "48-Band DSP"],
    compatibleMakes: ["Toyota", "Honda", "Suzuki", "Kia", "Hyundai", "Changan", "MG", "Haval"]
  },
  {
    id: "kd-panel-7862-8-128",
    name: "Khurram Dominator Ultra 7862 Octa-Core (8GB + 128GB) + 360 Ready",
    category: "android_panels",
    badge: "Flagship Beast",
    rating: 5.0,
    reviewsCount: 89,
    price: 49500,
    originalPrice: 58000,
    image: "assets/images/android_panel_qled.jpg",
    specs: {
      screen: '9.0" or 10.1" 2000x1200 Ultra-QLED Quantum Dot Panel',
      cpu: "Octa-Core 2.0GHz Unisoc 7862 Flagship Chipset",
      ramRom: "8GB LPDDR4X RAM + 128GB Ultra-Fast Storage",
      carplay: "Ultra-Fast Wireless CarPlay & Android Auto 2.0",
      dsp: "RohmAcoustic 32-Band Dual DSP with Optical Toslink Output",
      cameraSupport: "Built-in 360° 3D Panoramic Hardware Controller",
      cooling: "Built-in Active Super Silent Ball-Bearing Turbo Cooling Fan",
      warranty: "1 Year Comprehensive VIP Warranty"
    },
    shortDesc: "The most powerful car Android unit in Pakistan. 8GB RAM, 7862 2.0GHz Octa-Core, built-in 360 cam hardware chip, and active cooling fan.",
    fullDesc: "Designed for hardcore car multimedia lovers. Features the top-of-the-line 7862 Octa-Core processor with 8GB RAM for flawless 4K video playback, simultaneous split-screen Google Maps + YouTube, integrated optical digital audio output for external DSPs, and active fan cooling.",
    features: [
      "Flagship 7862 2.0GHz 8-Core processor with massive 8GB RAM",
      "Built-in 360° Panoramic Cam Hardware Chip (Add 4 AHD lenses anytime)",
      "Optical Toslink Output for pure digital sound feeding to amplifiers",
      "Active Intelligent Cooling Fan maintains below 45°C in extreme heat",
      "Wireless CarPlay + 4G LTE Direct SIM Support"
    ],
    inStock: true,
    tags: ["7862", "8GB/128GB", "360-Ready", "Active Fan", "Optical Out", "2000x1200"],
    compatibleMakes: ["Toyota", "Honda", "Suzuki", "Kia", "Hyundai", "Changan", "MG", "Haval"]
  },
  {
    id: "kd-panel-tesla-12",
    name: "Khurram Tesla-Style 12.3\" Vertical QLED Android Console",
    category: "android_panels",
    badge: "Luxury Edition",
    rating: 4.9,
    reviewsCount: 64,
    price: 68000,
    originalPrice: 78000,
    image: "assets/images/android_panel_tesla.jpg",
    specs: {
      screen: '12.3" Massive Portrait 2K HD IPS Multitouch Screen',
      cpu: "Octa-Core TS10 High Speed Automotive Processor",
      ramRom: "4GB RAM + 64GB High Capacity Storage",
      carplay: "Wireless Apple CarPlay / Android Auto with Split View",
      climate: "Physical Dual AC Rotary Knobs + On-Screen Touch Climate Sync",
      canbus: "Included Full CANBus Protocol Decoder Box",
      warranty: "1 Year Official Warranty"
    },
    shortDesc: "Turn your car interior into a futuristic cockpit. 12.3-inch portrait screen with physical climate rotary knobs and OEM CANBus.",
    fullDesc: "Transform your vehicle dashboard into a luxury high-tech command center. Fits Fortuner, Civic X, Land Cruiser Prado, Hilux Revo, and Sportage. Features dual physical aluminum rotary dials for AC control, integrated door status displays, and full digital vehicle info sync.",
    features: [
      "Massive 12.3-inch vertical glass cockpit display",
      "Full integration with vehicle climate control & steering buttons",
      "Split-screen multitasking (Maps above, Media below)",
      "Wireless Apple CarPlay & Android Auto",
      "Direct plug & play harness with CANBus decoder"
    ],
    inStock: true,
    tags: ["Tesla Screen", "12.3-Inch", "Physical AC Knobs", "Fortuner", "Civic", "Prado"],
    compatibleMakes: ["Toyota", "Honda", "Kia", "Hyundai"]
  },
  {
    id: "kd-panel-pro-2-32",
    name: "Khurram Pro Value Quad-Core IPS Panel (2GB + 32GB)",
    category: "android_panels",
    badge: "Budget King",
    rating: 4.7,
    reviewsCount: 215,
    price: 18500,
    originalPrice: 23000,
    image: "assets/images/android_panel_qled.jpg",
    specs: {
      screen: '9.0" or 10.1" 1024x600 HD IPS Anti-Glare Glass',
      cpu: "Quad-Core A7 1.3GHz Automotive Processor",
      ramRom: "2GB RAM + 32GB Storage",
      carplay: "Wireless Apple CarPlay & Android Auto",
      dsp: "16-Band Digital Graphic Equalizer",
      cameraSupport: "HD Reverse Camera Support (AHD 720P / CVBS)",
      warranty: "6 Months Khurram Car Deck Warranty"
    },
    shortDesc: "The unbeatable budget package. Smooth daily Google Maps navigation, YouTube, Bluetooth music, and Wireless CarPlay under 20k.",
    fullDesc: "The ultimate value-for-money multimedia upgrade for Mehran, Alto, Cultus, City, Corolla, and commercial fleet cars. Comes equipped with wireless CarPlay, crisp IPS screen, GPS antenna, and USB ports.",
    features: [
      "Affordable multimedia upgrade for daily commuting",
      "Wireless Apple CarPlay & Android Auto included",
      "Clear HD IPS viewing from all passenger angles",
      "Direct fit frame for Suzuki, Toyota, Honda models"
    ],
    inStock: true,
    tags: ["2GB/32GB", "Budget", "CarPlay", "Alto", "Cultus", "City"],
    compatibleMakes: ["Toyota", "Honda", "Suzuki", "Changan"]
  },

  // --- SPEAKERS & AUDIO ---
  {
    id: "kd-spk-carbon-65",
    name: "Khurram Carbon Acoustic 6.5\" 2-Way Component Speaker System",
    category: "speakers",
    badge: "Audiophile Grade",
    rating: 4.95,
    reviewsCount: 118,
    price: 19500,
    originalPrice: 24000,
    image: "assets/images/component_speakers.jpg",
    specs: {
      size: '6.5 Inch (165mm) Standard OEM Door Fit',
      coneMaterial: "Woven High-Density Carbon Fiber with Butyl Rubber Surround",
      power: "300 Watts Max Peak / 120 Watts True RMS per Pair",
      tweeters: "28mm Silk Dome Neodymium Swivel Tweeters",
      crossover: "Audiophile Grade 12dB/Octave Transparent Passive Crossover Box",
      impedance: "4 Ohms | Frequency Response: 45Hz – 24kHz | Sensitivity: 91dB",
      warranty: "1 Year Official Warranty"
    },
    shortDesc: "Woven carbon fiber cones and silk dome tweeters that deliver studio-level vocal clarity, crisp highs, and tight punchy mid-bass.",
    fullDesc: "Say goodbye to muddy factory paper speakers. The Khurram Carbon Acoustic 6.5\" Component System separates the highs and mid-bass with a precision 12dB crossover network, delivering an expansive concert soundstage right inside your car doors.",
    features: [
      "Carbon Fiber woven cone for distortion-free bass at high volume",
      "Smooth 28mm silk dome tweeters for non-fatiguing high frequencies",
      "High sensitivity 91dB works great with factory panel or external amplifier",
      "Includes tweeter angled pods and OEM door mounting spacers"
    ],
    inStock: true,
    tags: ["Component", "Carbon Fiber", "Silk Tweeter", "120W RMS", "Audiophile"],
    compatibleMakes: ["Toyota", "Honda", "Suzuki", "Kia", "Hyundai", "Changan", "MG", "Haval"]
  },
  {
    id: "kd-spk-pro-coaxial-65",
    name: "Khurram Studio Pro 6.5\" 3-Way Coaxial Speakers (Pair)",
    category: "speakers",
    badge: "Direct OEM Upgrade",
    rating: 4.8,
    reviewsCount: 176,
    price: 9500,
    originalPrice: 12500,
    image: "assets/images/component_speakers.jpg",
    specs: {
      size: '6.5 Inch (165mm) Universal Fit',
      coneMaterial: "Mica-Injected Polypropylene Cone with Ferrite Magnet",
      power: "350 Watts Peak / 80 Watts True RMS per Pair",
      tweeters: "Built-in PEI Dome Tweeter + Super Tweeter",
      impedance: "4 Ohms | Sensitivity: 92dB | Frequency: 55Hz - 22kHz",
      warranty: "6 Months Warranty"
    },
    shortDesc: "High-efficiency 3-way coaxial speakers designed to instantly replace dull factory door speakers with massive clarity and bass punch.",
    fullDesc: "The fastest way to dramatically improve your car audio without complicated wiring. High 92dB efficiency means even low-power stock head units will sound 3x louder, clearer, and richer.",
    features: [
      "100% plug & play direct replacement for rear and front doors",
      "Built-in 3-way coaxial tweeter for 360° sound dispersal",
      "Rigid steel basket resists vibration and road noise"
    ],
    inStock: true,
    tags: ["Coaxial", "3-Way", "Door Speakers", "Plug & Play", "High Efficiency"],
    compatibleMakes: ["Toyota", "Honda", "Suzuki", "Kia", "Hyundai", "Changan", "MG", "Haval"]
  },

  // --- SUBWOOFERS & BASS ---
  {
    id: "kd-sub-underseat-10",
    name: "Khurram BassMonster 10\" Slim Under-Seat Active Powered Subwoofer",
    category: "subwoofers",
    badge: "Top Trending",
    rating: 4.95,
    reviewsCount: 204,
    price: 24500,
    originalPrice: 29500,
    image: "assets/images/subwoofer_underseat.jpg",
    specs: {
      size: '10 Inch Heavy-Duty Shallow Slim Profile',
      power: "800 Watts Peak / 220 Watts Continuous RMS",
      enclosure: "100% Solid Cast Aluminum Heat Dissipation Chassis",
      amplifier: "Built-in Class-D High-Efficiency Monoblock Amp",
      controls: "Subsonic Filter, Low Pass 50Hz-150Hz, Phase 0-180°, Bass Boost",
      remote: "Includes Wired Dashboard Bass Gain Control Knob",
      warranty: "1 Year Khurram Car Deck Replacement Warranty"
    },
    shortDesc: "Deep chest-thumping bass without sacrificing a single inch of trunk space. Fits under passenger/driver seat of any Pakistani car.",
    fullDesc: "Our #1 most requested car audio upgrade on TikTok! The Khurram BassMonster fits snugly underneath the front seat of your Corolla, Civic, Sportage, Yaris, Swift, or Alto. Heavy diecast aluminum prevents rattles, while the built-in Class-D amplifier produces clean, powerful sub-bass that transforms your music.",
    features: [
      "Zero trunk space lost — slides effortlessly under standard car seats",
      "Built-in high & low level inputs for seamless OEM panel connection",
      "Solid cast aluminum heat sink prevents thermal protection shutoff",
      "Free wired dashboard remote knob to dial bass up or down on the fly"
    ],
    inStock: true,
    tags: ["Under-Seat", "Active Subwoofer", "10-Inch", "800W", "Bass Knob", "Zero Trunk Lost"],
    compatibleMakes: ["Toyota", "Honda", "Suzuki", "Kia", "Hyundai", "Changan", "MG", "Haval"]
  },

  // --- AMPLIFIERS & DSP ---
  {
    id: "kd-amp-venom-4ch",
    name: "Khurram Venom SE4.1000 4-Channel MOSFET Power Amplifier",
    category: "amplifiers",
    badge: "High Power",
    rating: 4.9,
    reviewsCount: 95,
    price: 21500,
    originalPrice: 26000,
    image: "assets/images/car_amplifier_4ch.jpg",
    specs: {
      type: "4-Channel Class A/B High Current Power Amplifier",
      powerOutput: "1000W Max | 4x100W RMS @ 4Ω | 4x150W RMS @ 2Ω | Bridgeable 2x300W RMS @ 4Ω",
      chassis: "Heavy Black Brushed Anodized Heat Sink with Illuminated Red Badge",
      crossover: "Variable HPF / LPF (50Hz - 250Hz), Bass Boost 0-12dB",
      protection: "4-Way Protection (Thermal, Overload, DC Offset, Short Circuit)",
      warranty: "1 Year Official Warranty"
    },
    shortDesc: "Power your 4 door speakers or run 2 component speakers + 1 bridged subwoofer with crystal clear, distortion-free output.",
    fullDesc: "Engineered with audiophile-grade MOSFET power supplies and heavy extruded aluminum heat dissipation to withstand continuous high-volume operation in hot Pakistani weather without overheating.",
    features: [
      "Drives 4 doors + component speakers or bridged mono subwoofer",
      "Audiophile signal-to-noise ratio >95dB with gold-plated terminals",
      "Active thermal protection circuitry against summer temperature spikes"
    ],
    inStock: true,
    tags: ["4-Channel", "1000W", "Bridgeable", "MOSFET", "Gold Terminals"],
    compatibleMakes: ["Toyota", "Honda", "Suzuki", "Kia", "Hyundai", "Changan", "MG", "Haval"]
  },
  {
    id: "kd-dsp-masterclass-8ch",
    name: "Khurram MasterClass DSP-8 8-Channel Digital Sound Processor",
    category: "amplifiers",
    badge: "Sound Tuning Master",
    rating: 5.0,
    reviewsCount: 52,
    price: 38000,
    originalPrice: 45000,
    image: "assets/images/dsp_sound_processor.jpg",
    specs: {
      channels: "8-Channel RCA Output + 4-Channel High Level Input",
      processor: "32-bit Cirrus Logic Dual-Core DSP Chipset",
      equalizer: "31-Band Parametric EQ per channel with 0.1dB precision",
      delay: "Time Alignment Delay (0 to 20ms) for Center Stage Imaging",
      connectivity: "Optical Toslink In + Coaxial + Bluetooth 5.1 AptX HD Lossless",
      tuning: "Real-time Windows PC & Android / iOS Smartphone App Tuning",
      warranty: "1 Year VIP Warranty"
    },
    shortDesc: "Transforms your car audio into an acoustic soundstage. 31-Band EQ, time delay alignment, optical input, and smartphone Bluetooth tuning.",
    fullDesc: "The secret weapon behind championship SQ (Sound Quality) cars. The MasterClass DSP-8 corrects cabin acoustics, positions vocals directly in front of the driver with microsecond time alignment, and delivers breathtaking audio separation.",
    features: [
      "Microsecond Time Alignment for laser-focused center staging",
      "Lossless Bluetooth 5.1 AptX HD streaming direct to processor",
      "Optical SPDIF input connects directly to Khurram 7862 Android units"
    ],
    inStock: true,
    tags: ["DSP", "8-Channel", "31-Band EQ", "Time Alignment", "Optical In", "App Tuned"],
    compatibleMakes: ["Toyota", "Honda", "Suzuki", "Kia", "Hyundai", "Changan", "MG", "Haval"]
  },

  // --- 360 CAMERAS & REVERSE CAMERAS ---
  {
    id: "kd-cam-360-3d-system",
    name: "Khurram 360° 3D Panoramic Bird-Eye 4-Camera HD System",
    category: "cameras",
    badge: "Viral Hit",
    rating: 4.95,
    reviewsCount: 167,
    price: 28500,
    originalPrice: 35000,
    image: "assets/images/camera_360_system.jpg",
    specs: {
      cameras: "4x Sony Starvis Night Vision AHD 1080P Ultra-Fisheye Cameras",
      angles: "Front Grille, Rear Bumper, Left Side Mirror, Right Side Mirror",
      viewMode: "3D Real-time 360° Seamless Bird-Eye View + Dynamic Trajectory Lines",
      dvr: "4-Channel Simultaneous Loop Dashcam Recording on USB Drive",
      triggers: "Auto-trigger on Reverse Gear & Left/Right Indicator Signals",
      waterproof: "IP69K 100% Pressure Washer Waterproof & Dustproof",
      warranty: "1 Year Official Warranty"
    },
    shortDesc: "Full 360° 3D bird's-eye view of your vehicle with dynamic trajectory parking guidelines, auto side-cam blinker triggers, and 4-way dashcam recording.",
    fullDesc: "Eliminate all blind spots forever! As featured heavily on our TikTok (@cardecksolutions), this 360 kit mounts 4 Sony Starvis cameras to stitch a seamless 3D surround view around your car. Automatically switches to side camera when you turn on the indicator and engages dynamic guidelines in reverse.",
    features: [
      "Sony Starvis Night Vision sees in near pitch-black darkness",
      "Dynamic trajectory guidelines turn with your steering wheel",
      "Built-in 4-channel security dashcam records while driving & parked",
      "Includes drill bit, mirror brackets, calibration cloth guide, and harness"
    ],
    inStock: true,
    tags: ["360 Camera", "3D Bird-Eye", "Sony Starvis", "4-Way DVR", "Trajectory Lines"],
    compatibleMakes: ["Toyota", "Honda", "Suzuki", "Kia", "Hyundai", "Changan", "MG", "Haval"]
  },

  // --- STEERING CONTROLS & FASCIA FRAMES ---
  {
    id: "kd-acc-steering-buttons",
    name: "Khurram Universal Wireless Multifunction Steering Control Buttons (Dual Pods)",
    category: "accessories",
    badge: "Essential Addon",
    rating: 4.85,
    reviewsCount: 189,
    price: 5500,
    originalPrice: 7500,
    image: "assets/images/steering_buttons_kit.jpg",
    specs: {
      compatibility: "Universal fit for all steering wheels without factory buttons",
      illumination: "Soft Cyber Blue LED Backlight for night driving",
      functions: "10 Custom Programmable Buttons (Vol+, Vol-, Track, Call Answer/End, Mode, Mute)",
      connection: "High Speed 2.4GHz Wireless Receiver Box connects to Head Unit Key1/Key2",
      battery: "Ultra low power CR2032 coin cells (Lasts up to 2 years)",
      warranty: "6 Months Warranty"
    },
    shortDesc: "Add steering wheel multimedia & phone call buttons to any car (Alto, Cultus, Mehran, City, Corolla). Soft LED illuminated.",
    fullDesc: "Upgrade cars that lack factory steering buttons. Fits cleanly onto the steering wheel curvature with 3M tape or screw bracket. Safely control volume, track skips, voice commands, and phone calls without taking your hands off the wheel.",
    features: [
      "10 programmable buttons mapped to any function on Android head unit",
      "Soft blue backlighting turns on with vehicle headlights",
      "Universal fit for Suzuki, Toyota, Honda, Daihatsu"
    ],
    inStock: true,
    tags: ["Steering Buttons", "Wireless", "LED Backlit", "10-Key", "Universal"],
    compatibleMakes: ["Toyota", "Honda", "Suzuki", "Kia", "Hyundai", "Changan"]
  },
  {
    id: "kd-acc-fascia-canbus-kit",
    name: "OEM Dedicated Dashboard Fascia Frame + Plug-and-Play CANBus Wire Kit",
    category: "accessories",
    badge: "Factory Finish",
    rating: 4.9,
    reviewsCount: 312,
    price: 4500,
    originalPrice: 6500,
    image: "assets/images/fascia_frame_kit.jpg",
    specs: {
      material: "High Grade Automotive ABS Polymer (Factory Match Texture)",
      size: 'Car-specific 9-inch or 10.1-inch precise dash molding',
      wiring: "100% Direct Plug-and-Play OEM Wire Grip Harness (No wire cutting)",
      canbus: "Includes Vehicle-Specific Digital CANBus Decoder Box",
      warranty: "1 Year Warranty"
    },
    shortDesc: "Vehicle-specific fascia panel frame and direct wire grip harness. Keeps factory car wiring intact with zero warranty voiding.",
    fullDesc: "Guarantees a 100% factory flush installation for your Android panel. Comes tailored for your exact car make, model, and year with CANBus decoder to retain factory steering buttons, reverse camera, door status, and climate feedback.",
    features: [
      "No wire cutting or splicing needed — preserves vehicle warranty",
      "Factory matched texture and piano black / matte grey trim",
      "Integrated hazard light, AC vent, and clips alignment"
    ],
    inStock: true,
    tags: ["Fascia Frame", "CANBus", "Plug & Play", "OEM Fit", "No Wire Cutting"],
    compatibleMakes: ["Toyota", "Honda", "Suzuki", "Kia", "Hyundai", "Changan", "MG", "Haval"]
  }
];

const TIKTOK_REELS_DATA = [
  {
    id: "reel-1",
    title: "Toyota Fortuner 12.3\" Tesla Panel & 360° Cam Live Demo",
    handle: "@cardecksolutions",
    views: "248.5K",
    likes: "18.2K",
    car: "Toyota Fortuner Legender",
    productTag: "Khurram Tesla-Style 12.3\" Vertical QLED",
    description: "Full cockpit transformation! Tesla screen installed with dual physical AC dials, 360 bird-eye view dynamic trajectory, and under-seat bass.",
    thumbnail: "assets/images/android_panel_tesla.jpg",
    videoBadge: "Viral 248K+"
  },
  {
    id: "reel-2",
    title: "Honda Civic RS 11th Gen Sound System & TS18 Upgrade",
    handle: "@cardecksolutions",
    views: "189.2K",
    likes: "14.6K",
    car: "Honda Civic 11th Gen",
    productTag: "Khurram Carbon Acoustic 6.5\" + DSP-8",
    description: "Insane sound clarity! Carbon fiber component speakers front & rear with MasterClass 8-channel DSP sound tuning.",
    thumbnail: "assets/images/component_speakers.jpg",
    videoBadge: "Viral 189K+"
  },
  {
    id: "reel-3",
    title: "Suzuki Alto & Cultus Full Package (Panel + BassMonster Sub)",
    handle: "@cardecksolutions",
    views: "312.8K",
    likes: "26.4K",
    car: "Suzuki Alto 660cc / Cultus",
    productTag: "Khurram BassMonster 10\" Slim Underseat Sub",
    description: "Zero trunk space wasted! BassMonster 800W placed under passenger seat with TS18 Android unit and steering buttons.",
    thumbnail: "assets/images/subwoofer_underseat.jpg",
    videoBadge: "Viral 312K+"
  },
  {
    id: "reel-4",
    title: "360° 3D Bird-Eye Camera Calibration on Toyota Corolla Grande",
    handle: "@cardecksolutions",
    views: "142.1K",
    likes: "11.8K",
    car: "Toyota Corolla Grande",
    productTag: "Khurram 360° 3D Panoramic 4-Cam Kit",
    description: "Step by step installation of 4 Sony Starvis cameras, automatic side blinker switching, and parking guidelines in action.",
    thumbnail: "assets/images/camera_360_system.jpg",
    videoBadge: "Viral 142K+"
  }
];

const CUSTOMER_REVIEWS = [
  {
    name: "Malik Usman Tariq",
    city: "Lahore (DHA Phase 6)",
    car: "Toyota Fortuner 2022",
    rating: 5,
    date: "August 2026",
    text: "Ordered the Tesla screen and 360 camera kit for my Fortuner. Installation in Lahore was completed smoothly by their recommended technician. The touch response is ultra-fast, wireless Apple CarPlay connects automatically within 3 seconds, and the 360 view has zero lag. Best car multimedia store in Pakistan!",
    verified: true,
    product: "12.3\" Tesla Screen + 360° 3D Kit"
  },
  {
    name: "Hamza Shafique",
    city: "Islamabad (F-10)",
    car: "Honda Civic X 2020",
    rating: 5,
    date: "July 2026",
    text: "TikTok pe @cardecksolutions ki video dekh kar WhatsApp pe rabta kiya tha. Khurram bhai was super cooperative, guided me on the TS18 4/64 panel and BassMonster underseat sub. Delivered to Islamabad in 24 hours via COD. Sound quality is unreal, bass vibrates the whole seat with zero trunk loss!",
    verified: true,
    product: "TS18 4/64 Panel + BassMonster 10\" Sub"
  },
  {
    name: "Zubair Ahmed Qureshi",
    city: "Karachi (Clifton)",
    car: "Suzuki Cultus 2023",
    rating: 5,
    date: "August 2026",
    text: "Installed the wireless steering buttons and 6.5\" carbon component speakers. The high frequency treble and mid-bass are crystal clear even without an amp. The steering buttons backlighting looks like original company fitted. Highly recommend Khurram Car Deck!",
    verified: true,
    product: "Carbon Component Speakers + Steering Kit"
  },
  {
    name: "Dr. Farhan Ali",
    city: "Faisalabad",
    car: "Kia Sportage FWD",
    rating: 5,
    date: "July 2026",
    text: "Got the 7862 8GB/128GB beast model. It's lighting fast, active fan keeps it completely cool even in 45°C Faisalabad afternoon heat, and Google Maps runs super smooth. 10/10 service and packaging.",
    verified: true,
    product: "Dominator 7862 (8GB+128GB)"
  }
];

const PAKISTAN_CITIES = [
  "Lahore", "Karachi", "Islamabad", "Rawalpindi", "Faisalabad", "Multan", "Peshawar",
  "Gujranwala", "Sialkot", "Quetta", "Hyderabad", "Bahawalpur", "Sargodha", "Abbottabad",
  "Gujrat", "Rahim Yar Khan", "Sahiwal", "Okara", "Wah Cantt", "Dera Ghazi Khan", "Mardan"
];

// Sound System Configurator Preset Packages
const SOUND_SYSTEM_PACKAGES = {
  stage1: {
    name: "Level 1: Daily Commuter Crystal Audio",
    discountPercent: 8,
    items: ["kd-panel-pro-2-32", "kd-spk-pro-coaxial-65", "kd-acc-steering-buttons"],
    recommendedFor: "Suzuki Alto, Cultus, Wagon R, City, Swift",
    description: "Quad-Core Android panel + Wireless CarPlay + 3-Way Door Speakers + Steering Buttons."
  },
  stage2: {
    name: "Level 2: Apex Audiophile Club Sound (Most Popular)",
    discountPercent: 12,
    items: ["kd-panel-ts18-4-64", "kd-spk-carbon-65", "kd-sub-underseat-10", "kd-acc-fascia-canbus-kit"],
    recommendedFor: "Corolla, Civic, Yaris, Sportage, Alsvin, Swift",
    description: "Octa-Core TS18 4/64 2K QLED + Carbon Fiber Component Speakers + 800W Underseat Active Subwoofer + OEM Canbus Frame."
  },
  stage3: {
    name: "Level 3: Dominator 360° Studio Cinema Pro",
    discountPercent: 15,
    items: ["kd-panel-7862-8-128", "kd-cam-360-3d-system", "kd-spk-carbon-65", "kd-sub-underseat-10", "kd-amp-venom-4ch", "kd-acc-fascia-canbus-kit"],
    recommendedFor: "Fortuner, Revo, Civic 11th Gen, Prado, Tucson, Sportage, MG HS",
    description: "Dominator 8GB/128GB + 360° 3D 4-Cam System + Carbon Components + Venom 1000W Amp + BassMonster Subwoofer."
  }
};
