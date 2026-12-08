import mongoose, { Schema, type Model, type Document } from "mongoose";
import type {
  AccentTheme,
  LeadStatus,
  PortfolioCategory,
  ServiceCategory,
} from "@/types/cms";

export interface ILeadDoc extends Document {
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
  createdAt: Date;
  updatedAt: Date;
}

const LeadSchema = new Schema<ILeadDoc>(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 160 },
    phone: { type: String, default: "", trim: true, maxlength: 40 },
    company: { type: String, default: "", trim: true, maxlength: 160 },
    serviceInterest: { type: String, required: true, trim: true, maxlength: 120 },
    budget: { type: String, default: "Flexible", trim: true, maxlength: 80 },
    timeline: { type: String, default: "Flexible", trim: true, maxlength: 80 },
    message: { type: String, required: true, trim: true, maxlength: 4000 },
    sourcePage: { type: String, default: "/contact", trim: true },
    status: {
      type: String,
      enum: ["new", "contacted", "qualified", "proposal", "won", "archived"],
      default: "new",
    },
    notes: { type: String, default: "", maxlength: 4000 },
    emailNotified: { type: Boolean, default: false },
  },
  { timestamps: true }
);

LeadSchema.index({ createdAt: -1 });
LeadSchema.index({ status: 1 });

export interface IServiceDoc extends Document {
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
  createdAt: Date;
  updatedAt: Date;
}

const ServiceSchema = new Schema<IServiceDoc>(
  {
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    title: { type: String, required: true, trim: true },
    shortTitle: { type: String, required: true, trim: true },
    tagline: { type: String, required: true, trim: true },
    summary: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ["web", "mobile", "ai", "erp-crm", "digital-marketing", "cloud"],
      default: "web",
    },
    icon: { type: String, default: "Code2" },
    accentColor: { type: String, enum: ["blue", "gold", "purple"], default: "blue" },
    href: { type: String, required: true, trim: true },
    features: { type: [String], default: [] },
    deliverables: { type: [String], default: [] },
    technologies: { type: [String], default: [] },
    startingPrice: { type: String, default: "Custom Quote" },
    timelineEstimate: { type: String, default: "4–8 Weeks" },
    featured: { type: Boolean, default: true },
    isActive: { type: Boolean, default: true },
    order: { type: Number, default: 10 },
  },
  { timestamps: true }
);

ServiceSchema.index({ order: 1 });

export interface IPortfolioDoc extends Document {
  slug: string;
  title: string;
  client: string;
  location: string;
  category: PortfolioCategory;
  summary: string;
  challenge: string;
  solution: string;
  impact: string;
  metrics: { label: string; value: string }[];
  technologies: string[];
  liveUrl: string;
  accentTheme: AccentTheme;
  featured: boolean;
  isPublished: boolean;
  order: number;
  year: string;
  createdAt: Date;
  updatedAt: Date;
}

const PortfolioSchema = new Schema<IPortfolioDoc>(
  {
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    title: { type: String, required: true, trim: true },
    client: { type: String, required: true, trim: true },
    location: { type: String, default: "Global", trim: true },
    category: {
      type: String,
      enum: ["web", "mobile", "ai", "erp-crm", "digital-marketing"],
      default: "web",
    },
    summary: { type: String, required: true, trim: true },
    challenge: { type: String, default: "", trim: true },
    solution: { type: String, default: "", trim: true },
    impact: { type: String, default: "", trim: true },
    metrics: {
      type: [{ label: String, value: String }],
      default: [],
    },
    technologies: { type: [String], default: [] },
    liveUrl: { type: String, default: "" },
    accentTheme: { type: String, enum: ["blue", "gold", "purple"], default: "blue" },
    featured: { type: Boolean, default: false },
    isPublished: { type: Boolean, default: true },
    order: { type: Number, default: 10 },
    year: { type: String, default: "2026" },
  },
  { timestamps: true }
);

