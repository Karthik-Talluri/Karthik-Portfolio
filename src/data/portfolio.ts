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
    tagline: "Nearby Product-Finding Platform",
    description:
      "NearNeed is a nearby product finder that helps users search for products, discover nearby stores, compare prices and check product availability.",
    highlights: [
      "Product search and nearby store discovery",
      "Price and availability comparison",
      "Reservation workflow with customer, store owner and admin roles",
    ],
    techNote:
      "Technology stack details can be added from your NearNeed repository.",
    technologies: [
      { label: "Tech Stack Pending", isPlaceholder: true },
    ],
    screenshotSrc: null,
    screenshotLabel: "NearNeed — Screenshot Area (16:9)",
    screenshots: [],
    githubUrl: null,
    liveUrl: "https://near-need.vercel.app/",
    introduction:
      "NearNeed is a nearby product finder that helps users search for products, discover nearby stores, compare prices and check product availability.",
    problemStatement:
      "Shoppers looking for specific items often do not know which nearby stores currently have the product in stock or how prices compare across local sellers before visiting in person.",
    proposedSolution:
      "NearNeed brings local store listings, product pricing, real-time availability checks, and reservation workflows together into a single platform serving customers, store owners, and administrators.",
    howItWorks: [
      "Customers search for a product and discover nearby stores carrying the requested item.",
      "Users compare prices, check product availability, and view store and product information.",
      "Customers can reserve available items through the reservation workflow while store owners manage listings and admins oversee the platform.",
    ],
    detailedFeatures: [
      {
        title: "Customer, Store Owner & Admin Roles",
        description:
          "Role-based workflows supporting shoppers searching for items, store owners managing store and product information, and administrators overseeing platform operations.",
      },
      {
        title: "Product Search & Nearby Store Discovery",
        description:
          "Enables users to search for products and discover nearby stores carrying what they need.",
      },
      {
        title: "Price & Availability Comparison",
        description:
          "Lets users compare prices across local stores and check whether products are currently in stock.",
      },
      {
        title: "Store & Product Information",
        description:
          "Displays structured store details alongside product listings so shoppers have clear information before visiting.",
      },
      {
        title: "Reservation Workflow",
        description:
          "Supports reserving products from nearby stores to streamline local pickup.",
      },
    ],
    developmentChallengesNote: null,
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
