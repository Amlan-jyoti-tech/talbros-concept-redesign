export type SegmentId =
  | "all"
  | "passenger"
  | "commercial"
  | "ev"
  | "two-three-wheeler"
  | "agri-offroad"
  | "industrial";

export interface ProductItem {
  id: string;
  name: string;
  division: string;
  divisionSlug: string;
  segments: Exclude<SegmentId, "all">[];
  mappingVerified: boolean;
  specs: string;
}

export const SEGMENTS: { id: SegmentId; label: string; note?: string }[] = [
  { id: "all", label: "All Segments" },
  { id: "passenger", label: "Passenger Vehicles" },
  { id: "commercial", label: "Commercial Vehicles" },
  { id: "ev", label: "Electric Vehicles" },
  { id: "two-three-wheeler", label: "Two & Three Wheelers" },
  { id: "agri-offroad", label: "Agricultural & Off-Road" },
  { id: "industrial", label: "Industrial" },
];

export const STATS = [
  {
    id: "gasket-established",
    value: "1956",
    label: "Gasket Manufacturing Established",
    subtext: "",
    verified: true,
  },
  {
    id: "employee-count",
    value: "2,000+",
    label: "Employees",
    subtext: "As stated on the current Talbros website; not independently verified.",
    verified: false,
  },
  {
    id: "manufacturing-plants",
    value: "9",
    label: "Manufacturing Plants",
    subtext: "As stated on the current Talbros website; not independently verified.",
    verified: false,
  },
  {
    id: "partners-worldwide",
    value: "120",
    label: "Partners Worldwide",
    subtext: "As stated on the current Talbros website; not independently verified.",
    verified: false,
  },
];

