export interface NavItem {
  label: string;
  href: string;
}

export interface SkillCategory {
  title: string;
  subtitle: string;
  items: { name: string; isPlaceholder?: boolean }[];
}

export interface ProjectFeatureDetail {
  title: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  techNote: string;
  technologies: { label: string; isPlaceholder?: boolean }[];
  screenshotSrc: string | null;
  screenshotLabel: string;
  screenshots: { src: string; caption: string }[];
  githubUrl: string | null;
  liveUrl: string;
  introduction: string;
  problemStatement: string;
  proposedSolution: string;
  howItWorks: string[];
  detailedFeatures: ProjectFeatureDetail[];
  architectureFlow?: string;
  challengesList?: string[];
  testingList?: string[];
  futureEnhancements?: string[];
  developmentChallengesNote: string | null;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  credentialUrl?: string | null;
}

export const PERSONAL_INFO = {
  name: "Karthik Talluri",
  degree: "B.Tech Electronics and Communication Engineering",
  specialisation: "Artificial Intelligence and Machine Learning",
  university: "VEL Tech University",
  expectedGraduation: "2027",
  location: "Chennai, Tamil Nadu",
  // Add your real contact details below when ready (leave as null until then):
  email: null as string | null,
  githubUrl: null as string | null,
  linkedinUrl: null as string | null,
  // Place your photo in public/ (e.g., "/profile.jpg") and set the path below:
  profilePhotoUrl: null as string | null,
  // Place your resume PDF in public/ (e.g., "/Karthik-Talluri-CV.pdf") and set the path below:
  resumePdfUrl: "/Karthik-Talluri-CV.pdf" as string | null,
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/#home" },
  { label: "About Me", href: "/#about" },
  { label: "Technical Skills", href: "/#skills" },
  { label: "Projects", href: "/#projects" },
  { label: "Education", href: "/#education" },
  { label: "Certifications", href: "/#certifications" },
  { label: "Contact", href: "/#contact" },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Technical Skills",
    subtitle: "Programming, Web & Design",
    items: [
      { name: "Python" },
      { name: "HTML" },
      { name: "CSS" },
      { name: "UI/UX Design" },
    ],
  },
  {
    title: "Tools & Platforms",
    subtitle: "Development & Deployment Workflow",
    items: [
      { name: "Antigravity" },
      { name: "GitHub" },
      { name: "Vercel" },
    ],
  },
  {
    title: "Academic Specialisation",
    subtitle: "Degree Focus Areas",
    items: [
      { name: "Artificial Intelligence" },
      { name: "Machine Learning" },
      { name: "Electronics & Communication Engineering" },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "nearneed",
    title: "NearNeed",
    tagline: "Nearby Product Discovery & Reservation Platform",
    description:
      "NearNeed is a full-stack web application that helps customers search for products in nearby physical stores, compare prices and stock availability, and reserve products for pickup.",
    highlights: [
      "Product search & nearby store discovery with price and stock details",
      "Authenticated customer product reservations & cancellation workflow",
      "Store-owner product, inventory & reservation management via Next.js + Prisma",
    ],
    techNote: "Full-stack technologies used in NearNeed:",
    technologies: [
      { label: "Next.js" },
      { label: "React" },
      { label: "TypeScript" },
      { label: "Tailwind CSS" },
      { label: "Node.js" },
      { label: "REST APIs" },
      { label: "PostgreSQL" },
      { label: "Supabase" },
      { label: "Prisma ORM" },
      { label: "Google Antigravity AI" },
      { label: "Git & GitHub" },
      { label: "Vercel" },
    ],
    screenshotSrc: null,
    screenshotLabel: "NearNeed — Screenshot Area (16:9)",
    screenshots: [],
    githubUrl: null,
    liveUrl: "https://near-need.vercel.app/",
    introduction:
      "NearNeed is a full-stack web application designed to help customers find products and accessories available in nearby physical stores. Instead of visiting multiple shops or contacting different store owners to check availability, customers can search online, discover nearby stores, compare prices and stock information, and reserve products for pickup.",
    problemStatement:
      "Customers often visit multiple shops without knowing which nearby stores have an item in stock, struggle to compare local prices, waste time calling stores, and face uncertainty about whether a product will still be available when they arrive. Small local retailers also lack a convenient digital platform to showcase inventory and manage reservations.",
    proposedSolution:
      "NearNeed connects customers and local retailers through a centralized digital marketplace featuring product search, nearby store discovery, price and availability details, customer reservations, and store-owner product, inventory, and reservation management.",
    howItWorks: [
      "Customers search for a product by name or keyword; backend API routes query matching records from PostgreSQL via Prisma ORM.",
      "Users explore nearby stores offering the product, compare prices and stock quantities, and inspect store and product details.",
      "Authenticated customers reserve available items for pickup (or cancel eligible reservations with safe stock restoration), while store owners manage products, inventory, and reservation statuses.",
    ],
    detailedFeatures: [
      {
        title: "Customer, Store Owner & Platform Roles",
        description:
          "Supports customers searching and reserving products, store owners managing listings, stock, and reservations with server-side ownership checks, and an admin role concept for platform-level management.",
      },
      {
        title: "Product Search & Nearby Store Discovery",
        description:
          "Search API processes product keywords against the PostgreSQL database to surface matching products and the local stores carrying them.",
      },
      {
        title: "Price & Availability Comparison",
        description:
          "Presents clear product prices and stock quantities across local stores so customers can compare options before visiting.",
      },
      {
        title: "Store & Product Management",
        description:
          "Store owners can add products, update prices and stock quantities, activate or deactivate listings, and remove active listings while preserving historical records.",
      },
      {
        title: "Reservation & Cancellation Workflow",
        description:
          "Validates product availability during reservation creation, updates inventory consistently, and restores stock on eligible cancellations while protecting against duplicate stock restoration.",
      },
      {
        title: "Full-Stack Architecture & Hosting",
        description:
          "Built with a Next.js and React frontend, Next.js REST API routes, Prisma ORM over Supabase PostgreSQL, and deployed on Vercel.",
      },
    ],
    architectureFlow:
      "User → Next.js / React Interface → Backend API → Prisma ORM → PostgreSQL Database → Backend Response → User Interface",
    testingList: [
      "TypeScript checks & production build verification",
      "Product search API testing",
      "Authentication, authorization & store-owner access validation",
      "Product management, reservation creation/cancellation & inventory consistency checks",
    ],
    challengesList: [
      "Connecting the Next.js frontend cleanly with REST backend APIs",
      "Integrating PostgreSQL through Prisma ORM and maintaining inventory consistency during reservations",
      "Handling reservation cancellations safely without duplicate stock restoration",
      "Implementing authentication, store-ownership access control, and Vercel + Supabase deployment",
    ],
    futureEnhancements: [
      "Interactive nearby-store maps & distance-based store discovery",
      "Product recommendations, store ratings, and customer reviews",
      "Online payment integration & real-time inventory updates",
      "Reservation status notifications & advanced store-owner analytics",
    ],
    developmentChallengesNote:
      "Developed using Google Antigravity AI for AI-assisted planning, component generation, API implementation, database integration, debugging, and build validation.",
  },
  {
    id: "vanguardscore",
    title: "VanguardScore",
    tagline: "Stock Market & Paper Trading Platform",
    description:
      "VanguardScore is a stock market exploration and paper trading platform.",
    highlights: [
      "Stock exploration and custom watchlists",
      "Positions and paper trading workflows",
      "Futures and options features",
    ],
    techNote:
      "Technology stack details can be added from your VanguardScore repository.",
    technologies: [
      { label: "Tech Stack Pending", isPlaceholder: true },
    ],
    screenshotSrc: null,
    screenshotLabel: "VanguardScore — Screenshot Area (16:9)",
    screenshots: [],
    githubUrl: null,
    liveUrl: "https://vanguard-stocks-frontend.vercel.app/",
    introduction:
      "VanguardScore is a stock market exploration and paper trading platform.",
    problemStatement:
      "New and practicing market participants need a structured environment to explore stocks, monitor instruments, and practice trading strategies without risking real capital.",
    proposedSolution:
      "VanguardScore provides an integrated stock market exploration and paper trading experience with watchlists, position tracking, and futures and options features.",
    howItWorks: [
      "Users explore stock listings and market instruments within the platform.",
      "Traders organize symbols of interest into custom watchlists for ongoing tracking.",
      "Users practice paper trading by managing simulated positions alongside futures and options features.",
    ],
    detailedFeatures: [
      {
        title: "Stock Exploration",
        description:
          "Browse and explore stock market listings and instrument details in one interface.",
      },
      {
        title: "Watchlist",
        description:
          "Save and monitor selected stocks in personalized watchlists.",
      },
      {
        title: "Positions & Paper Trading",
        description:
          "Track active paper trading positions and practice simulated market workflows.",
      },
      {
        title: "Futures & Options",
        description:
          "Includes futures and options features for exploring derivative instruments alongside equities.",
      },
    ],
    developmentChallengesNote: null,
  },
];

// Add your verified certifications here when ready:
export const CERTIFICATIONS: CertificationItem[] = [];
