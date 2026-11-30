export const COMPANY_INFO = {
  name: 'Adambridge Private Limited',
  legalUpperName: 'ADAMBRIDGE PRIVATE LIMITED',
  shortName: 'Adambridge Pvt. Ltd.',
  cin: 'U17299KL2021PTC067793',
  gst: '32AAUCA8720C1ZS',
  addressLine1: 'Building No. 17/412-A, Moochikal',
  addressLine2: 'Valanchery PO, Valanchery, Kerala - 676552',
  fullAddress:
    'Building number : 17/412-A , Moochikal Valanchery PO, Valanchery Kerala - 676552',
  email: 'Connect@adambridge.in',
  phone: '+91 7760890101',
  rawPhone: '+917760890101',
  phoneHref: 'tel:+917760890101',
  logoSrc: '/assets/aistudio/PVT_LTD__web_96219bbe.png',
  darkTextLogoSrc: '/assets/aistudio/PVT_LTD__web_dark.png',
  established: '2021',
  location: 'Valanchery, Kerala, India',
};

export const COMPANY_PROFILE_DESCRIPTION =
  'Adambridge Private Limited is a premier garments manufacturing company based in Kerala, India. Specializing in end-to-end apparel production, we combine quality craftsmanship, modern manufacturing processes, and strict quality control to deliver high-standard garments for domestic and commercial markets. Our operations focus on timely production, sustainable practices, and scalable manufacturing solutions tailored to meet diverse client requirements.';

export type AppStoreCategory = 'All' | 'Operations' | 'Retail & B2B' | 'Workforce';

export interface AppStoreProduct {
  id: string;
  name: string;
  category: Exclude<AppStoreCategory, 'All'>;
  platform: string;
  summary: string;
  details: string;
  capabilities: string[];
}

export const APP_STORE_PRODUCTS: AppStoreProduct[] = [
  {
    id: 'adb-production-suite',
    name: 'ADB FloorTrack',
    category: 'Operations',
    platform: 'Web & Android',
    summary:
      'Real-time cut-and-sew production tracking, bundle monitoring, and multi-stage garment quality inspection workflow.',
    details:
      'Developed by our Valanchery in-house Application Development Team to coordinate pattern cutting, stitching lines, fabric GSM logs, and batch dispatch inspections across manufacturing units.',
    capabilities: [
      'Cutting & stitching batch tracking',
      'Quality assurance defect logging',
      'Dispatch & inventory reconciliation',
    ],
  },
  {
    id: 'adb-retail-connect',
    name: 'Adambridge Trade Connect',
    category: 'Retail & B2B',
    platform: 'Web Portal',
    summary:
      'Dedicated B2B catalog and wholesale order desk connecting 10,000+ retail partners with Babylu, John Pilot, and Zaiyara apparel lines.',
    details:
      'Streamlines wholesale apparel assortment browsing, size-ratio ordering, and shipment status tracking for distributors and retail stores nationwide.',
    capabilities: [
      'Brand catalog & size-set ordering',
      'Wholesale order status updates',
      'GST-compliant trade documentation',
    ],
  },
  {
    id: 'adb-career-portal',
    name: 'ADB Skill & Career Hub',
    category: 'Workforce',
    platform: 'Web & Tablet',
    summary:
      'Structured training curriculum tracker and career progression platform for garment apprentices and production supervisors.',
    details:
      'Supports Adambridge Private Limited career development programs with module assessments, machine-handling milestones, and supervisor mentorship records.',
    capabilities: [
      'Tailoring & QA skill modules',
      'Supervisor assessment logs',
      'Role advancement & placement tracking',
    ],
  },
  {
    id: 'adb-inventory-ledger',
    name: 'Textile & Trim Ledger',
    category: 'Operations',
    platform: 'Web Application',
    summary:
      'Raw fabric roll, GSM grading, trim stock, and finished garment SKU inventory management for Valanchery operations.',
    details:
      'Maintains transparent stock accountability from incoming textile rolls and woven brand labels through finished boxed inventory.',
    capabilities: [
      'Fabric roll & lot traceability',
      'Trim & woven label stock alerts',
      'Finished SKU warehouse mapping',
    ],
  },
];

export interface HeroSlide {
  id: string;
  headline: string;
  subtitle: string;
  image: string;
  primaryCta: string;
  secondaryCta: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'garments-manufacturing',
    headline: 'Precision Garments Manufacturing',
    subtitle:
      'Adambridge Private Limited manufactures quality apparel across our brands while building skilled talent through structured career development programs.',
    image: '/src/assets/images/hero_garments_manufacturing_1795794417030.jpg',
    primaryCta: 'Explore Operations',
    secondaryCta: 'Contact Us',
  },
  {
    id: 'apparel-and-programs',
    headline: 'Crafted Apparel & Career Growth',
    subtitle:
      'From fabric sourcing and precision tailoring in Valanchery to workforce career development and our in-house application development division.',
    image: '/src/assets/images/service_garments_tailoring_1795794417004.jpg',
    primaryCta: 'View Showcase',
    secondaryCta: 'Our Company',
  },
];

