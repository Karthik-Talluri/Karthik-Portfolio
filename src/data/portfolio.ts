export interface NavItem {
  label: string;
  href: string;
}

export interface SkillCategory {
  title: string;
  subtitle: string;
  items: { name: string; isPlaceholder?: boolean }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  techNote: string;
  technologies: { label: string; isPlaceholder?: boolean }[];
  screenshotLabel: string;
  githubUrl: string | null;
  liveUrl: string | null;
}

export interface CertificationPlaceholder {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
}

export const PERSONAL_INFO = {
  name: "Karthik Talluri",
  degree: "B.Tech Electronics and Communication Engineering",
  specialisation: "Artificial Intelligence and Machine Learning",
  university: "VEL Tech University",
  expectedGraduation: "2027",
  locationPlaceholder: "Chennai, Tamil Nadu",
  emailPlaceholder: "karthik.talluri@example.com (Placeholder)",
  githubPlaceholder: "https://github.com/your-username (Placeholder)",
  linkedinPlaceholder: "https://linkedin.com/in/your-profile (Placeholder)",
  resumePlaceholderPath: "/Karthik_Talluri_Resume.pdf",
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About Me", href: "#about" },
  { label: "Technical Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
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
      "A nearby product-finding platform that helps users search for products, discover nearby stores, compare prices and check product availability.",
    highlights: [
      "Search for products across nearby stores",
      "Discover local stores carrying requested items",
      "Compare prices and check product availability",
    ],
    techNote:
      "Technology stack details are left as placeholders so you can add your exact frameworks, APIs, and databases.",
    technologies: [
      { label: "Frontend Placeholder", isPlaceholder: true },
      { label: "Backend / API Placeholder", isPlaceholder: true },
      { label: "Database Placeholder", isPlaceholder: true },
      { label: "Location Services Placeholder", isPlaceholder: true },
    ],
    screenshotLabel: "NearNeed — Screenshot Placeholder (16:9)",
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: "vanguardscore",
    title: "VanguardScore",
    tagline: "Stock Market & Paper Trading Platform",
    description:
      "A stock market and paper trading platform featuring stock exploration, watchlists, positions, futures and options.",
    highlights: [
      "Stock exploration and market discovery",
      "Custom watchlists and active position tracking",
      "Futures and options features",
    ],
    techNote:
      "Technology stack details are left as placeholders so you can specify your exact stack and market data integrations.",
    technologies: [
      { label: "Frontend Placeholder", isPlaceholder: true },
      { label: "Trading Engine / API Placeholder", isPlaceholder: true },
      { label: "Database Placeholder", isPlaceholder: true },
      { label: "Market Data Placeholder", isPlaceholder: true },
    ],
    screenshotLabel: "VanguardScore — Screenshot Placeholder (16:9)",
    githubUrl: null,
    liveUrl: null,
  },
];

export const CERTIFICATIONS: CertificationPlaceholder[] = [
  {
    id: "cert-1",
    title: "Certification Title Placeholder",
    issuer: "Issuing Organization Placeholder",
    date: "Issue Date Placeholder",
    credentialId: "Credential ID / URL Placeholder",
  },
  {
    id: "cert-2",
    title: "Certification Title Placeholder",
    issuer: "Issuing Organization Placeholder",
    date: "Issue Date Placeholder",
    credentialId: "Credential ID / URL Placeholder",
  },
  {
    id: "cert-3",
    title: "Certification Title Placeholder",
    issuer: "Issuing Organization Placeholder",
    date: "Issue Date Placeholder",
    credentialId: "Credential ID / URL Placeholder",
  },
];
