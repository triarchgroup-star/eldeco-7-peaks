// app/data/projectConfig.ts
export const BASE_PATH = "/quintessence"; // Update basePath & redirect in next.config.ts to match
export type TypologyGroup = "All" | "3 BHK" | "4 BHK" | "Penthouse";

export interface UnitConfig {
  id: string;
  group: Exclude<TypologyGroup, "All">;
  name: string;
  sizeSqFt: string;
  price: string;
  eoiAmount?: string;
  tag: string;
  specs: string[];
  planImage: string;
}

export interface AmenityItem {
  id: string;
  title: string;
  category: "Sports & Courts" | "Lifestyle & Community";
  image: string;
}

export interface LocationItem {
  landmark: string;
  time: string;
  category: "Roads" | "Schools" | "Hospitals" | "Malls";
}

/* ============================================================================
   ARCHITECTURAL MOTION PRESETS (Smooth Enter / Exit — No Pulse or Bounce)
   ============================================================================ */
export const MOTION_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const SECTION_REVEAL = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: MOTION_EASE },
  },
  exit: {
    opacity: 0,
    y: -14,
    transition: { duration: 0.3, ease: MOTION_EASE },
  },
};

export const STAGGER_CONTAINER = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.04,
    },
  },
};

export const ITEM_REVEAL = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: MOTION_EASE },
  },
};

/* ============================================================================
   PROJECT DATA CONFIGURATION — ELDECO QUINTESSENCE
   ============================================================================ */