export interface WelcomePillar {
  id: string;
  title: string;
  summary: string;
  details: string;
  deliverables: string[];
  highlighted?: boolean;
}

export const WELCOME_PILLARS: WelcomePillar[] = [
  {
    id: 'garments-production',
    title: 'Garments Manufacturing',
    summary:
      'Full-scale apparel production combining disciplined fabric sourcing, pattern cutting, stitching, and quality finishing.',
    details:
      'Our primary operation is end-to-end garment manufacturing from our Valanchery facility, supporting our in-house clothing lines and commercial production orders with consistent sizing and stitch integrity.',
    deliverables: [
      'Pattern grading, cutting & stitching lines',
      'Infant wear, menswear & contemporary apparel',
      'Multi-stage fabric & seam quality checks',
    ],
  },
  {
    id: 'career-programs',
    title: 'Career Development Programs',
    summary:
      'Dedicated career development and technical upskilling initiatives integrated into our garments operations.',
    details:
      'What sets Adambridge apart is our structured career development programs—training apprentices, tailors, quality inspectors, and production coordinators for long-term industry growth.',
    deliverables: [
      'Apparel tailoring & machinery training',
      'Quality assurance & line supervision tracks',
      'Structured career progression & placement',
    ],
    highlighted: true,
  },
  {
    id: 'app-development-team',
    title: 'Application Development Team',
    summary:
      'Our dedicated in-house software and application development unit powering internal systems and digital platforms.',
    details:
      'Alongside our core garments manufacturing, Adambridge maintains an independent in-house application development team building operational tools, brand portals, and digital solutions.',
    deliverables: [
      'Internal production & inventory tools',
      'Corporate & brand web applications',
      'Dedicated software engineering support',
    ],
  },
];

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: 'garments-manufacturing',
    number: '01.',
    title: 'Garments Manufacturing',
    description:
      'Core cut-and-sew garment production across infant wear, casualwear, and structured apparel lines.',
  },
  {
    id: 'fabric-quality',
    number: '02.',
    title: 'Fabric & Quality Control',
    description:
      'Careful textile selection, GSM inspection, shrinkage testing, and garment finishing standards.',
  },
  {
    id: 'career-development',
    number: '03.',
    title: 'Career Development',
    description:
      'Structured skill training, technical mentorship, and career advancement programs within the apparel sector.',
  },
  {
    id: 'application-team',
    number: '04.',
    title: 'Application Development',
    description:
      'Dedicated in-house software engineering division supporting enterprise web platforms and business systems.',
  },
];

export interface ReachStat {
  id: string;
  value: string;
  label: string;
}

export const REACH_STATS: ReachStat[] = [
  {id: 'stores', value: '10,000+', label: 'Stores'},
  {id: 'products', value: '100+', label: 'Products'},
  {id: 'employees', value: '100+', label: 'Employees'},
  {id: 'happy-customers', value: '1 Lakh+', label: 'Happy Customers'},
];

export interface PracticeItem {
  id: string;
  title: string;
  subtitle: string;
}

export const PRACTICE_ITEMS: PracticeItem[] = [
  {id: 'cut-sew', title: 'Cut & Sew Lines', subtitle: 'Precision Apparel Stitching'},
  {id: 'fabric-sourcing', title: 'Fabric Sourcing', subtitle: 'Cotton & Blended Textiles'},
  {id: 'quality-audit', title: 'Quality Inspection', subtitle: 'Multi-Stage Garment QA'},
  {id: 'career-training', title: 'Career Programs', subtitle: 'Skill & Leadership Growth'},
  {id: 'brand-lines', title: 'Apparel Brands', subtitle: 'Babylu, John Pilot & Zaiyara'},
  {id: 'app-team', title: 'App Development', subtitle: 'Dedicated Internal Tech Unit'},
];

export interface CompanyStat {
  id: string;
  value: string;
  label: string;
}

export const COMPANY_STATS: CompanyStat[] = [
  {id: 'brands', value: '4', label: 'Company Brands'},
  {id: 'inspection', value: '100%', label: 'Quality Inspected'},
  {id: 'programs', value: '3+', label: 'Career Tracks'},
  {id: 'year', value: '2021', label: 'Incorporated In'},
];

export type PortfolioCategory = 'All' | 'Apparel' | 'Manufacturing' | 'Programs';

