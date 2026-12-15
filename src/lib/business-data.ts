export interface ServiceItem {
  slug: string;
  title: string;
  teluguTitle: string;
  shortDescription: string;
  details: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  category: "drilling" | "machinery" | "application";
  iconName:
    | "Drill"
    | "Sprout"
    | "Home"
    | "PlusCircle"
    | "ArrowDownToLine"
    | "Hammer"
    | "Wind"
    | "Truck";
}

export interface ServiceArea {
  slug: string;
  name: string;
  teluguName: string;
  regionNote: string;
  description: string;
  recommendedServices: string[];
  seoKeyword: string;
}

export interface MachineryItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  specsLabel: string;
  image: string;
  imageAlt: string;
}

export type GalleryCategory =
  | "All"
  | "Borewell Drilling"
  | "Agricultural Borewell Projects"
  | "Residential Borewell Projects";

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  caption: string;
  applicationNote: string;
  image: string;
  imageAlt: string;
  isIllustrative: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const BUSINESS = {
  name: "Raithu Mithra Borewells",
  teluguName: "రైతు మిత్ర బోరువెల్స్",
  contactPerson: "Ch. Sudhaker",
  phone: "9949342474",
  phoneDisplay: "+91 99493 42474",
  phoneHref: "tel:9949342474",
  whatsappHref:
    "https://wa.me/919949342474?text=Hello%20Raithu%20Mithra%20Borewells%2C%20I%20would%20like%20to%20enquire%20about%20borewell%20drilling%20services.",
  whatsappRaw: "https://wa.me/919949342474",
  address: "Near Main Road, Tarigoppula, Warangal, Telangana 506224",
  shortLocation: "Tarigoppula, Warangal, Telangana",
  postalCode: "506224",
  heroHeading: "Reliable Borewell Drilling Services in Warangal & Nearby Areas",
  heroTeluguHeading: "మీ వ్యవసాయ మరియు నివాస అవసరాలకు నమ్మకమైన బోర్‌వెల్ సేవలు.",
  heroIntro:
    "Serving farmers, landowners, and residential plot owners across Tarigoppula, Chinna Pendayala, Husnabad, Jangaon, and Cherial with dependable truck-mounted DTH and compressor borewell drilling rigs.",
  illustrativeNotice:
    "Illustrative visual representation — actual Raithu Mithra Borewells equipment & site photographs can be updated upon client upload.",
} as const;

