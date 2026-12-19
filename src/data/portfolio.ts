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
  screenshotSrc: string | null;
  screenshotLabel: string;
  githubUrl: string | null;
  liveUrl: string | null;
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
      "Technology stack details can be added here when ready.",
    technologies: [
      { label: "Tech Stack Pending", isPlaceholder: true },
    ],
    screenshotSrc: null,
    screenshotLabel: "NearNeed — Screenshot Area (16:9)",
    githubUrl: null,
    liveUrl: "https://near-need.vercel.app/",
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
      "Technology stack details can be added here when ready.",
    technologies: [
      { label: "Tech Stack Pending", isPlaceholder: true },
    ],
    screenshotSrc: null,
    screenshotLabel: "VanguardScore — Screenshot Area (16:9)",
    githubUrl: null,
    liveUrl: "https://vanguard-stocks-frontend.vercel.app/",
  },
];

// Add your verified certifications here when ready:
export const CERTIFICATIONS: CertificationItem[] = [];
