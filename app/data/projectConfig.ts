// app/data/projectConfig.ts
export const BASE_PATH = "/7peaks";
export type TypologyGroup = "All" | "3 BHK" | "4 BHK" | "Penthouse";

export interface UnitConfig {
  id: string;
  group: Exclude<TypologyGroup, "All">;
  name: string;
  sizeSqFt: string;
  price: string;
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
   PROJECT DATA CONFIGURATION
   ============================================================================ */
export const PROJECT_CONFIG = {
  project: {
    name: "Eldeco 7 Peaks Residences",
    shortName: "Eldeco 7 Peaks",
    partnerLabel: "Authorised Channel Partner",
    developer: "Eldeco Group",
    locationShort: "Sector Omicron I, Greater Noida", // Update to "Sector Omicron 1A" if preferred
    address: "Sector Omicron I, Greater Noida, Uttar Pradesh",
    landParcel: "8 Acres",
    towers: "7 Standalone Towers (G+30)", // PDF also mentions 35-storey; confirm & update here
    totalUnits: "820 Exclusive Homes", // PDF highlight box says 800; confirm & update here
    startingPrice: "₹1.84 Cr* Onwards",
    reraNumber: "UPRERAPRJ106523/01/2026",
    reraUrl: "https://www.up-rera.in",
    logoPath: `${BASE_PATH}/logo.png`,
    domain: "https://eldicoproperty.in/7peaks",
    thankYouRoute: "/thank-you",
  },

  contact: {
    phoneDisplay: "+91 99103 74156",
    phoneHref: "tel:+919910374156",
    whatsappNumber: "917042080055",
    whatsappHref:
      "https://wa.me/917042080055?text=Hi%2C%20I%20am%20interested%20in%20Eldeco%207%20Peaks%20Residences%2C%20Sector%20Omicron%20I%2C%20Greater%20Noida.%20Please%20share%20the%20brochure%2C%20floor%20plans%2C%20and%20price%20list.",
    email: "realtyfmleads@gmail.com",
    leadApiEndpoint: `${BASE_PATH}/api/lead`,
  },
  navLinks: [
    { label: "Overview", href: "#overview" },
    { label: "Floor Plans", href: "#floorplans" },
    { label: "Amenities", href: "#amenities" },
    // { label: "Gallery", href: "#gallery" },
    { label: "Location", href: "#location" },
  ],

  hero: {
    eyebrow: "Sector Omicron I • Greater Noida",
    headline: "Eldeco 7 Peaks",
    headlineAccent: "Residences",
    subline: "Spacious 3 & 4 BHK Luxury Homes Across 8 Acres",
    banners: [
      "/banners/banner1.png",
      "/banners/banner2.png",
    ],
    quickMetrics: [
      { label: "Land Parcel", value: "8 Acres" },
      { label: "Configuration", value: "3 & 4 BHK" },
      { label: "Towers", value: "7 Towers" },
      { label: "Starting Price", value: "₹1.84 Cr*" },
    ],
  },

  overview: {
    eyebrow: "Project Overview",
    title: "Thoughtful Low-Density Living in Greater Noida",
    paragraphs: [
      "Eldeco Group introduces Eldeco 7 Peaks Residences in Sector Omicron I, Greater Noida. A planned residential community spread across 8 acres with 7 standalone high-rise towers. Currently in its pre-launch phase, the development focuses on practical layouts, open landscapes, and lasting build quality.",
      "With only four corner apartments per floor and four high-speed elevators in every tower, every home is 3-side open for better privacy, natural light, and cross-ventilation. Surrounded by landscaped greens and positioned close to key expressways, schools, hospitals, and commercial hubs, it offers a calm setting without losing daily connectivity.",
    ],
    stats: [
      { value: "8 Acres", label: "Land Area" },
      { value: "7", label: "Standalone Towers" },
      { value: "4 / Floor", label: "Corner Apartments" },
      { value: "4 Lifts", label: "High-Speed Per Tower" },
    ],
  },

  configurations: [
    {
      id: "3bhk-classic",
      group: "3 BHK",
      name: "3 BHK",
      sizeSqFt: "1,800 – 1,850 Sq. Ft.*",
      price: "₹1.84 Cr* Onwards",
      tag: "Signature Residence",
      specs: ["3-Side Open Corner Layout", "4 Homes Per Floor", "4 High-Speed Lifts"],
      planImage: "/plans/3bhk.jpg",
    },
    {
      id: "3bhk-servant",
      group: "3 BHK",
      name: "3 BHK + Servant",
      sizeSqFt: "2,000 – 2,100 Sq. Ft.*",
      price: "On Request",
      tag: "Most Popular",
      specs: ["Dedicated Servant Room", "Spacious Living & Dining", "Cross-Ventilated Design"],
      planImage: "/plans/3bhk-servant.jpg",
    },
    {
      id: "4bhk-study",
      group: "4 BHK",
      name: "4 BHK + Study",
      sizeSqFt: "2,850 Sq. Ft.*",
      price: "On Request",
      tag: "Family Suite",
      specs: ["Dedicated Study / Home Office", "Expansive Corner Vistas", "3-Side Open Privacy"],
      planImage: "/plans/4bhk-study.jpg",
    },
    {
      id: "duplex-penthouse",
      group: "Penthouse",
      name: "Duplex Penthouse",
      sizeSqFt: "3,500 – 5,000 Sq. Ft.*",
      price: "On Request",
      tag: "Limited Edition",
      specs: ["Double-Level Luxury Layout", "Panoramic Skyline Views", "Private Exclusive Living"],
      planImage: "/plans/penthouse.jpg",
    },
  ] as UnitConfig[],

  amenities: [
    { id: "cricket-box", title: "Cricket Box", category: "Sports & Courts", image: "/amenities/cricket.jpg" },
    { id: "tennis-court", title: "Tennis Court", category: "Sports & Courts", image: "/amenities/tennis.jpg" },
    { id: "pickleball-court", title: "Pickleball Court", category: "Sports & Courts", image: "/amenities/pickleball.jpg" },
    { id: "padel-court", title: "Padel Ball Court", category: "Sports & Courts", image: "/amenities/padel.jpg" },
    { id: "squash-court", title: "Squash Court", category: "Sports & Courts", image: "/amenities/squash.jpg" },
    { id: "badminton-court", title: "Indoor Badminton Courts", category: "Sports & Courts", image: "/amenities/badminton.jpg" },
    { id: "rock-climbing", title: "Rock Climbing Wall", category: "Sports & Courts", image: "/amenities/climbing.jpg" },
    { id: "basketball-court", title: "Basketball Court", category: "Sports & Courts", image: "/amenities/basketball.jpg" },
    { id: "football-court", title: "Football Court", category: "Sports & Courts", image: "/amenities/football.jpg" },
    { id: "kids-play", title: "Kids Play Area", category: "Lifestyle & Community", image: "/amenities/kids.jpg" },
    { id: "library", title: "Library", category: "Lifestyle & Community", image: "/amenities/library.jpg" },
  ] as AmenityItem[],

  gallery: [
    { src: "/gallery/g1.jpg", alt: "Eldeco 7 Peaks Residences — Exterior Elevation" },
    { src: "/gallery/g2.jpg", alt: "Eldeco 7 Peaks Residences — Living Room Interior" },
    { src: "/gallery/g3.jpg", alt: "Eldeco 7 Peaks Residences — Football Court" },
    { src: "/gallery/g4.jpg", alt: "Eldeco 7 Peaks Residences — Landscaped Greens" },
    { src: "/gallery/g5.jpg", alt: "Eldeco 7 Peaks Residences — Balcony View" },
  ],

  locationBenefits: [
    { landmark: "Yamuna Expressway", time: "5 Mins", category: "Roads" },
    { landmark: "Noida–Greater Noida Expressway", time: "10 Mins", category: "Roads" },
    { landmark: "Pari Chowk (Commercial Hub)", time: "12 Mins", category: "Roads" },
    // Add verified Schools, Hospitals, and Malls here when ready:
    // { landmark: "Example School", time: "8 Mins", category: "Schools" },
    // { landmark: "Example Hospital", time: "10 Mins", category: "Hospitals" },
    // { landmark: "Example Mall", time: "12 Mins", category: "Malls" },
  ] as LocationItem[],

  legal: {
    reraLine:
      "UP RERA Registration No.: UPRERAPRJ106523/01/2026 (https://www.up-rera.in)",
    disclaimer:
      "The content on this website is for informational purposes only and does not constitute an offer to avail of any service. Prices mentioned are subject to change without prior notice, and properties are subject to availability. Images are for representation purposes only. This website belongs to an authorised marketing partner.",
  },
};