export const CONFIRMED_SERVICES: ServiceItem[] = [
  {
    slug: "borewell-drilling-service",
    title: "Borewell Drilling Service",
    teluguTitle: "బోర్‌వెల్ డ్రిల్లింగ్ సేవ",
    shortDescription:
      "Complete end-to-end borewell drilling solutions for agricultural land, open plots, and residential sites across Tarigoppula and nearby mandals.",
    details:
      "Raithu Mithra Borewells handles site access inspection, rig positioning, vertical drilling, and casing pipe placement with experienced operators and well-maintained truck-mounted machinery.",
    highlights: [
      "Site access & rig positioning assessment",
      "Clean vertical alignment & casing support",
      "Direct supervision by Ch. Sudhaker",
    ],
    image: "/images/hero-rig.jpg",
    imageAlt:
      "Illustrative truck-mounted borewell drilling rig operating in Warangal region",
    category: "drilling",
    iconName: "Drill",
  },
  {
    slug: "agricultural-borewell-drilling",
    title: "Agricultural Borewell Drilling",
    teluguTitle: "వ్యవసాయ బోర్‌వెల్ డ్రిల్లింగ్",
    shortDescription:
      "Dedicated farmland borewell drilling engineered to support irrigation requirements across red soil, black cotton soil, and hard rock formations.",
    details:
      "Designed specifically for farmers in Warangal, Jangaon, Husnabad, and Cherial regions. Our heavy-duty rigs navigate agricultural fields reliably to establish dependable farm irrigation borewells.",
    highlights: [
      "Built for rural farmland terrain",
      "Supports seasonal & year-round crop irrigation",
      "Heavy-duty casing placement in loose topsoil",
    ],
    image: "/images/agri-borewell.jpg",
    imageAlt:
      "Illustrative agricultural borewell drilling rig working in green Telangana farmland",
    category: "application",
    iconName: "Sprout",
  },
  {
    slug: "residential-borewell-drilling",
    title: "Residential Borewell Drilling",
    teluguTitle: "నివాస గృహ బోర్‌వెల్ డ్రిల్లింగ్",
    shortDescription:
      "Carefully planned borewell drilling for independent houses, residential plots, and domestic water supply in towns and villages.",
    details:
      "We coordinate safe rig placement on residential plots while protecting surrounding compound walls and nearby structures, helping homeowners establish a reliable domestic groundwater source.",
    highlights: [
      "Careful positioning on residential house plots",
      "Minimised disruption to nearby boundary walls",
      "Suitable for new home construction & existing plots",
    ],
    image: "/images/residential-borewell.jpg",
    imageAlt:
      "Illustrative residential borewell drilling setup on a house plot beside boundary wall",
    category: "application",
    iconName: "Home",
  },
  {
    slug: "new-borewell-drilling",
    title: "New Borewell Drilling",
    teluguTitle: "కొత్త బోర్‌వెల్ డ్రిల్లింగ్",
    shortDescription:
      "Fresh borewell point drilling for newly developed agricultural lands, layouts, and home construction sites.",
    details:
      "Starting from ground marking through overburden casing and rock penetration, we execute fresh borewell drilling cleanly with transparent communication at every stage.",
    highlights: [
      "Point marking & rig levelling before drilling",
      "Overburden casing installation for stability",
      "Clear stage-by-stage updates on site",
    ],
    image: "/images/site-work.jpg",
    imageAlt:
      "Illustrative new borewell drilling rig levelled on hydraulic jacks at rural site",
    category: "drilling",
    iconName: "PlusCircle",
  },
  {
    slug: "deep-borewell-drilling",
    title: "Deep Borewell Drilling",
    teluguTitle: "లోతైన బోర్‌వెల్ డ్రిల్లింగ్",
    shortDescription:
      "High-torque deep borewell drilling capability built to penetrate dense granite and hard-rock strata found across Telangana.",
    details:
      "When shallow aquifers are insufficient, deep borewell drilling requires steady hydraulic thrust and sustained compressor pressure. Our rigs and drill rod strings are configured for challenging hard-rock layers.",
    highlights: [
      "Heavy-duty steel drill rod assemblies",
      "High-pressure air circulation for deep rock cuttings",
      "Consistent mast stability during deep boring",
    ],
    image: "/images/drilling-pipes.jpg",
    imageAlt:
      "Illustrative heavy-duty steel borewell drilling rods and casing pipes at work site",
    category: "drilling",
    iconName: "ArrowDownToLine",
  },
  {
    slug: "borewell-machine-service",
    title: "Borewell Machine Service",
    teluguTitle: "బోర్‌వెల్ మెషిన్ సేవ",
    shortDescription:
      "Well-maintained truck-mounted borewell drilling machinery available for scheduled farm and residential borewell works across our service belt.",
    details:
      "Our truck-mounted hydraulic borewell machines are maintained for field readiness, arriving with drill pipes, DTH hammers, compressor power, and trained rig crew.",
    highlights: [
      "Mobile truck-mounted hydraulic rig fleet",
      "Complete on-board compressor & drill pipe rack",
      "Dispatched from Tarigoppula to nearby areas",
    ],
    image: "/images/hero-rig.jpg",
    imageAlt:
      "Illustrative truck-mounted borewell drilling machine positioned on open ground",
    category: "machinery",
    iconName: "Truck",
  },
];

