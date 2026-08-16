import type {
  Challenge,
  Track,
  DaySchedule,
  Partner,
  Speaker,
  Stakeholder,
  Coordinator,
  Outcome,
} from "@/types";

export const WORKSHOP = {
  name: "Coast Connect Workshop 2026",
  tagline: "Coastal Shipping Act, 2025 — Navigating India's Maritime Future",
  subtitle:
    "Navigating India's Maritime Future through Global Collaboration in Coastal Shipping, Fisheries, Maritime Technology, Law and Sustainable Blue Economy",
  date: "22–23 August 2026",
  venue: "Gujarat Maritime University, Gandhinagar, Gujarat",
  venueShort: "GMU, Gandhinagar",
  registrationUrl: "/register",
  contactEmail: "chandrakant.upadhyay@gmu.edu.in",
  mapEmbedUrl:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6448.492288630587!2d72.6607858!3d23.1528352!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e81cd6725f58b%3A0x355172bb55efb4fd!2sGujarat%20Maritime%20University!5e1!3m2!1sen!2sin!4v1779988032617!5m2!1sen!2sin",
   leadOrganizations: [
    "Gujarat Maritime University (GMU), Gandhinagar, Gujarat",
    "Directorate General of Maritime Administration (DGMA)",
  ],
  patron: "Prof. (Dr.) S. Shanthakumar",
} as const;
export const WHY_IT_MATTERS =
  "The workshop tracks are redesigned directly in line with the provisions, implementation requirements, and strategic vision of the Coastal Shipping Act, 2025. The revised structure integrates maritime law, coastal logistics, vessel licensing, digital monitoring systems, fisheries governance, maritime security, inland waterway integration, and sustainability.";

export const CHALLENGES: Challenge[] = [
  {
    number: "01",
    name: "Logistics Cost Crisis",
    detail:
      "India's logistics cost is ~13–14% of GDP vs global benchmark of 8%. Coastal shipping can absorb 15–20% of surface freight. Annual logistics spend exceeds ₹14 trillion.",
    tracks: "Track A",
  },
  {
    number: "02",
    name: "Multi-Regulatory Complexity",
    detail:
      "Coastal shipping previously operated under 7+ overlapping statutes. The 2025 Act consolidates these but implementation requires deep legal literacy.",
    tracks: "Track B",
  },
  {
    number: "03",
    name: "Digital Infrastructure Gap",
    detail:
      "Only 34% of Indian ports have adequate digital infrastructure. Real-time vessel monitoring, AIS integration, and e-documentation are prerequisites for supply-chain security.",
    tracks: "Track C",
  },
  {
    number: "04",
    name: "Fisheries & Livelihood at Stake",
    detail:
      "Over 4.2 million small-scale fishers operate in Indian coastal waters. New shipping corridors and sea-lane designations directly affect their safety and livelihoods.",
    tracks: "Track D",
  },
  {
    number: "05",
    name: "Cabotage & Competitiveness",
    detail:
      "The Act's revised cabotage framework reserves coastal trade for Indian-flagged vessels. The workshop debates whether protecting domestic shipping at higher freight rates ultimately harms Indian exporters.",
    tracks: "Tracks A & B",
  },
  {
    number: "06",
    name: "Workforce & Skill Deficit",
    detail:
      "Growth in coastal shipping will require 80,000+ additional certified crew by 2035.",
    tracks: "All Tracks",
  },
];

