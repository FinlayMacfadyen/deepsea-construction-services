// Site content for Deepsea Construction Services Ltd.
// Sourced from website-content.json. Fields marked FILL_IN below are placeholders
// — replace with verified business details before publishing.

export const company = {
  name: "Deepsea Construction Services",
  tagline: "Offshore & subsea construction management and client representation",
  summary:
    "An independent subsea and offshore construction consultancy providing senior client representation, offshore construction management and field engineering across renewables, oil & gas, and subsea cable, pipeline and decommissioning projects worldwide.",
  founderName: "Finlay Macfadyen", // FILL_IN — confirm public-facing name
  basedIn: "Aberdeen, Scotland, UK", // FILL_IN — confirm
  contact: {
    email: "contact@meridiansubsea.com", // FILL_IN
    phone: "+44 (0)1224 000 000", // FILL_IN
    linkedin: "https://www.linkedin.com/", // FILL_IN
  },
};

export const heroStats = [
  { value: "25+", label: "Years offshore" },
  { value: "18+", label: "Major campaigns" },
  { value: "Global", label: "Theatres of operation" },
];

export type Service = {
  title: string;
  description: string;
};

export const services: Service[] = [
  {
    title: "Offshore Client / Employer's Representative",
    description:
      "Senior offshore representation safeguarding the client's interests across construction, installation and survey scopes, from mobilisation through to as-built sign-off.",
  },
  {
    title: "Offshore Construction Management",
    description:
      "Day-to-day management of vessel-based construction operations, third-party charters, offshore workshops and sub-contractor personnel.",
  },
  {
    title: "Subsea Cable & Umbilical Installation",
    description:
      "Oversight of HVDC, HV power, fibre-optic and umbilical loadout, lay, shore-pull, jointing and burial, including carousel and reel operations.",
  },
  {
    title: "Pipeline Construction & Stabilisation",
    description:
      "Pipelay support, crossings, ploughing, rock placement, boulder clearance and over-winter stabilisation works with associated survey programmes.",
  },
  {
    title: "Platform, Jacket & Module Installation",
    description:
      "Installation and decommissioning of platforms, jackets, topsides, decks, risers and spools, including heavy-lift module installation towers.",
  },
  {
    title: "Diving & ROV Operations Oversight",
    description:
      "Supervision of surface and saturation diving, ROV operations and remote intervention tooling for installation, inspection and intervention.",
  },
  {
    title: "Offshore Renewables Installation",
    description:
      "Fixed and floating offshore wind support: foundations, piling, grouting, jacket and turbine installation, moorings, hook-ups and inter-array cabling.",
  },
  {
    title: "Survey & Geotechnical Support",
    description:
      "Management of site surveys, geotechnical works, seabed intervention and inspection programmes.",
  },
];

export type Sector = {
  name: string;
  blurb: string;
  points: string[];
};

export const sectors: Sector[] = [
  {
    name: "Oil & Gas",
    blurb:
      "Construction, installation and decommissioning support across platforms, pipelines and subsea infrastructure in mature and frontier basins.",
    points: [
      "Platform, jacket & module installation",
      "Pipelay support & stabilisation",
      "Diving, ROV & remote intervention",
      "Decommissioning to cleared seabed",
    ],
  },
  {
    name: "Offshore Renewables",
    blurb:
      "Fixed and floating offshore wind, from foundation installation through to tow-out, hook-up and inter-array cabling.",
    points: [
      "Foundations, piling & grouting",
      "Jacket & turbine installation",
      "Floating wind tow-out & moorings",
      "Export & inter-array cable burial",
    ],
  },
  {
    name: "Subsea Cables & Interconnectors",
    blurb:
      "HVDC, HV power and fibre-optic systems — loadout, lay, shore-pull, jointing and burial for interconnector and export campaigns.",
    points: [
      "HVDC & HV power cable lay",
      "Fibre-optic & umbilical installation",
      "Shore pulls & lay-away",
      "Offshore jointing & burial",
    ],
  },
];

export type Project = {
  client: string;
  role: string;
  period: string;
  duration: string;
  location: string;
  vessel?: string;
  sector: string;
  scope: string;
};