PortfolioSchema.index({ order: 1, createdAt: -1 });

export interface ISeoDoc extends Document {
  route: string;
  pageLabel: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  ogTitle: string;
  ogDescription: string;
  canonicalUrl: string;
  noIndex: boolean;
  updatedAt: Date;
}

const SeoSchema = new Schema<ISeoDoc>(
  {
    route: { type: String, required: true, unique: true, trim: true },
    pageLabel: { type: String, required: true, trim: true },
    metaTitle: { type: String, required: true, trim: true },
    metaDescription: { type: String, required: true, trim: true },
    keywords: { type: [String], default: [] },
    ogTitle: { type: String, default: "", trim: true },
    ogDescription: { type: String, default: "", trim: true },
    canonicalUrl: { type: String, default: "", trim: true },
    noIndex: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export interface ISiteSettingsDoc extends Document {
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
  stats: { label: string; value: number; suffix: string; detail: string }[];
  updatedAt: Date;
}

const SiteSettingsSchema = new Schema<ISiteSettingsDoc>(
  {
    key: { type: String, required: true, unique: true, default: "global" },
    companyName: { type: String, required: true },
    tagline: { type: String, required: true },
    heroBadge: { type: String, default: "" },
    whatsappNumber: { type: String, required: true },
    whatsappDefaultMessage: { type: String, default: "" },
    contactEmail: { type: String, required: true },
    contactPhone: { type: String, required: true },
    address: { type: String, required: true },
    city: { type: String, default: "Dehradun" },
    state: { type: String, default: "Uttarakhand" },
    country: { type: String, default: "India" },
    gaMeasurementId: { type: String, default: "" },
    gscVerificationCode: { type: String, default: "" },
    socialLinks: {
      linkedin: { type: String, default: "" },
      instagram: { type: String, default: "" },
      github: { type: String, default: "" },
      x: { type: String, default: "" },
    },
    stats: {
      type: [{ label: String, value: Number, suffix: String, detail: String }],
      default: [],
    },
  },
  { timestamps: true }
);

export interface IAdminUserDoc extends Document {
  email: string;
  name: string;
  passwordHash: string;
  securityPinHash: string;
  totpSecret: string;
  totpEnabled: boolean;
  tokenVersion: number;
  role: "superadmin" | "editor";
  createdAt: Date;
}

const AdminUserSchema = new Schema<IAdminUserDoc>(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    name: { type: String, required: true, trim: true },
    passwordHash: { type: String, required: true },
    securityPinHash: { type: String, required: true },
    totpSecret: { type: String, default: "" },
    totpEnabled: { type: Boolean, default: false },
    tokenVersion: { type: Number, default: 1 },
    role: { type: String, enum: ["superadmin", "editor"], default: "superadmin" },
  },
  { timestamps: true }
);

export const LeadModel: Model<ILeadDoc> =
  mongoose.models.Lead || mongoose.model<ILeadDoc>("Lead", LeadSchema);

export const ServiceModel: Model<IServiceDoc> =
  mongoose.models.Service || mongoose.model<IServiceDoc>("Service", ServiceSchema);

export const PortfolioModel: Model<IPortfolioDoc> =
  mongoose.models.Portfolio ||
  mongoose.model<IPortfolioDoc>("Portfolio", PortfolioSchema);

export const SeoConfigModel: Model<ISeoDoc> =
  mongoose.models.SeoConfig || mongoose.model<ISeoDoc>("SeoConfig", SeoSchema);

export const SiteSettingsModel: Model<ISiteSettingsDoc> =
  mongoose.models.SiteSettings ||
  mongoose.model<ISiteSettingsDoc>("SiteSettings", SiteSettingsSchema);

export const AdminUserModel: Model<IAdminUserDoc> =
  mongoose.models.AdminUser ||
  mongoose.model<IAdminUserDoc>("AdminUser", AdminUserSchema);