export const TRACKS: Track[] = [
  {
    letter: "A",
    title: "Logistics Cost Crisis & Port Infrastructure",
    moderator: "Mr. Ravikanth, CEO, Logistics Sector Skill Council",
    description:
      "Examines the operational, commercial, and institutional dimensions of implementing the Coastal Shipping Act from port readiness and PPP models to supply-chain integration and human resource strategy.",
    focusAreas: [
      { text: "Port infrastructure gaps and readiness assessments" },
      { text: "PPP models for coastal terminal development" },
      { text: "Freight rate competitiveness vs road and rail" },
      { text: "Crew certification, recruitment, and retention" },
      { text: "Multimodal integration and last-mile connectivity" },
      {
        text: "Blue Economy: coastal shipping's role in India's $1 trillion target",
      },
    ],
    color: "#0B2545",
  },
  {
    letter: "B",
    title: "Multi-Regulatory Complexity",
    moderator: "To be announced",
    description:
      "Unpacks the statutory provisions of the Act, cabotage rules, vessel registration, coastal zone regulations, dispute resolution, and alignment with international maritime law, including UNCLOS and IMO conventions.",
    focusAreas: [
      { text: "Key provisions and repeals under the 2025 Act" },
      { text: "Cabotage relaxation and Indian-flag vessel incentives" },
      { text: "Coastal zone demarcation and exclusive fishing rights" },
      { text: "Foreign vessel licensing and bilateral agreements" },
      { text: "Liability regime and marine insurance framework" },
      { text: "Dispute resolution: maritime arbitration and tribunals" },
    ],
    color: "#13395E",
  },
  {
    letter: "C",
    title: "Digital Infrastructure Gap",
    moderator: "To be announced",
    description:
      "Focuses on the digital infrastructure to operationalise the Act — AIS/VMS systems, port community systems, cybersecurity, AI-assisted route optimisation, and smart surveillance for national security compliance.",
    focusAreas: [
      { text: "AIS and VMS for 24x7 coastal vessel monitoring" },
      {
        text: "Port Community Systems and single-window documentation",
      },
      { text: "Blockchain for cargo and vessel records" },
      { text: "AI and ML in route optimisation and weather routing" },
      { text: "Cybersecurity for maritime digital infrastructure" },
      { text: "IoT-enabled low-cost transponders for sub-500GT vessels" },
    ],
    color: "#1B4D77",
  },
  {
    letter: "D",
    title: "Fisheries & Livelihood at Stake",
    moderator: "Dr. Nikita Gopal, Scientist D, CMFRI",
    description:
      "Addresses the direct and indirect impact on India's 4.2 million marine fishers — sea-lane conflicts, registration of traditional craft, access to fishing grounds, safety standards, and BOBP's regional framework.",
    focusAreas: [
      {
        text: "Sea-lane designation and impact on traditional fishing zones",
      },
      {
        text: "Registration and safety norms for small and non-mechanised craft",
      },
      { text: "CIFNET-led capacity building under new safety standards" },
      {
        text: "BOBP-IGO regional cooperation: Bay of Bengal trans-boundary fisheries",
      },
      {
        text: "Collision risks between commercial vessels and fishing boats",
      },
      { text: "Fish landing centres as multi-modal coastal nodes" },
    ],
    color: "#236190",
  },
];