export const PROJECT_CONFIG = {
  project: {
    name: "Eldeco Quintessence",
    shortName: "Eldeco Quintessence",
    partnerLabel: "Authorised Channel Partner",
    developer: "Eldeco Group",
    locationShort: "Sector Sigma 3, Greater Noida",
    address: "Plot No. 151, Sector Sigma 3, Greater Noida, Uttar Pradesh",
    landParcel: "Approx. 8 Acres",
    towers: "7 Towers",
    totalUnits: "840 Exclusive Homes",
    clubhouse: "1 Lakh Sq. Ft. Clubhouse",
    startingBsp: "₹11,500 / Sq. Ft.*",
    startingPrice: "₹11,500/Sq. Ft.*",
    allotmentSchedule: "1st Week of January 2027",
    possession: "August 2031",
    reraNumber: "UPRERAPRJ619565/12/2026",
    reraUrl: "https://www.up-rera.in",
    logoPath: `${BASE_PATH}/logo.png`,
    domain: "https://eldicoproperty.in/quintessence",
    thankYouRoute: "/thank-you",
  },

  contact: {
    phoneDisplay: "+91 99103 74156",
    phoneHref: "tel:+919910374156",
    whatsappNumber: "917042080055",
    whatsappHref:
      "https://wa.me/917042080055?text=Hi%2C%20I%20am%20interested%20in%20Eldeco%20Quintessence%2C%20Sector%20Sigma%203%2C%20Greater%20Noida.%20Please%20share%20EOI%20details%2C%20floor%20plans%2C%20and%20the%20price%20list.",
    email: "realtyfmleads@gmail.com",
    leadApiEndpoint: `${BASE_PATH}/api/lead`,
  },

  navLinks: [
    { label: "Overview", href: "#overview" },
    { label: "Highlights", href: "#highlights" },
    { label: "Floor Plans", href: "#floorplans" },
    { label: "Amenities", href: "#amenities" },
    // { label: "Gallery", href: "#gallery" },
    { label: "Location", href: "#location" },
  ],

  hero: {
    eyebrow: "Sector Sigma 3 • Greater Noida",
    headline: "Eldeco",
    headlineAccent: "Quintessence",
    subline:
      "Where Luxury Meets Wellness. Modern Glass-Facade 3 & 4 BHK Residences Across Approx. 8 Acres.",
    banners: ["/banners/banner1.png", "/banners/banner2.png"],
    quickMetrics: [
      { label: "Land Parcel", value: "Approx. 8 Acres" },
      { label: "Towers | Units", value: "7 | 840 Units" },
      { label: "Clubhouse", value: "1 Lakh Sq. Ft." },
      { label: "Starting BSP", value: "₹11,500/Sq. Ft.*" },
    ],
  },

  overview: {
    eyebrow: "New Launch • Phase 1",
    title: "Where Architecture Meets Nature & Wellness",
    paragraphs: [
      "Eldeco Group introduces Eldeco Quintessence in Sector Sigma 3, Greater Noida. A premium residential development spread across approximately 8 acres, thoughtfully planned around wellness and greenery. Featuring 7 towers with 840 residences, a striking modern glass facade, and a 1 lakh sq. ft. clubhouse, the project combines contemporary design with calm, green living.",
      "Designed for low-density comfort, every floor houses only 4 apartments served by 4 high-speed lifts per tower. All vehicular movement and arrival lobbies are routed through the basement to keep surface landscapes safe and pedestrian-friendly. Phase 1 opens with 3 towers (360 units total), with allotment scheduled for the 1st week of January 2027.",
    ],
    stats: [
      { value: "840 Units", label: "Across 7 Towers" },
      { value: "1 Lakh Sq. Ft.", label: "Grand Clubhouse" },
      { value: "4 / Floor", label: "4 Lifts Per Tower" },
      { value: "Jan 2027", label: "Allotment (1st Week)" },
    ],
  },

  phaseOne: {
    towers: "3 Towers",
    totalUnits: "360 Units",
    breakdown: [
      { label: "3 BHK (1,700 Sq. Ft.)", count: "240 Units" },
      { label: "3 BHK (2,100 Sq. Ft.)", count: "120 Units" },
    ],
    allotment: "1st Week of January 2027",
  },

  // IDs preserved to stay compatible with VAULT_META in FloorPlans.tsx
  configurations: [
    {
      id: "3bhk-classic",
      group: "3 BHK",
      name: "3 BHK (2 Toilets)",
      sizeSqFt: "1,700 Sq. Ft.*",
      price: "EOI: ₹5 Lakhs",
      eoiAmount: "₹5 Lakhs",
      tag: "Phase 1 • 240 Units",
      specs: [
        "Starting BSP: ₹11,500/Sq. Ft. + Other Charges",
        "4 Apartments Per Floor • 4 Lifts",
        "Allotment: 1st Week of Jan 2027",
      ],
      planImage: "/plans/3bhk-1700.jpg",
    },
    {
      id: "3bhk-servant",
      group: "3 BHK",
      name: "3 BHK (3 Toilets)",
      sizeSqFt: "2,100 Sq. Ft.*",
      price: "EOI: ₹7 Lakhs",
      eoiAmount: "₹7 Lakhs",
      tag: "Phase 1 • 120 Units",
      specs: [
        "Starting BSP: ₹11,500/Sq. Ft. + Other Charges",
        "Modern Glass Facade Design",
        "Basement Arrival & Vehicular Movement",
      ],
      planImage: "/plans/3bhk-2100.jpg",
    },
    {
      id: "4bhk-study",
      group: "4 BHK",
      name: "4 BHK Luxury",
      sizeSqFt: "2,700 Sq. Ft.*",
      price: "EOI: ₹10 Lakhs",
      eoiAmount: "₹10 Lakhs",
      tag: "Signature Suite",
      specs: [
        "Starting BSP: ₹11,500/Sq. Ft. + Other Charges",
        "Expansive 4 BHK Wellness Layout",
        "1 Lakh Sq. Ft. Clubhouse Access",
      ],
      planImage: "/plans/4bhk-2700.jpg",
    },
  ] as UnitConfig[],

  amenities: [
    { id: "clubhouse", title: "1 Lakh Sq. Ft. Clubhouse", category: "Lifestyle & Community", image: "/amenities/a1.webp" },
    { id: "pool", title: "Swimming Pool & Kids Pool", category: "Lifestyle & Community", image: "/amenities/a2.webp" },
    { id: "gym", title: "Gymnasium & Aerobics", category: "Lifestyle & Community", image: "/amenities/a3.webp" },
    { id: "badminton", title: "Badminton Court", category: "Sports & Courts", image: "/amenities/a4.webp" },
    { id: "squash", title: "Squash & Pickleball Courts", category: "Sports & Courts", image: "/amenities/a5.webp" },
    { id: "kids-play", title: "Creche & Kids Play Area", category: "Lifestyle & Community", image: "/amenities/a6.webp" },
  ] as AmenityItem[],

  gallery: [
    { src: "/gallery/g1.jpg", alt: "Eldeco Quintessence — Modern Glass Facade" },
    { src: "/gallery/g2.jpg", alt: "Eldeco Quintessence — Living Room Interior" },
    { src: "/gallery/g3.jpg", alt: "Eldeco Quintessence — 1 Lakh Sq. Ft. Clubhouse" },
    { src: "/gallery/g4.jpg", alt: "Eldeco Quintessence — Wellness & Greenery" },
    { src: "/gallery/g5.jpg", alt: "Eldeco Quintessence — Arrival Lobby" },
  ],

  locationBenefits: [
    { landmark: "Delta 1 Metro Station", time: "6 km", category: "Roads" },
    { landmark: "Pari Chowk Metro Station", time: "6 km", category: "Roads" },
    { landmark: "Yamuna Expressway", time: "7 km", category: "Roads" },
    { landmark: "Noida–Greater Noida Expressway", time: "7 km", category: "Roads" },
    { landmark: "Fortis Hospital", time: "4 km", category: "Hospitals" },
  ] as LocationItem[],

  legal: {
    reraLine:
      "UP RERA Registration No.: UPRERAPRJ619565/12/2026 (https://www.up-rera.in)",
    disclaimer:
      "The content on this website is for informational purposes only and does not constitute an offer to avail of any service. Starting BSP of ₹11,500/Sq. Ft. excludes other applicable charges, and prices/availability are subject to change without prior notice. Images are for representation purposes only. This website belongs to an authorised marketing partner.",
  },
};