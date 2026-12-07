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
    value: "1956",
    label: "Year Founded",
    subtext: "70 years in automotive manufacturing",
    verified: true,
  },
  {
    value: "2,000+",
    label: "Employees",
    subtext: "Across group operations",
    verified: true,
  },
  {
    value: "9",
    label: "Manufacturing Plants",
    subtext: "[Figure under verification — 5 addresses listed]",
    verified: false,
  },
  {
    value: "120",
    label: "Partners Worldwide",
    subtext: "[Figure under verification]",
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
      "Flagship division manufacturing zero-defect gaskets, NVH heat shields, and precision plastic components for global OEMs and Tier-1 suppliers.",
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
    established: "2006 (Timeline states 2005 — under verification)",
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
    established: "2012 (Timeline states 2011 — under verification)",
    summary:
      "50:50 JV with Marelli Suspension Systems Italy SpA. Tier-1 supplier offering in-house product design, CAE, and bench-test validation supported by Marelli Ride Dynamics.",
    capabilities: [
      "High-tensile steel & aluminium stamping presses",
      "Robotic MIG welding lines",
      "Special-purpose machining & assembly lines",
    ],
    products: [
      "EV cradles & EV battery structural components",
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
    segments: ["passenger", "commercial", "agri-offroad", "two-three-wheeler", "industrial"],
    mappingVerified: true,
    specs: "Sanwa post-coating technology | In-house laser welding",
  },
  {
    id: "heat-shields",
    name: "NVH Heat Shields",
    division: "Talbros Sealing Division",
    divisionSlug: "sealing",
    segments: ["passenger", "commercial", "agri-offroad", "industrial"],
    mappingVerified: true,
    specs: "Technical Agreement with Sanwa Packing Industry Co. Ltd. (Japan)",
  },
  {
    id: "rubber-plastic-gaskets",
    name: "Rubber Edge, Over-Moulded & Secondary Gaskets",
    division: "Talbros Sealing Division",
    divisionSlug: "sealing",
    segments: ["passenger", "commercial", "two-three-wheeler", "agri-offroad", "industrial"],
    mappingVerified: true,
    specs: "Compression & injection moulded | Zero-defect OE standard",
  },
  {
    id: "ev-cradles",
    name: "EV Cradles & Battery Structural Components",
    division: "Marelli Talbros Chassis Systems (MTCS)",
    divisionSlug: "marelli-jv",
    segments: ["ev", "passenger"],
    mappingVerified: true,
    specs: "High-tensile steel & aluminium | Robotic MIG welded | CAE validated",
  },
  {
    id: "control-arms",
    name: "Control Arm Assemblies, Subframes & Twist Beam Axles",
    division: "Marelli Talbros Chassis Systems (MTCS)",
    divisionSlug: "marelli-jv",
    segments: ["passenger", "ev"],
    mappingVerified: true,
    specs: "Bench-test validated via Marelli Ride Dynamics",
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
    segments: ["commercial", "agri-offroad"],
    mappingVerified: true,
    specs: "Single-piece forging conversion from sheet-metal/castings",
  },
  {
    id: "anti-vibration",
    name: "Suspension Bushes, Engine Mounts & Moulded Hoses",
    division: "Talbros Marugo Rubber (TMR)",
    divisionSlug: "marugo-jv",
    segments: ["passenger", "commercial"],
    mappingVerified: false,
    specs: "QR-code adhesive traceability | [Segment mapping: to be confirmed]",
  },
];

export const TIMELINE = [
  {
    year: "1956",
    title: "Gasket Manufacturing Established",
    detail: "First manufacturing plant commissioned in India, laying the foundation for Talbros Group.",
    conflictNote: null,
  },
  {
    year: "2005 / 2006",
    title: "Talbros Forging Operations Commenced",
    detail: "Dedicated forging and precision machining division launched to serve domestic and export OEMs.",
    conflictNote: "Source discrepancy: Company timeline lists 2005; Forging Division page states 2006.",
  },
  {
    year: "2008",
    title: "Technical Agreement with Sanwa Packing (Japan)",
    detail: "Collaboration for NVH heat shields and post-coating technology for multi-layer steel gaskets.",
    conflictNote: null,
  },
  {
    year: "2011 / 2012",
    title: "Marelli Talbros Chassis Systems JV (Italy)",
    detail: "50:50 Joint Venture with Marelli Suspension Systems Italy SpA for chassis, suspension, and BIW components.",
    conflictNote: "Source discrepancy: Company timeline lists 2011; MTCS JV page states 2012.",
  },
  {
    year: "2012",
    title: "Talbros Marugo Rubber JV (Japan)",
    detail: "Joint Venture with Marugo Rubber Industries, Japan for anti-vibration parts and engineered hoses.",
    conflictNote: null,
  },
];

export const LEADERSHIP = [
  { name: "Naresh Talwar", role: "Director (Chairman 2000 – March 2026)", tenure: "55+ years in industry" },
  { name: "Umesh Talwar", role: "Chairman (Effective 1 April 2026; earlier VC & MD)", tenure: "48+ years in industry" },
  { name: "Varun Talwar", role: "Vice-Chairman & Managing Director", tenure: "Joined 2006" },
  { name: "Anuj Talwar", role: "Managing Director", tenure: "Joined 2008" },
  { name: "Vidur Talwar", role: "Director", tenure: "With Talbros since 2015" },
  { name: "Navin Juneja", role: "Director & Group CFO", tenure: "36+ years experience" },
  { name: "Ashish Gupta", role: "CEO, Talbros Automotive Components Ltd.", tenure: "Executive Leadership" },
  { name: "Suresh Sharma", role: "President, Gasket Division", tenure: "Business Head" },
  { name: "Vivek Singh", role: "President, Forging Division", tenure: "Business Head" },
  { name: "Masaru Morisaki", role: "Director, Talbros Marugo Rubber Pvt. Ltd.", tenure: "JV Board" },
  { name: "Manish Khanna", role: "Chief Financial Officer (CFO)", tenure: "Management Team" },
  { name: "Seema Narang", role: "Company Secretary (FCS)", tenure: "Since Feb 2010" },
];

export const SEBI_CATEGORIES = [
  "Annual Report",
  "Quarterly Results",
  "Investor Presentations",
  "Earnings Call Audio/Video & Transcripts",
  "Shareholding Pattern",
  "Corporate Governance Reports",
  "Corporate Announcements (Reg. 30)",
  "Board Meeting Intimations",
  "Related Party Transactions",
  "Credit Ratings",
  "AGM & Postal Ballot Notices",
  "Policies, Codes & KMP Contact Details",
];