export const SCHEDULE_DAY1: DaySchedule = {
  day: 1,
  title: "Day 1 — Foundations, Maritime Law & Management",
  subtitle:
    "Legal framework | Policy landscape | Port management | Fisheries impact assessment",
  sessions: [
    {
      time: "09:00 – 09:15",
      track: "Registration",
      title: "Registration & Welcome Tea",
      description:
        "Delegates collect materials, badges, and programme booklets.",
      speakers: "",
    },
    {
      time: "09:15 – 10:30",
      track: "Plenary",
      trackBadge: "Inaugural",
      title:
        "Inaugural Ceremony & Keynote: Coastal Shipping Act 2025 — A Paradigm Shift in Domestic Maritime Policy",
      description:
        "Lamp lighting. Welcome address by GMU Vice-Chancellor Prof. (Dr.) S. Shanthakumar. Keynote by senior DGMA representative. Context-setting: India's coastline has been revised to 11,098.81 km, it has 13 major ports, and there is an opportunity to shift 15–20% of surface freight to sea.",
      speakers:
        "GMU Vice-Chancellor | DGMA (Guest of Honour) | Gujarat Maritime Board",
    },
    {
      time: "10:30 – 11:45",
      track: "Track B",
      trackBadge: "B",
      title:
        "Session 1: Decoding the Coastal Shipping Act 2025 — Provisions, Repeals & Compliance Architecture",
      description:
        "Clause-by-clause walkthrough: vessel classification, cabotage provisions, licensing hierarchy, coastal zone definitions, and repeal of earlier ordinances. Focus on enforcement mechanisms, penalties, and transitional provisions.",
      speakers: "DGMA | GMU",
    },
    {
      time: "11:45 – 12:00",
      track: "Break",
      title: "Tea Break & Networking",
      description: "",
      speakers: "",
    },
    {
      time: "12:00 – 13:15",
      track: "Track A",
      trackBadge: "A",
      title:
        "Session 2: Port Readiness & Supply-Chain Integration — Are India's Ports Ready?",
      description:
        "Infrastructure gaps, berth availability, mechanisation, hinterland connectivity and the business case for PPP investment. CML presents logistics cost modelling for coastal-vs-road corridors.",
      speakers:
        "Major Port Authority | Inland Waterways | Logistics Industry Representative",
    },
    {
      time: "13:15 – 14:00",
      track: "Break",
      title: "Lunch Break",
      description: "",
      speakers: "",
    },
    {
      time: "14:00 – 15:15",
      track: "Track D",
      trackBadge: "D",
      title:
        "Session 3: Fisheries at the Crossroads — Impact Assessment on Coastal Fishing Communities",
      description:
        "CIFNET presents an analysis of how new registration norms apply to 4.2 million artisanal fishers (most under 20 GT). BOBP-IGO presents transboundary implications for Bay of Bengal fishers.",
      speakers:
        "CIFNET Director | BOBP-IGO Programme | National Fisheries Development Board | Fisher Community Representative",
    },
    {
      time: "15:15 – 16:30",
      track: "Track B",
      trackBadge: "B",
      title:
        "Session 4: Panel Discussion — Cabotage, Foreign Vessels & India's Competitive Position",
      description:
        "Panel debates whether protecting Indian-flag vessels at higher freight rates harms exporters and what UNCLOS/bilateral obligations require.",
      speakers:
        "FIEO / Exporter Representative | Indian National Shipowners' Association | GMU | IMO Correspondent India",
    },
    {
      time: "16:30 – 16:45",
      track: "Break",
      title: "Tea Break",
      description: "",
      speakers: "",
    },
    {
      time: "16:45 – 17:45",
      track: "Plenary",
      trackBadge: "All",
      title: "Cross-Track Synthesis: Day 1 Findings & Open Q&A",
      description:
        "Rapporteurs from each track summarise key findings. Open floor discussion identifying consensus and tension across management, legal, and fisheries perspectives. Working groups formed for Day 2 breakout sessions.",
      speakers: "All Track Rapporteurs | Open Q&A — All Delegates",
    },
    {
      time: "19:00 – 21:00",
      track: "Evening",
      title: "Networking Dinner",
      description: "Hosted by Gujarat Maritime University.",
      speakers: "",
    },
  ],
};

