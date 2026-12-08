export type DbMode = "mongodb" | "local-json";

export type AccentTheme = "blue" | "gold" | "purple";

export type LeadStatus =
  | "new"
  | "contacted"
  | "qualified"
  | "proposal"
  | "won"
  | "archived";

export interface LeadRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  serviceInterest: string;
  budget: string;
  timeline: string;
  message: string;
  sourcePage: string;
  status: LeadStatus;
  notes: string;
  emailNotified: boolean;
  createdAt: string;
  updatedAt: string;
}

export type ServiceCategory =
  | "web"
  | "mobile"
  | "ai"
  | "erp-crm"
  | "digital-marketing"
  | "cloud";

export interface ServiceRecord {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  description: string;
  category: ServiceCategory;
  icon: string;
  accentColor: AccentTheme;
  href: string;
  features: string[];
  deliverables: string[];
  technologies: string[];
  startingPrice: string;
  timelineEstimate: string;
  featured: boolean;
  isActive: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export type PortfolioCategory =
  | "web"
  | "mobile"
  | "ai"
  | "erp-crm"
  | "digital-marketing";

export interface PortfolioMetric {
  label: string;
  value: string;
}

export interface PortfolioProjectRecord {
  id: string;
  slug: string;
  title: string;
  client: string;
  location: string;
  category: PortfolioCategory;
  summary: string;
  challenge: string;
  solution: string;
  impact: string;
  metrics: PortfolioMetric[];
  technologies: string[];
  liveUrl: string;
  accentTheme: AccentTheme;
  featured: boolean;
  isPublished: boolean;
  order: number;
  year: string;
  createdAt: string;
  updatedAt: string;
}

export interface SeoConfigRecord {
  id: string;
  route: string;
  pageLabel: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  ogTitle: string;
  ogDescription: string;
  canonicalUrl: string;
  noIndex: boolean;
  updatedAt: string;
}

export interface StatItem {
  label: string;
  value: number;
  suffix: string;
  detail: string;
}

export interface SiteSettingsRecord {
  id: string;
  key: "global";
  companyName: string;
  tagline: string;
  heroBadge: string;
  whatsappNumber: string;
  whatsappDefaultMessage: string;
  contactEmail: string;
  contactPhone: string;
  address: string;
  city: string;
  state: string;
  country: string;
  gaMeasurementId: string;
  gscVerificationCode: string;
  socialLinks: {
    linkedin: string;
    instagram: string;
    github: string;
    x: string;
  };
  stats: StatItem[];
  updatedAt: string;
}

export interface AdminUserRecord {
  id: string;
  email: string;
  name: string;
  passwordHash: string;
  securityPinHash: string;
  totpSecret: string;
  totpEnabled: boolean;
  tokenVersion: number;
  role: "superadmin" | "editor";
  createdAt: string;
}

export interface AdminSessionUser {
  id: string;
  email: string;
  name: string;
  role: "superadmin" | "editor";
  tokenVersion: number;
}