export const DIVISIONS = [
  {
    id: "sealing",
    name: "Talbros Sealing Division",
    shortName: "Sealing & NVH",
    type: "Core Division",
    established: "1956",
    summary:
      "Flagship division manufacturing gaskets, NVH heat shields, and precision plastic components for global OEMs and Tier-1 suppliers.",
    capabilities: [
      "In-house tool design, geometry generation & assembly simulation",
      "Hydraulic & pneumatic presses, rubber/plastic compression & injection moulding",
      "Cylinder head gasket line with Sanwa post-coating & in-house laser welding",
    ],
    products: [
      "Multi-layer steel (MLS) cylinder head gaskets",
      "Rubber edge & over-moulded gaskets",
      "Secondary gaskets",
      "NVH Heat shields (TA with Sanwa Packing, Japan)",
      "Plastic moulded components",
    ],
    certifications: ["IATF 16949", "ISO 14001", "ISO 45001"],
    markets: "HCV, LCV, Passenger Cars, Agri & Mining, Engineering, 2/3 Wheelers",
  },
  {
    id: "forging",
    name: "Talbros Forging Division",
    shortName: "Forgings",
    type: "Core Division",
    established: "[Figure under verification]",
    establishedNote: "Current site states 2005; Forging Division page states 2006.",
    summary:
      "Autonomous profit centre delivering full-cycle forged and machined components from process/tool design to SOP, converting sheet-metal and castings into single forgings.",
    capabilities: [
      "Component weight: 0.150 kg to 30 kg | Volumes: 200 to 1M parts/annum",
      "Forging, CNC machining, heat treatment, sub-assembly & tool manufacturing",
      "IoT systems, vision inspection, online SPC, Spectrometer, CMM & Micro Vickers",
    ],
    products: [
      "Vehicle towing solutions (towing hooks, recovery eyes & plates)",
      "Rear axle support brace",
      "Gear blanks & shafts",
      "Tube yokes, flange yokes, end yokes & yoke shafts",
      "Companion flanges & king pins with sub-assemblies",
      "Dump & eye ends for hydraulic cylinders",
    ],
    certifications: ["IATF 16949:2016", "ISO 14001"],
    markets: "Commercial Vehicles, Passenger Vehicles, EV, Agri, Off-Highway",
  },
  {
    id: "marelli-jv",
    name: "Marelli Talbros Chassis Systems Pvt. Ltd. (MTCS)",
    shortName: "Marelli Talbros JV",
    type: "50:50 Joint Venture (Italy)",
    established: "[Figure under verification]",
    establishedNote: "Current site states 2011; MTCS JV page states 2012.",
    summary:
      "50:50 JV with Marelli Suspension Systems Italy SpA. Tier-1 supplier offering in-house product design, CAE, and bench-test validation supported by Marelli Ride Dynamics.",
    capabilities: [
      "High-tensile steel & aluminium stamping presses",
      "Robotic MIG welding lines",
      "Special-purpose machining & assembly lines",
    ],
    products: [
      "EV cradles",
      "EV battery structural components",
      "Lower & upper control arm assemblies",
      "Rear suspension links & spring links",
      "Subframes & twist beam axles",
      "Wheel group assemblies & BIW brackets",
    ],
    certifications: [
      "IATF 16949:2016",
      "ISO 9001:2015",
      "ISO 14001",
      "ISO 45001",
      "ISO 27001",
      "ISO 50001:2018",
    ],
    markets: "Passenger Vehicles, Electric Vehicles (OEM Tier-1)",
  },
  {
    id: "marugo-jv",
    name: "Talbros Marugo Rubber Pvt. Ltd. (TMR)",
    shortName: "Talbros Marugo JV",
    type: "Joint Venture (Japan)",
    established: "2012",
    summary:
      "Collaboration with Marugo Rubber Industries, Japan for anti-vibration rubber-to-metal bonded parts and engineered hoses, backed by centralised R&D in Japan.",
    capabilities: [
      "150+ ton injection moulding & automated extrusion lines",
      "Automated degreasing, phosphating & adhesive spray with QR-code traceability",
      "Poka-Yoke quality controls across the entire value stream",
    ],
    products: [
      "Suspension bushes, strut mounts & engine mounts",
      "Muffler mounts, cabin/body mounts & bump stoppers",
      "Low-pressure & moulded hoses (air cleaner, intercooler, fuel filler, breather, purge, radiator, heater)",
    ],
    certifications: ["IATF 16949", "ISO 14001", "ISO 45001"],
    markets: "OEM Automotive Platforms [Detailed segment mapping: to be confirmed]",
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: "mls-gaskets",
    name: "Multi-Layer Steel (MLS) Cylinder Head Gaskets",
    division: "Talbros Sealing Division",
    divisionSlug: "sealing",
    segments: ["commercial", "passenger", "agri-offroad", "two-three-wheeler", "industrial"],
    mappingVerified: true,
    specs: "Sanwa post-coating technology | In-house laser welding",
  },
  {
    id: "heat-shields",
    name: "NVH Heat Shields",
    division: "Talbros Sealing Division",
    divisionSlug: "sealing",
    segments: ["commercial", "passenger", "agri-offroad", "two-three-wheeler", "industrial"],
    mappingVerified: true,
    specs: "Technical Agreement with Sanwa Packing Industry Co. Ltd. (Japan)",
  },
  {
    id: "rubber-plastic-gaskets",
    name: "Rubber Edge, Over-Moulded & Secondary Gaskets",
    division: "Talbros Sealing Division",
    divisionSlug: "sealing",
    segments: ["commercial", "passenger", "agri-offroad", "two-three-wheeler", "industrial"],
    mappingVerified: true,
    specs: "Compression & injection moulded",
  },
  {
    id: "ev-cradles",
    name: "EV Cradles & EV Battery Structural Components",
    division: "Marelli Talbros Chassis Systems (MTCS)",
    divisionSlug: "marelli-jv",
    segments: ["ev"],
    mappingVerified: true,
    specs: "High-tensile steel & aluminium | Robotic MIG welded | CAE validated",
  },
  {
    id: "control-arms",
    name: "Control Arm Assemblies, Subframes & Twist Beam Axles",
    division: "Marelli Talbros Chassis Systems (MTCS)",
    divisionSlug: "marelli-jv",
    segments: [],
    mappingVerified: false,
    specs: "[Segment mapping: to be confirmed]",
  },
  {
    id: "forged-driveline",
    name: "Gear Blanks, Shafts, Yokes & King Pins",
    division: "Talbros Forging Division",
    divisionSlug: "forging",
    segments: ["commercial", "passenger", "ev", "agri-offroad"],
    mappingVerified: true,
    specs: "0.150 kg – 30 kg | CNC machined & heat treated | Online SPC",
  },
  {
    id: "towing-hydraulics",
    name: "Towing Hooks, Axle Support Braces & Hydraulic Cylinder Ends",
    division: "Talbros Forging Division",
    divisionSlug: "forging",
    segments: ["commercial", "passenger", "ev", "agri-offroad"],
    mappingVerified: true,
    specs: "Single-piece forging conversion from sheet-metal/castings",
  },
  {
    id: "anti-vibration",
    name: "Suspension Bushes, Engine Mounts & Moulded Hoses",
    division: "Talbros Marugo Rubber (TMR)",
    divisionSlug: "marugo-jv",
    segments: [],
    mappingVerified: false,
    specs: "QR-code adhesive traceability | [Segment mapping: to be confirmed]",
  },
];