export const SCHEDULE_DAY2: DaySchedule = {
  day: 2,
  title: "Day 2 — Technology, Innovation & Stakeholder Action",
  subtitle:
    "Digital maritime systems | AI / IoT | Fisheries integration | Policy recommendations",
  sessions: [
    {
      time: "09:00 – 09:15",
      track: "Plenary",
      title: "Recap of Day 1 & Overview of Day 2 Agenda",
      description:
        "Summary of deliberations. Introduction to technology track and breakout working group format.",
      speakers: "",
    },
    {
      time: "09:15 – 10:30",
      track: "Track C",
      trackBadge: "C",
      title:
        "Session 5: Digital Nervous System for Coastal Shipping — AIS, VMS, Port Community Systems & National Maritime Data Hub",
      description:
        "IITs present a National Coastal Vessel Monitoring Architecture integrating AIS, ISRO RISAT data, and port entry systems. IITs demonstrate a prototype Port Community System with blockchain-based Act-of-lading.",
      speakers:
        "IITs AIS Architecture | IITs Blockchain PoC | NIC Maritime Division",
    },
    {
      time: "10:30 – 10:45",
      track: "Break",
      title: "Tea Break",
      description: "",
      speakers: "",
    },
    {
      time: "10:45 – 12:00",
      track: "Track C",
      trackBadge: "C",
      title:
        "Session 6: AI, IoT & Smart Ports — Operationalising the Act's Monitoring Mandate",
      description:
        "IITs present low-cost IoT transponder solutions for sub-500GT vessels. IITs demonstrate AI-based anomaly detection for unauthorised coastal vessel activity. Roundtable on cybersecurity threats to maritime digital infrastructure.",
      speakers: "IITs | Indian Coast Guard Technology | Cybersecurity",
    },
    {
      time: "12:00 – 13:00",
      track: "Track D",
      trackBadge: "D",
      title:
        "Session 7: CIFNET & BOBP Roundtable — Skilling Fishers for the Coastal Shipping Era",
      description:
        "CIFNET presents its revised curriculum. BOBP-IGO shares the Bay of Bengal Regional Safety Agreement and how it interacts with India's new domestic law. Discussion on fish landing centres as multi-modal coastal nodes.",
      speakers:
        "CIFNET Director-General | BOBP-IGO Regional Programme Lead | Ministry of Fisheries Representative | State Fisheries Department",
    },
    {
      time: "13:00 – 14:00",
      track: "Break",
      title: "Lunch Break",
      description: "",
      speakers: "",
    },
    {
      time: "14:00 – 15:30",
      track: "Plenary",
      trackBadge: "All",
      title:
        "Session 8: Breakout Working Groups — Drafting Stakeholder Recommendations",
      description:
        "Four cross-functional working groups prepare briefs outlining 5-point recommendations. Groups mix industry, academia, government, and community voices.",
      speakers:
        "WG-1: Legal Reforms & Implementation Rules | WG-2: Port Infrastructure & PPP | WG-3: Technology Standards & Digital Infrastructure | WG-4: Fisheries & Community Safeguards",
    },
    {
      time: "15:30 – 16:30",
      track: "Plenary",
      trackBadge: "All",
      title:
        "Session 9: Working Group Presentations & Integrated Policy Brief Discussion",
      description:
        "Each working group presents its 5-point recommendations. Plenary consolidates into a joint policy brief to be submitted to MoPSW, DGMA, and Ministry of Fisheries.",
      speakers: "",
    },
    {
      time: "16:30 – 16:45",
      track: "Break",
      title: "Tea Break",
      description: "",
      speakers: "",
    },
    {
      time: "16:45 – 17:30",
      track: "Valedictory",
      title: "Valedictory Ceremony — Policy Brief Adoption",
      description:
        "Formal adoption of the Workshop Policy Brief. Certificate distribution. Vote of thanks. Formal close.",
      speakers:
        "GMU Vice-Chancellor | DGMA Representative | All Partner Institution Heads",
    },
  ],
};