export const projects: Project[] = [
  {
    client: "Nexans Norge AS",
    role: "Client Representative / Offshore Manager",
    period: "Apr 2025 – Mar 2026",
    duration: "1 yr",
    location: "Ireland / USA (Charleston)",
    vessel: "CLV Calypso",
    sector: "Renewables / Interconnector",
    scope:
      "Employer's Representative onboard CLV Calypso for the Celtic Interconnector (HVDC and bundled fibre-optic cable installation) and Empire Wind 1 (single HVDC cable loadout, installation and HVDC jointing).",
  },
  {
    client: "EDF Renewables UK & Ireland",
    role: "Client Representative",
    period: "Dec 2024",
    duration: "1 mo",
    location: "United Kingdom",
    sector: "Renewables",
    scope: "Client oversight of a windfarm subsea inspection programme.",
  },
  {
    client: "Boskalis Offshore Energy",
    role: "Field Engineer",
    period: "Jul 2024 – Aug 2024",
    duration: "2 mos",
    location: "Providence, Rhode Island, USA",
    vessel: "HLV Transshelf",
    sector: "Renewables",
    scope:
      "Cable transpooling operations (Ocean Winds) — 96 km from two 10k-tonne carousels to HLV Transshelf.",
  },
  {
    client: "Nexans",
    role: "Operations Engineer",
    period: "Apr 2024 – Jul 2024",
    duration: "4 mos",
    location: "UK (Remote)",
    sector: "Renewables",
    scope:
      "Project support for HV windfarm installations, attached to Orkney Link and East Anglia 2.",
  },
  {
    client: "RWE",
    role: "Client / Employer's Representative",
    period: "Oct 2023 – Feb 2024",
    duration: "5 mos",
    location: "Sofia Windfarm",
    sector: "Renewables",
    scope: "Sofia Windfarm export power cable burial project.",
  },
  {
    client: "ScottishPower",
    role: "Client Representative",
    period: "Apr 2023 – Oct 2023",
    duration: "7 mos",
    location: "France (St. Brieuc)",
    sector: "Renewables",
    scope:
      "Offshore client representation for foundations, drilling, piling, grouting and jacket installations at the St. Brieuc windfarm development.",
  },
  {
    client: "MCS",
    role: "Offshore Construction Manager",
    period: "Feb 2023 – Mar 2023",
    duration: "2 mos",
    location: "Haifa, Israel",
    vessel: "MPV Everest",
    sector: "Survey / Renewables",
    scope:
      "OCM onboard MPV Everest for surface and subsea LIDAR, moorings and acoustic array installation.",
  },
  {
    client: "Eni",
    role: "Client Representative",
    period: "Oct 2022 – Dec 2022",
    duration: "3 mos",
    location: "Sicily, Italy & Tunisia",
    sector: "Oil & Gas",
    scope: "Baraka & Maamoura pipeline surveys and shallow diving operations.",
  },
  {
    client: "Enshore Subsea",
    role: "Client Representative",
    period: "Sep 2022 – Oct 2022",
    duration: "2 mos",
    location: "Black Sea, Türkiye",
    sector: "Subsea Cable",
    scope: "Combined umbilical / power cable shore pull and lay-away.",
  },
  {
    client: "PSE Kinsale Energy Ltd",
    role: "Offshore Client Representative (Platform Decommissioning)",
    period: "Apr 2022 – Sep 2022",
    duration: "6 mos",
    location: "County Cork, Ireland",
    vessel: "DSV Thialf (HMC charter)",
    sector: "Oil & Gas / Decommissioning",
    scope:
      "Decommissioning of two gas platforms — topsides and subsea to cleared seabed.",
  },
  {
    client: "Umwelt Klimaschutz",
    role: "Works Manager / Client Representative",
    period: "Aug 2021 – Nov 2021",
    duration: "4 mos",
    location: "Baltic Sea",
    sector: "Pipeline",
    scope:
      "Rock placement operations, pipeline stabilisation works and associated survey works.",
  },
  {
    client: "Nord Stream 2",
    role: "Client Representative (Subsea Construction)",
    period: "Nov 2020 – Aug 2021",
    duration: "10 mos",
    location: "Baltic Sea",
    sector: "Pipeline",
    scope:
      "Oversight of pipelay support, survey works and seabed intervention / pipeline stabilisation.",
  },
  {
    client: "Alcatel Submarine Networks",
    role: "Client Representative (Subsea Cable Installation)",
    period: "Jul 2020 – Nov 2020",
    duration: "5 mos",
    location: "Johan Sverdrup, Norway",
    sector: "Subsea Cable / Oil & Gas",
    scope:
      "Oversight of PRM (fibre-optic) system installation and DCFO cable installation.",
  },
  {
    client: "BOURBON / EDPR",
    role: "Offshore Construction Manager (Floating Wind)",
    period: "May 2020 – Jun 2020",
    duration: "2 mos",
    location: "Porto, Portugal",
    vessel: "WindFloat Atlantic",
    sector: "Renewables",
    scope:
      "Floating offshore turbine tow-out, positioning, moorings installation and hook-ups, plus 66 kV inter-connector cable installation, termination and hook-up, including sub-contractor personnel management.",
  },
  {
    client: "Nord Stream 2 AG",
    role: "Client Representative (Subsea Construction & Pipelay Support)",
    period: "May 2018 – Jul 2020",
    duration: "2 yrs 3 mos",
    location: "Baltic Sea / Zurich, Switzerland",
    vessel: "Pioneering Spirit",
    sector: "Pipeline",
    scope:
      "Ploughing operations for 48\" trunk lines (Deep Ocean AM1500 plough), pipeline stabilisation, diving operations and installation of heavy-lift buoyancy clamps, plus Pioneering Spirit heavy-pipelay pre-commissioning, welder qualifications and pipehandling system testing for 48\" pipelay.",
  },
  {
    client: "ENI Congo",
    role: "Offshore Client Representative (Jacket & Module Installation)",
    period: "Sep 2016 – Apr 2018",
    duration: "1 yr 8 mos",
    location: "Pointe-Noire, Republic of Congo",
    sector: "Oil & Gas",
    scope:
      "Surface and saturation diving, ROV operations, two platform installations plus decks, two trunk-line installations, intra-field pipelines, riser installations and associated spools and pre-commissioning.",
  },
  {
    client: "EDPR UK Limited",
    role: "Offshore Client Representative (LIDAR & Diving Ops)",
    period: "Jun 2016 – Sep 2016",
    duration: "4 mos",
    location: "Esbjerg & Moray Firth, UK",
    vessel: "Bold Tern (DP2 jack-up)",
    sector: "Renewables",
    scope:
      "ROV and diving intervention for LIDAR mast repair at the Moray East development.",
  },
  {
    client: "Technip UK Limited",
    role: "Offshore Construction Manager",
    period: "Jun 2001 – Mar 2016",
    duration: "14 yrs 10 mos",
    location: "Global (Norway, West Africa, India, UK)",
    vessel: "North Sea Giant",
    sector: "Oil & Gas",
    scope:
      "OCM onboard North Sea Giant for the Åsgard gas compression project and field re-development — flexi-lay (carousels and reels), heavy spool and structure installation, and vessel conversion to fit two module installation towers, with subsequent installation of module Trains 1 and 2. Also general DP2/DP3 third-party charter vessel management with offshore workshops, ROV ops, remote intervention tooling, subsea positioning, flexible lay, moorings and riser installation.",
  },
];