export const TIMELINE = [
  {
    id: "gasket-1956",
    year: "1956",
    title: "Gasket Manufacturing Established",
    detail: "First manufacturing plant commissioned in India, laying the foundation for Talbros Group.",
    conflictNote: null,
  },
  {
    id: "forging",
    year: "[Figure under verification]",
    title: "Talbros Forging Operations Commenced",
    detail: "The company timeline and Forging Division page list different commencement years.",
    conflictNote: "Current site states 2005; Forging Division states 2006.",
  },
  {
    id: "sanwa-2008",
    year: "2008",
    title: "Technical Agreement with Sanwa Packing (Japan)",
    detail: "Collaboration for NVH heat shields and post-coating technology for multi-layer steel gaskets.",
    conflictNote: null,
  },
  {
    id: "marelli",
    year: "[Figure under verification]",
    title: "Marelli Talbros Chassis Systems JV (Italy)",
    detail: "50:50 Joint Venture with Marelli Suspension Systems Italy SpA for chassis, suspension, and BIW components.",
    conflictNote: "Current site states 2011; MTCS JV page states 2012.",
  },
  {
    id: "marugo-2012",
    year: "2012",
    title: "Talbros Marugo Rubber JV (Japan)",
    detail: "Joint Venture with Marugo Rubber Industries, Japan for anti-vibration parts and engineered hoses.",
    conflictNote: null,
  },
];

export const LEADERSHIP = [
  { id: "naresh-talwar", name: "Naresh Talwar", role: "Director; Chairman 2000 to March 2026 [role transition: verify]", tenure: "55+ years in industry" },
  { id: "umesh-talwar", name: "Umesh Talwar", role: "Chairman effective 1 April 2026; earlier VC & MD [role transition: verify]", tenure: "48+ years" },
  { id: "varun-talwar", name: "Varun Talwar", role: "Vice-Chairman and MD [role transition: verify]", tenure: "Joined 2006" },
  { id: "anuj-talwar", name: "Anuj Talwar", role: "Managing Director [role transition: verify]", tenure: "Joined 2008" },
  { id: "vidur-talwar", name: "Vidur Talwar", role: "Director", tenure: "With Talbros since 2015" },
  { id: "navin-juneja", name: "Navin Juneja", role: "Director & Group CFO", tenure: "36+ years experience" },
  { id: "ashish-gupta", name: "Ashish Gupta", role: "CEO, Talbros Automotive Components Ltd.", tenure: "Executive Leadership" },
  { id: "suresh-sharma", name: "Suresh Sharma", role: "President, Gasket Division", tenure: "Business Head" },
  { id: "vivek-singh", name: "Vivek Singh", role: "President, Forging Division", tenure: "Business Head" },
  { id: "masaru-morisaki", name: "Masaru Morisaki", role: "Director, Talbros Marugo Rubber Pvt. Ltd.", tenure: "JV Board" },
  { id: "manish-khanna", name: "Manish Khanna", role: "Chief Financial Officer (CFO)", tenure: "Management Team" },
  { id: "seema-narang", name: "Seema Narang", role: "Company Secretary (FCS)", tenure: "Since Feb 2010" },
];

export const SEBI_CATEGORIES = [
  "AGM",
  "Annual Report",
  "Annual Return",
  "Audio/Video Recording of Earnings Call",
  "Board Meeting Intimation",
  "Brief Description of Directors and their Directorships",
  "Business Overview",
  "Codes and Policies",
  "Composition of Committees of the Board",
  "Contact Details of KMP",
  "Corporate Announcements (Reg. 30)",
  "Corporate Governance",
  "CSR",
  "Credit Ratings",
  "Familiarization Programmes for Independent Directors",
  "Earnings Call",
  "Email Address for Grievance Redressal",
  "Financial Information",
  "IEPF",
  "Investor Presentations",
  "Investor Relations",
  "MOA and AOA",
  "Newspaper Publication",
  "ODR",
  "Postal Ballot",
  "Press Release",
  "Quarterly Results",
  "Related Party Transactions",
  "Secretarial Compliance Report",
  "Shareholding Pattern",
  "Terms and Conditions for Appointment of Independent Directors",
  "Trading Window Closure",
  "Transcript of Earnings Call",
];

export const MEDIA_INTERVIEWS = [
  {
    id: "media-2026-02-12",
    date: "12 Feb 2026",
    title:
      "Talbros Automotive Components Reported A Steady Quarter With Strong Domestic Demand | Navin Juneja",
  },
  {
    id: "media-2025-11-17",
    date: "17 Nov 2025",
    title:
      "Talbros Automotive Q2: Decline In Revenue, GST Boost, Export Recovery & EV Gameplan!",
  },
  {
    id: "media-2025-06-11",
    date: "11 Jun 2025",
    title:
      "Talbros Automotive Stock Analysis: Is the Margin Uptick Sustainable? | Know Your Company",
  },
  {
    id: "media-2024-05-23",
    date: "23 May 2024",
    title: "Q4 Results Interview — Navin Juneja",
  },
  {
    id: "media-2024-04-18",
    date: "18 Apr 2024",
    title: "Eye On Debt Reduction Targets, Talbros Expecting Big Growth Globally",
  },
  { id: "media-2023-07-07", date: "7 Jul 2023", title: "Robust Order Pipeline" },
  { id: "media-2022-12-08", date: "8 Dec 2022", title: "Anuj Talwar with Zee Business" },
  { id: "media-2015-02-20", date: "20 Feb 2015", title: "Midcap Radar CFO interview" },
];