export const PARTNERS: Partner[] = [
  {
    name: "Indian Register of Shipping",
    shortName: "IRS",
    representative: "Amit Bhatnagar, Head IRCLASS Academy, Indian Register of Shipping",
    confirmed: true,
    color: "#0B2545",
    logoUrl: "/irs.jpeg",
    photoUrl: "/irs.jpeg",
  },
  {
    name: "Deendayal Port Authority",
    shortName: "DPA",
    representative: "Shri Sushil Kumar Singh, IRSME, Chairman DPA & Chairman IPA",
    confirmed: true,
    color: "#0B2545",
    logoUrl: "/logo-dpa.jpg",
    photoUrl: "/dpa-chairman.jpg",
  },
  {
    name: "Bay of Bengal Programme Inter-Governmental Organisation (BOBP-IGO)",
    shortName: "BOBP-IGO",
    representative: "Dr P Krishnan, Director",
    email: "krishnanars@bobpigo.org",
    confirmed: false,
    color: "#1B6E7A",
    logoUrl: "/logo-bobpigo.jpg",
    photoUrl: "/bobpigo-krishnan.png",
  },
  {
    name: "Indian Institute of Information Technology Gwalior",
    shortName: "IIIT GW",
    representative: "Dr. Mahendra Shukla",
    email: "mahendra.shukla@lnmiit.ac.in",
    confirmed: true,
    color: "#13395E",
    logoUrl: "/logo-iiit-gwalior.jpg",
    photoUrl: "/iiit-gwalior-mahendra-shukla.png",
  },
  {
    name: "National Institute of Technology Calicut",
    shortName: "NIT-C",
    representative: "Dr. Pradeepmon, Head — CoELSM",
    email: "pradeeptg@nitc.ac.in",
    confirmed: true,
    color: "#1B4D77",logoUrl: "/logo-nitc.jpeg",
    photoUrl: "/nit-pradeepmon.png",
  },
  {
    name: "Logistics Sector Skill Council (MSDE)",
    shortName: "LSC",
    representative: "Mr. Ravikanth (CEO) & Prof. Ganesan",
    email: "ravikanth.yamarthy@lsc-india.com",
    confirmed: true,
    color: "#236190",
    logoUrl: "/logo-lsc.jpg",
    photoUrl: "/lsc-ravikant.png",
  },
  {
    name: "Indian Institute of Technology, BHU, Varanasi",
    shortName: "IIT BHU",
    representative: "Dr. Omjee, Head — Cybersecurity",
    confirmed: true,
    color: "#0B2545",
    logoUrl: "/logo-iit-bhu.png",
    photoUrl: "/iit-bhu-omjee.png",
  },
  {
    name: "Central Institute of Fisheries Technology, Kochi",
    shortName: "CIFNET",
    representative: "Dr. Nikita Gopal, Scientist D",
    email: "nikiajith@gmail.com",
    confirmed: true,
    color: "#1B6E7A",
    logoUrl: "/logo-cifnet.png",
    photoUrl: "/cift-nikita-gopal.jpg",
  },
  {
    name: "AMNS India Hazira",
    shortName: "AMNS",
    representative: "Capt. Rituparn Raghuvanshi, Head Ports",
    email: "Rituparn.Raghuvanshi@amns.in",
    confirmed: true,
    color: "#2E4057",
    logoUrl: "/logo-amns.jpg",
    photoUrl: "/amns-rituparan-raghuvanshi.jpeg",
  },
  {
    name: "ISWAN",
    shortName: "ISWAN",
    representative: "Chirag Bahri, Operation Manager",
    confirmed: true,
    color: "#13395E",
    logoUrl: "/logo-iswan.jpg",
    photoUrl: "/iswan-chirag-bahri.png",
  },
  {
    name: "Indian National Shipowners' Association (INSA)",
    shortName: "INSA",
    representative: "Shri Anil L Devli, CEO",
    email: "ceo@insa.org.in",
    confirmed: true,
    color: "#1B4D77",
    logoUrl: "/logo-insa.png",
    photoUrl: "/insa-anil-devli.png",
  },
];