export const CONFIRMED_SERVICE_AREAS: ServiceArea[] = [
  {
    slug: "tarigoppula",
    name: "Tarigoppula",
    teluguName: "తరిగొప్పుల",
    regionNote: "Home Base — Near Main Road, Tarigoppula, Warangal 506224",
    description:
      "As our primary operating base on Main Road, Tarigoppula, Raithu Mithra Borewells provides rapid rig dispatch for agricultural fields, village residential plots, and new borewell projects throughout Tarigoppula and neighbouring hamlets.",
    recommendedServices: [
      "Agricultural Borewell Drilling",
      "Residential Borewell Drilling",
      "New Borewell Drilling",
      "DTH Borewell Drilling",
    ],
    seoKeyword: "Borewell Drilling in Tarigoppula",
  },
  {
    slug: "chinna-pendayala",
    name: "Chinna Pendayala",
    teluguName: "చిన్న పెండ్యాల",
    regionNote: "Nearby Agricultural & Village Service Zone",
    description:
      "We regularly serve farmers and homeowners in Chinna Pendayala with truck-mounted DTH and compressor borewell machines suited for local agricultural plots and residential groundwater needs.",
    recommendedServices: [
      "Agricultural Borewell Drilling",
      "New Borewell Drilling",
      "Compressor Borewell Drilling",
      "Borewell Machine Service",
    ],
    seoKeyword: "Borewell Drilling in Chinna Pendayala",
  },
  {
    slug: "husnabad",
    name: "Husnabad",
    teluguName: "హుస్నాబాద్",
    regionNote: "Regional Borewell Drilling Coverage",
    description:
      "Serving Husnabad and surrounding agricultural lands with deep borewell drilling, DTH hard-rock drilling, and residential plot borewell contracting backed by experienced operators.",
    recommendedServices: [
      "Deep Borewell Drilling",
      "DTH Borewell Drilling",
      "Agricultural Borewell Drilling",
      "Residential Borewell Drilling",
    ],
    seoKeyword: "Borewell Drilling in Husnabad",
  },
  {
    slug: "jangaon",
    name: "Jangaon",
    teluguName: "జనగామ",
    regionNote: "Agricultural & Town Residential Coverage",
    description:
      "From open agricultural lands around Jangaon to independent residential plots, Raithu Mithra Borewells delivers reliable borewell drilling service with high-pressure compressor rigs.",
    recommendedServices: [
      "Borewell Drilling Service",
      "Residential Borewell Drilling",
      "Deep Borewell Drilling",
      "DTH Borewell Drilling",
    ],
    seoKeyword: "Borewell Drilling in Jangaon",
  },
  {
    slug: "cherial",
    name: "Cherial",
    teluguName: "చేర్యాల",
    regionNote: "Cherial & Surrounding Mandal Coverage",
    description:
      "Supporting farmland irrigation and domestic water needs across Cherial with mobile truck-mounted borewell rigs, steel drill rods, and disciplined site execution.",
    recommendedServices: [
      "Agricultural Borewell Drilling",
      "Compressor Borewell Drilling",
      "New Borewell Drilling",
      "Borewell Machine Service",
    ],
    seoKeyword: "Borewell Drilling in Cherial",
  },
];

export const MACHINERY_SHOWCASE: MachineryItem[] = [
  {
    id: "truck-mounted-rig",
    title: "Truck-Mounted Borewell Drilling Rig",
    subtitle: "Heavy-Duty Mobile Drilling Carrier",
    description:
      "Self-propelled industrial truck chassis carrying a high-mast hydraulic drilling tower capable of reaching rural farm roads and residential plots around Warangal.",
    specsLabel: "Mobile Truck Rig",
    image: "/images/hero-rig.jpg",
    imageAlt:
      "Illustrative truck-mounted borewell drilling rig with vertical steel mast",
  },
  {
    id: "hydraulic-drilling-unit",
    title: "Hydraulic Drilling Equipment",
    subtitle: "Precision Mast & Feed Control",
    description:
      "Hydraulic levelling jacks, rotary head drive, and precision control levers ensure straight vertical drilling alignment and steady feed pressure across soil and rock layers.",
    specsLabel: "Hydraulic System",
    image: "/images/site-work.jpg",
    imageAlt:
      "Illustrative hydraulic borewell drilling rig stabilized on hydraulic jacks",
  },
  {
    id: "compressor-equipment",
    title: "High-Capacity Compressor Equipment",
    subtitle: "Pneumatic Power & Borehole Flushing",
    description:
      "Industrial rotary air compressor unit with reinforced pressure lines and manifold gauges delivering consistent airflow for DTH hammers and rock-chip clearance.",
    specsLabel: "Air Compressor",
    image: "/images/dth-compressor.jpg",
    imageAlt:
      "Illustrative borewell rotary air compressor unit and pressure manifold",
  },
  {
    id: "drilling-rods-pipes",
    title: "Drilling Rods & Casing Pipes",
    subtitle: "Steel Drill Strings & Overburden Casing",
    description:
      "Heavy-duty threaded steel drill rods, DTH hammer bits, and casing pipes organized for efficient rod-by-rod assembly and topsoil wall protection.",
    specsLabel: "Rods & Casings",
    image: "/images/drilling-pipes.jpg",
    imageAlt:
      "Illustrative steel borewell drilling rods and casing pipes arranged at site",
  },
  {
    id: "borewell-vehicles",
    title: "Borewell Drilling Support Operations",
    subtitle: "Site-Ready Equipment Setup",
    description:
      "Equipped for agricultural and residential sites with onboard pipe racks, stabilizer jacks, and safety setup before commencing drilling.",
    specsLabel: "Field Readiness",
    image: "/images/residential-borewell.jpg",
    imageAlt:
      "Illustrative borewell drilling vehicle positioned safely on a residential plot",
  },
  {
    id: "active-drilling-ops",
    title: "Active Borewell Drilling Operations",
    subtitle: "Farm & Domestic Drilling Execution",
    description:
      "Controlled drilling execution through topsoil, fractured rock, and deep granite strata with continuous water-mist suppression and cuttings discharge.",
    specsLabel: "DTH Operations",
    image: "/images/agri-borewell.jpg",
    imageAlt:
      "Illustrative active agricultural borewell drilling operation in farmland",
  },
];

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  "All",
  "Borewell Drilling",
  "Agricultural Borewell Projects",
  "Residential Borewell Projects",
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-01",
    title: "Truck-Mounted Hydraulic Rig Setup",
    category: "Borewell Drilling",
    caption:
      "Full vertical mast deployment on open farmland using hydraulic stabilizer jacks prior to commencing DTH drilling.",
    applicationNote: "Borewell Drilling Service • Standard Rig Deployment",
    image: "/images/hero-rig.jpg",
    imageAlt:
      "Illustrative truck-mounted hydraulic borewell rig deployed on open farmland",
    isIllustrative: true,
  },
  {
    id: "gal-02",
    title: "Farmland Irrigation Borewell Operation",
    category: "Agricultural Borewell Projects",
    caption:
      "Active DTH drilling in crop-field terrain with compressed-air cuttings discharge and casing pipes staged nearby.",
    applicationNote: "Agricultural Borewell Drilling • Farmland Irrigation",
    image: "/images/agri-borewell.jpg",
    imageAlt:
      "Illustrative agricultural borewell drilling rig operating in green crop fields",
    isIllustrative: true,
  },
  {
    id: "gal-03",
    title: "House Plot Borewell Rig Positioning",
    category: "Residential Borewell Projects",
    caption:
      "Carefully aligned rig placement beside a residential plot boundary wall with stacked casing pipes and safety cones.",
    applicationNote: "Residential Borewell Drilling • House Plot Setup",
    image: "/images/residential-borewell.jpg",
    imageAlt:
      "Illustrative residential borewell drilling rig positioned on a house plot",
    isIllustrative: true,
  },
];