export const capabilitiesNote = [
  "DP2 / DP3 vessel management",
  "HVDC & fibre-optic jointing",
  "Cable loadout & installation",
  "Pipelay support & stabilisation",
  "Rock placement & seabed intervention",
  "Platform & module installation",
  "Surface & saturation diving",
  "ROV & remote intervention",
  "Floating wind tow-out & hook-up",
  "Survey, geotechnical & boulder clearance",
];

export const credentials = {
  experienceSummary:
    "25+ years of offshore construction and client representation experience across the North Sea, West Africa, Mediterranean, Baltic, Atlantic and US East Coast.",
  certifications: ["BOSIET / HUET", "IMIST"],
  founderBio:
    "Deepsea Construction Services is led by a senior offshore construction manager and client representative with a quarter-century of vessel-based delivery — from the Åsgard gas compression project aboard North Sea Giant to HVDC interconnector and floating-wind campaigns across the Atlantic. The practice brings operator-grade oversight to construction, installation, diving and survey scopes worldwide.",
};

// ---- C-Tecnics / Equipment page ----

export const ctecnics = {
  sectionTitle: "Authorised C-Tecnics Distributor",
  partner: {
    name: "C-Tecnics Ltd",
    about:
      "Aberdeen-based designer and manufacturer of subsea electronics — underwater cameras, lighting, lasers, diver communications and subsea video systems — with around 40 years of experience supplying the marine science, diving, ROV, search & rescue, military and hyperbaric sectors.",
    website: "https://c-tecnics.com",
    relationship: "Authorised distributor", // FILL_IN — confirm exact term with C-Tecnics
  },
  applications: [
    "Marine science",
    "Commercial diving",
    "ROV",
    "Search & rescue",
    "Military / defence",
    "Hyperbaric",
  ],
  categories: [
    {
      category: "Subsea Cameras",
      description:
        "Rugged underwater inspection and HD video cameras, including digital stills and dual video/stills units, in titanium and aluminium housings.",
      models: ["CT3022 Digital Stills Camera", "CT3023 Dual Video & Stills Camera"],
    },
    {
      category: "Subsea Lighting",
      description:
        "High-power underwater LED lights for a range of subsea lighting arrangements.",
      models: ["CT4011 DC/AC LED Light (24V DC, 110/230V AC)", "CT4015 Flashgun"],
    },
    {
      category: "Subsea Lasers",
      description:
        "Compact solid-state lasers for highlighting and identification, or paired for calibrated scaling and ranging measurement.",
      models: ["CT4005 Subsea Laser", "C-Laser module"],
    },
    {
      category: "Subsea Video Systems",
      description:
        "Complete portable and fixed video and recording systems for real-time viewing and recording of camera images, with on-screen serial/NMEA data overlay.",
      models: ["C-Vision Subsea Video System", "C-Vision HD", "C-Vision Solo", "C-Vision Nano"],
    },
    {
      category: "Diver Communications",
      description:
        "Diver and tender communications systems, including integrated video-and-comms units for the diving market.",
      models: ["C-Vision (2-diver video & communications system)"],
    },
  ],
};