export const SPEAKERS: Speaker[] = [
  {
    name: "Mr. Vishal Gupta",
    designation: "Executive Director, Transportation and Logistics",
    organization: "Deloitte India LLP",
    organizationLogo: "/logo-deloite.jpeg",
    track: "Track A — Management",
    email: "vishalgupta@deloitte.com",
    photoUrl: "/deloitte-vishal-gupta.jpeg",
    visible: true,
  },{
    name: "Mr. Ravikanth Yamarthy",
    designation: "Chief Executive Officer",
    organization: "Logistics Skill Council (LSC)",
    organizationLogo: "/logo-lsc.jpg",
    track: "Track A — Management",
    email: "ravikanth.yamarthy@lsc-india.com",
    photoUrl: "/lsc-ravikant.png",
    visible: true,
  },
  {
    name: "Shri. Sandesh Shrivastava",
    designation: "Executive Director",
    organization: "DFCC, New Delhi",
    organizationLogo: "/logo_dfccil_1.jpeg",
    track: "Track A — Management",
    email: "ravikanth.yamarthy@lsc-india.com",
    photoUrl: "/sandeshshrivasthav.jpeg",
    visible: true,
  },
  {
    name: "Mr. Upendra Rao Kollu",
    designation: "Managing Director",
    organization: "Voyants",
    organizationLogo: "/logo-voyants.jpeg",
    track: "Track A — Management",
    email: "ravikanth.yamarthy@lsc-india.com",
    photoUrl: "/Upendra.jpeg",
    visible: true,
  },
  {
    name: "Dr Vineet Tiwari",
    designation: "Associate Professor",
    organization: "Indian Institute of Information Technology, Allahabad",
    organizationLogo: "/logo-iiit-allahabad.png",
    track: "Track A — Management",
    email: "ravikanth.yamarthy@lsc-india.com",
    photoUrl: "/vineettiwari.jpg",
    visible: true,
  },
  {
    name: "Mr. Ravi Kumar Moka",
    designation: "Ship Surveyor-cum-Deputy Director General (Tech.) (Coastal)",
    organization: "Directorate General of Maritime Administration",
    organizationLogo: "/logo-gmu.png",
    track: "Track B — Legal",
    email: "ravi.k43@gov.in",
    photoUrl: "/dgs-ravi-kumar-moka.png",
    visible: true,
  },
  {
    name: "Dr. Abhay Singh",
    designation: "Director (I/c) SMLPA",
    organization: "Gujarat Maritime University",
    organizationLogo: "/logo-gmb.jpg",
    track: "Track B — Legal",
    photoUrl: "/abhay.jpeg",
    visible: true,
  },
  {
    name: "Mr Anil Devli",
    designation: "CEO",
    organization: "Indian National Shipowners' Association (INSA)",
    organizationLogo: "/logo-insa.png",
    track: "Track B — Legal",
    photoUrl: "/Mr. Anil Devli.jpg",
    visible: true,
  },
  {
    name: "Mr. Santosh Pathak",
    designation: "Partner, Digital Services",
    organization: "Deloitte India LLP",
    organizationLogo: "/logo-deloite.jpeg",
    track: "Track C — Technology",
    email: "santoshpathak@deloitte.com",
    photoUrl: "/deloitte-santosh-pathak.jpeg",
    visible: true,
  }, {
    name: "Prof. Debjit Roy",
    designation: "Operations and Decision Sciences",
    organization: "Indian Institute of Management Ahmedabad",
    organizationLogo: "/logo-IIMA.svg",
    track: "Track C — Technology",
    email: "debjit.roy@iima.ac.in",
    photoUrl: "/Debjit.jpg",
    visible: true,
  },
  {
    name: "Mr. Amal Joy",
    designation: "Product Owner",
    organization: "Maersk Training",
    organizationLogo: "/logo-maersk.jpeg",
    track: "Track C — Technology",
    photoUrl: "/amal-joy.jpeg",
    visible: true,
  },
  {
    name: "Dr. Ashish Kumar",
    designation: "Scientist",
    organization: "CIFT, Veraval, Gujarat",
    organizationLogo: "/logo-cifnet.png",
    track: "Track D — Fisheries",
    photoUrl: "/ashishkumar.jpg",
    visible: true,
  },
  {
    name: "Shri Deependra Singh Bisen",
    designation: "Deputy Director General of Shipping",
    organization: "Directorate General of Maritime Administration",
    organizationLogo: "/logo-gmu.png",
    track: "Track D — Fisheries",
    photoUrl: "/deependra-singh-bisen.jpeg",
    visible: true,
  },
  {
    name: "Dr. P Krishnan",
    designation: "Director",
    organization: "BOBP-IGO",
    organizationLogo: "/logo-bobp-igo.jpeg",
    track: "Track D — Fisheries",
    photoUrl: "/p-krishnan.jpeg",
    visible: true,
  },
];

export const STAKEHOLDERS: Stakeholder[] = [
  {
    group: "Shipping Companies",
    icon: "Ship",
    headline: "Navigate new registration, cabotage rules, and coastal trade corridors",
    points: [
      "New registration and licensing architecture require early compliance planning",
      "Cabotage provisions directly affect route economics and competitive positioning",
      "First-mover advantage in India's re-emerging coastal trade corridors",
    ],
  },
  {
    group: "Port Authorities",
    icon: "Anchor",
    headline: "Meet mandated infrastructure standards and PPP opportunities",
    points: [
      "Act mandates minimum infrastructure standards for coastal cargo handling",
      "PPP framework creates new investment and concession opportunities",
      "Digital port integration requirements demand immediate technology planning",
    ],
  },
  {
    group: "Fishing Communities",
    icon: "Fish",
    headline: "Protect fishing grounds and adapt to new safety norms",
    points: [
      "Sea-lane designations may restrict access to traditional fishing grounds",
      "New safety and registration norms apply to fishing vessels — compliance support needed",
      "BOBP and CIFNET resources help communities adapt and benefit from new policies",
    ],
  },
  {
    group: "Logistics & Supply Chain",
    icon: "Truck",
    headline: "Unlock 30-40% cost savings via coastal multimodal integration",
    points: [
      "Coastal shipping offers 30–40% cost reduction vs road for bulk cargo",
      "Multimodal integration requirements create new service design opportunities",
      "Understanding the Act's e-documentation mandates is critical for operations",
    ],
  },
  {
    group: "Policymakers & Regulators",
    icon: "Landmark",
    headline: "Shape the Policy Brief and inform subordinate legislation",
    points: [
      "Workshop produces a consolidated Policy Brief for submission to MoPSW",
      "Cross-sector dialogue surfaces implementation challenges early",
      "Academic and industry inputs inform subordinate legislation under the Act",
    ],
  },
  {
    group: "Academia & Researchers",
    icon: "GraduationCap",
    headline: "Bridge research gaps and co-develop maritime technology",
    points: [
      "Identification of research gaps in maritime law, coastal economics, and fisheries",
      "MoU signing creates funded collaborative research opportunities",
      "Technology prototype validation connects labs with real-world deployment",
    ],
  },
  {
    group: "Technology Providers",
    icon: "Cpu",
    headline: "Access a mandatory AIS/VMS market and government co-development",
    points: [
      "Act creates mandatory market for AIS, VMS, and digital documentation solutions",
      "Direct access to government and port stakeholders for solution co-development",
    ],
  },
  {
    group: "Marine Insurers & Financiers",
    icon: "Shield",
    headline: "Reshape underwriting for new liability and safety standards",
    points: [
      "New liability and safety standards will reshape marine insurance underwriting",
      "Coastal shipping growth creates new credit and financing opportunities",
      "Understanding vessel registration changes is essential for collateral assessments",
    ],
  },
];