export const DRILLING_PROCESS_STEPS = [
  {
    step: "01",
    title: "Phone Consultation & Site Check",
    description:
      "Discuss your agricultural or residential requirement directly with Ch. Sudhaker and confirm road access for the rig.",
  },
  {
    step: "02",
    title: "Rig Arrival & Point Alignment",
    description:
      "Our truck-mounted rig arrives at the confirmed spot, levels on hydraulic jacks, and aligns over the marked borewell point.",
  },
  {
    step: "03",
    title: "Overburden Casing & DTH Drilling",
    description:
      "Loose topsoil is secured with casing pipe before high-pressure DTH compressor drilling penetrates hard rock strata.",
  },
  {
    step: "04",
    title: "Flushing & Site Handover",
    description:
      "The borehole is flushed clean with compressed air, capped safely, and handed over ready for pump installation.",
  },
];

export const WHY_CHOOSE_US = [
  {
    title: "Local Tarigoppula & Warangal Presence",
    description:
      "Based near Main Road, Tarigoppula (506224), enabling timely rig mobilization to nearby villages and mandals.",
  },
  {
    title: "Heavy-Duty DTH & Compressor Rigs",
    description:
      "Industrial truck-mounted hydraulic machinery maintained for both agricultural farmland and residential plots.",
  },
  {
    title: "Direct Owner Supervision",
    description:
      "Speak directly with Ch. Sudhaker (9949342474) for clear scheduling, site coordination, and honest guidance.",
  },
  {
    title: "Clean & Disciplined Execution",
    description:
      "Structured site setup, careful boundary protection on residential plots, and proper casing placement.",
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "Which areas does Raithu Mithra Borewells currently serve?",
    answer:
      "Raithu Mithra Borewells serves Tarigoppula, Chinna Pendayala, Husnabad, Jangaon, Cherial, and surrounding areas in the Warangal region. Please call 9949342474 to confirm rig availability for your exact location.",
  },
  {
    question: "What types of borewell drilling services do you offer?",
    answer:
      "We offer Borewell Drilling Service, Agricultural Borewell Drilling, Residential Borewell Drilling, New Borewell Drilling, Deep Borewell Drilling, and Borewell Machine Service.",
  },
  {
    question: "How do I schedule a site visit or get an estimate?",
    answer:
      "You can call Ch. Sudhaker directly at 9949342474, message on WhatsApp, or submit your location and requirement through our Contact Us enquiry form. Pricing depends on site conditions, casing requirement, and drilling depth.",
  },
  {
    question: "Do you drill borewells for both agricultural lands and residential houses?",
    answer:
      "Yes. Our truck-mounted DTH and compressor rigs handle both open agricultural land for irrigation and residential house plots for domestic water needs.",
  },
  {
    question: "What preparations are needed before the borewell machine arrives?",
    answer:
      "Ensure the approach road and gate have sufficient width and overhead clearance (free of low electric wires) for a truck-mounted borewell rig, and keep the marked drilling point accessible.",
  },
];