export interface PortfolioItem {
  id: string;
  category: Exclude<PortfolioCategory, 'All'>;
  title: string;
  client: string;
  year: string;
  summary: string;
  details: string;
  image: string;
  deliverables: string[];
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'production-floor',
    category: 'Manufacturing',
    title: 'Valanchery Production Floor',
    client: 'Adambridge Manufacturing Unit',
    year: '2026',
    summary:
      'Organized cutting tables, industrial stitching lines, and garment racking systems supporting daily apparel output.',
    details:
      'Our primary garments manufacturing floor in Moochikal, Valanchery is structured for clean workflow from raw fabric rolls through pattern cutting, stitching, pressing, and batch dispatch.',
    image: '/src/assets/images/hero_garments_manufacturing_1795794417030.jpg',
    deliverables: ['Pattern Cutting Tables', 'Industrial Stitching Lines', 'Batch Finishing'],
  },
  {
    id: 'tailoring-craft',
    category: 'Apparel',
    title: 'Precision Tailoring & Textiles',
    client: 'Babylu · John Pilot · Zaiyara',
    year: '2026',
    summary:
      'Breathable cottons, durable blends, and disciplined stitch specifications tailored for each of our apparel brands.',
    details:
      'Every garment line produced at Adambridge undergoes careful fabric grading, pattern testing, and clean seam finishing to ensure comfort and longevity.',
    image: '/src/assets/images/service_garments_tailoring_1795794417004.jpg',
    deliverables: ['Cotton & Blended Fabrics', 'Pattern Grading', 'Seam Durability'],
  },
  {
    id: 'quality-career-desk',
    category: 'Programs',
    title: 'Quality Inspection & Skill Training',
    client: 'Career Development Division',
    year: '2025',
    summary:
      'Hands-on garment inspection mentoring and technical career development programs led by experienced supervisors.',
    details:
      'Through our signature career development programs, trainees learn real-world garment finishing, sizing verification, and production coordination alongside senior specialists.',
    image: '/src/assets/images/garment_quality_inspection_1795794418001.jpg',
    deliverables: ['Supervisor Mentorship', 'QA Inspection Training', 'Production Readiness'],
  },
  {
    id: 'apparel-collections',
    category: 'Apparel',
    title: 'Finished Apparel & Brand Lines',
    client: 'ADB Apparel Divisions',
    year: '2026',
    summary:
      'Finished garments, woven brand labels, and fabric swatch standards prepared for retail and wholesale distribution.',
    details:
      'Combining garment manufacturing discipline with dedicated brand management across Babylu, John Pilot, Zaiyara, and ADB.',
    image: '/src/assets/images/apparel_collection_showcase_1795794418766.jpg',
    deliverables: ['Finished Garment Lines', 'Woven Brand Labeling', 'Distribution Packaging'],
  },
];

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'Adambridge Private Limited maintains consistent fabric quality and clean stitching across every bulk garment dispatch we receive from their Valanchery facility.',
    author: 'Rajesh Menon',
    role: 'Procurement Director',
    organization: 'Malabar Retail Distributors',
  },
  {
    id: 't2',
    quote:
      'The career development program at Adambridge gave me practical training in garment quality inspection and opened a clear path into production supervision.',
    author: 'Fathima Nasreen',
    role: 'Production Coordinator',
    organization: 'Valanchery Operations Unit',
  },
  {
    id: 't3',
    quote:
      'Working with Adambridge across their apparel lines—from Babylu to John Pilot and Zaiyara—has been seamless thanks to their disciplined manufacturing standards.',
    author: 'Arjun Krishnan',
    role: 'Regional Partner',
    organization: 'South India Apparel Traders',
  },
];

export interface BrandItem {
  id: string;
  name: string;
  logoSrc: string;
  opticalClass: string;
}

export const BRAND_LOGOS: BrandItem[] = [
  {
    id: 'brand-adb',
    name: 'Adambridge',
    logoSrc: '/assets/aistudio/adb_43a6b33a.png',
    opticalClass: '-translate-y-[2%] scale-100',
  },
  {
    id: 'brand-babylu',
    name: 'Babylu',
    logoSrc: '/assets/aistudio/Babylu_c161935f.png',
    opticalClass: '-translate-y-[4%] scale-[0.92]',
  },
  {
    id: 'brand-john-pilot',
    name: 'John Pilot',
    logoSrc: '/assets/aistudio/JP_eb79cc56.png',
    opticalClass: 'translate-y-[2%] scale-[1.15]',
  },
  {
    id: 'brand-zaiyara',
    name: 'Zaiyara',
    logoSrc: '/assets/aistudio/zaiyara__1864648c.png',
    opticalClass: '-translate-y-[11%] scale-[0.95]',
  },
];

export const CORE_OFFERINGS_LIST: string[] = [
  'Garments Manufacturing',
  'Apparel Brand Divisions',
  'Fabric & Quality Assurance',
  'Career Development Programs',
  'In-House Application Development',
];