export const OUTCOMES: Outcome[] = [
  { text: "International Policy Brief on Coastal Shipping Governance", icon: "FileText" },
  { text: "Global Coastal Shipping Research Network", icon: "Globe" },
  { text: "Technology Demonstration and Maritime Innovation Showcase", icon: "Lightbulb" },
  { text: "International White Paper on Coastal Shipping & Fisheries Coexistence", icon: "BookOpen" },
];

export const PROGRAMME_COORDINATORS: Coordinator[] = [
  {
    name: "Dr. Chandra Kant Upadhyay",
    title: "Head — Centre for Maritime Logistics, GMU",
    email: "chandrakant.upadhyay@gmu.edu.in",
    phone: "+91 7800298298",
    initials: "CU",
    photoUrl: "/ck-upadhyay.png",
    gradientFrom: "#0B2545",
    gradientTo: "#1B4D77",
  },
  {
    name: "Shri Ravi Kumar Moka",
    title:
      "Deputy Director General of Maritime Administration (Tech.) — Coastal Shipping Branch",
    email: "ravi.k43@gov.in",
    phone: "+91 7358612893",
    initials: "RM",
    photoUrl: "/dgs-ravi-kumar-moka.png",
    gradientFrom: "#13395E",
    gradientTo: "#236190",
  },
];

export const WORKSHOP_COORDINATORS = {
  coordinators: [
     {
      name: "Dr. Dharmesh Raval",
      institution: "Director (I/C) – School of Maritime Management (SMM)",
      initials: "DR",
      photoUrl: "/dharmesh-raval.jpeg",
      gradientFrom: "#1B4D77",
      gradientTo: "#236190",
    },
     {
      name: "Dr. Chirag Patel",
      institution: "Registrar (I/C)",
      initials: "CP",
      photoUrl: "/chirag-patel.jpeg",
      gradientFrom: "#1B4D77",
      gradientTo: "#236190",
    },
     {
      name: "Dr. Mayuri Neve",
      institution: "Assistant Professor",
      initials: "MN",
      photoUrl: "/mayuri-neve.jpeg",
      gradientFrom: "#1B4D77",
      gradientTo: "#236190",
    },
     {
      name: "Ms. Shalini",
      institution: "Assistant Professor",
      initials: "MS",
      photoUrl: "/shalini.jpeg",
      gradientFrom: "#1B4D77",
      gradientTo: "#236190",
    },
    {
      name: "Dr. Mahendra Shukla",
      institution: "Indian Institute of Information Technology Gwalior",
      email: "mahendra.shukla@lnmiit.ac.in",
      initials: "MS",
      photoUrl: "/iiit-gwalior-mahendra-shukla.png",
      gradientFrom: "#1B4D77",
      gradientTo: "#236190",
    },
      {
    name: "Jai Kumar",
    title: "Senior Consultant — Coastal Branch, DGMA, Deloitte India",
    email: "jkumar9@deloitte.com",
    initials: "JK",
    gradientFrom: "#1B4D77",
    gradientTo: "#1B6E7A",
    photoUrl: "/jai.png",
  },
  {
    name: "Ayesha Barudwale",
    title: "Consultant — Coastal Branch, DGMA, Deloitte India",
    email: "aybarudwale.ext@deloitte.com",
    initials: "AB",
    gradientFrom: "#0B2545",
    gradientTo: "#13395E",
    photoUrl: "/ayesha.png",
  },
  {
    name: "Aneena Rose Innocent",
    title: "Consultant — Coastal Branch, DGMA, EY",
    email: "aneena.innocent@in.ey.com",
    initials: "AI",
    gradientFrom: "#13395E",
    gradientTo: "#1B4D77",
    photoUrl: "/aneena.png",
  },
  {
    name: "Akshay S",
    title: "Consultant — Naval Architecture, DGMA, EY",
    email: "akshay.s4@ey.com",
    initials: "AS",
    gradientFrom: "#1B4D77",
    gradientTo: "#236190",
    photoUrl: "/akshay.png",
  },
  ],
  organizingCommittee: [
    {
      name: "Miss Arundhati",
      role: "Legal Consultant — DGMA",
      initials: "AR",
      photoUrl: "/arundhati-dgs.jpg",
      gradientFrom: "#0B2545",
      gradientTo: "#13395E",
    },
    {
      name: "Mr. Nishant",
      role: "TRA — GMU",
      initials: "NI",
      photoUrl: "/nishant.jpeg",
      gradientFrom: "#13395E",
      gradientTo: "#1B4D77",
    },
    {
      name: "Miss Meenakshi Priya",
      role: "TRA — GMU",
      initials: "NI",
      photoUrl: "/meenakshi.jpeg",
      gradientFrom: "#13395E",
      gradientTo: "#1B4D77",
    },
  ],
  studentVolunteers: [
    {
      name: "Rajat Chouhan",
      institution: "Gujarat Maritime University",
      initials: "RC",
      role: "MBA Maritime Management",
      email: "rajat25smm03026@gmu.edu.in",
      phone: "+91 6353646965",
      photoUrl: "/rajat-chouhan.jpeg",
      gradientFrom: "#0B2545",
      gradientTo: "#1B4D77",
    },
    {
      name: "Aman Kanojiya",
      institution: "CUEBUS Japan",
      initials: "AK",
      role: "Software & System Engineer",
      email: "aman.kanojiya4203@gmail.com",
      phone: "+91 6354783970",
      photoUrl: "/amankanojiya.jpg",
      gradientFrom: "#13395E",
      gradientTo: "#1B6E7A",
    },
    {
      name: "Harshil Chouhan",
      institution: "Gujarat Maritime University",
      initials: "HC",
      email: "harshil25smm03006@gmu.edu.in",
      photoUrl: "/harshil-chouhan.jpeg",
      gradientFrom: "#13395E",
      gradientTo: "#1B6E7A",
    },
    {
      name: "Swapnil Parsana",
      institution: "Gujarat Maritime University ",
      initials: "SP",
      email: "swapnil25smm03031@gmu.edu.in",
      photoUrl: "/swapnil-parsana.jpeg",
      gradientFrom: "#13395E",
      gradientTo: "#1B6E7A",
    },
    {
      name: "Abhay Sinh Chavda",
      institution: "Gujarat Maritime University",
      initials: "AC",
      email: "abhay25smm03008@gmu.edu.in",
      photoUrl: "/abhay-sinh-chavda.jpeg",
      gradientFrom: "#13395E",
      gradientTo: "#1B6E7A",
    },
    {
      name: "Mr. Sumit",
      institution: "Rotterdam University",
      initials: "SU",
      role: "Student Volunteer",
      email: "",
      phone: "",
      photoUrl: "/sumit.jpeg",
      gradientFrom: "#1B4D77",
      gradientTo: "#236190",
    },
  ],
};

export const PARTNER_LOGOS_ROW = [
  "GMU",
  "DGMA",
  "CIFNET",
  "BOBP-IGO",
  "NIT Calicut",
  "LSC",
] as const;
