import { z } from "zod";

export const leadCreateSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(120),
  email: z.string().trim().email("Please enter a valid email address").max(160),
  phone: z.string().trim().max(40).optional().default(""),
  company: z.string().trim().max(160).optional().default(""),
  serviceInterest: z
    .string()
    .trim()
    .min(2, "Please choose a service")
    .max(120),
  budget: z.string().trim().max(80).optional().default("Flexible"),
  timeline: z.string().trim().max(80).optional().default("Flexible"),
  message: z
    .string()
    .trim()
    .min(10, "Please tell us a bit more about your project (at least 10 characters)")
    .max(4000),
  sourcePage: z.string().trim().max(120).optional().default("/contact"),
  website: z.string().max(200).optional().default(""), // Honeypot field
});

export const leadUpdateSchema = z.object({
  status: z
    .enum(["new", "contacted", "qualified", "proposal", "won", "archived"])
    .optional(),
  notes: z.string().max(4000).optional(),
});

export const serviceUpsertSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(80)
    .regex(/^[a-z0-9-]+$/, "Slug must contain lowercase letters, numbers, and hyphens only"),
  title: z.string().trim().min(2).max(120),
  shortTitle: z.string().trim().min(2).max(60),
  tagline: z.string().trim().min(4).max(200),
  summary: z.string().trim().min(10).max(500),
  description: z.string().trim().min(10).max(4000),
  category: z.enum(["web", "mobile", "ai", "erp-crm", "digital-marketing", "cloud"]),
  icon: z.string().trim().min(1).max(40).default("Code2"),
  accentColor: z.enum(["blue", "gold", "purple"]).default("blue"),
  href: z.string().trim().min(1).max(160),
  features: z.array(z.string().trim().min(1)).default([]),
  deliverables: z.array(z.string().trim().min(1)).default([]),
  technologies: z.array(z.string().trim().min(1)).default([]),
  startingPrice: z.string().trim().max(60).default("Custom Quote"),
  timelineEstimate: z.string().trim().max(60).default("4–8 Weeks"),
  featured: z.boolean().default(true),
  isActive: z.boolean().default(true),
  order: z.number().int().min(0).max(999).default(10),
});

export const portfolioUpsertSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(100)
    .regex(/^[a-z0-9-]+$/, "Slug must contain lowercase letters, numbers, and hyphens only"),
  title: z.string().trim().min(2).max(160),
  client: z.string().trim().min(2).max(120),
  location: z.string().trim().max(120).default("Global"),
  category: z.enum(["web", "mobile", "ai", "erp-crm", "digital-marketing"]),
  summary: z.string().trim().min(10).max(600),
  challenge: z.string().trim().max(2000).default(""),
  solution: z.string().trim().max(2000).default(""),
  impact: z.string().trim().max(2000).default(""),
  metrics: z
    .array(
      z.object({
        label: z.string().trim().min(1).max(60),
        value: z.string().trim().min(1).max(40),
      })
    )
    .default([]),
  technologies: z.array(z.string().trim().min(1)).default([]),
  liveUrl: z.string().trim().max(300).default(""),
  accentTheme: z.enum(["blue", "gold", "purple"]).default("blue"),
  featured: z.boolean().default(false),
  isPublished: z.boolean().default(true),
  order: z.number().int().min(0).max(999).default(10),
  year: z.string().trim().max(12).default("2026"),
});

export const seoUpdateSchema = z.object({
  route: z.string().trim().min(1).max(120),
  pageLabel: z.string().trim().min(1).max(80),
  metaTitle: z.string().trim().min(3).max(160),
  metaDescription: z.string().trim().min(10).max(320),
  keywords: z.array(z.string().trim().min(1)).default([]),
  ogTitle: z.string().trim().max(160).default(""),
  ogDescription: z.string().trim().max(320).default(""),
  canonicalUrl: z.string().trim().max(240).default(""),
  noIndex: z.boolean().default(false),
});

export const siteSettingsUpdateSchema = z.object({
  companyName: z.string().trim().min(2).max(120),
  tagline: z.string().trim().min(2).max(160),
  heroBadge: z.string().trim().max(160).default(""),
  whatsappNumber: z.string().trim().min(6).max(24),
  whatsappDefaultMessage: z.string().trim().max(400).default(""),
  contactEmail: z.string().trim().email().max(160),
  contactPhone: z.string().trim().min(6).max(40),
  address: z.string().trim().min(4).max(240),
  city: z.string().trim().max(80).default("Dehradun"),
  state: z.string().trim().max(80).default("Uttarakhand"),
  country: z.string().trim().max(80).default("India"),
  gaMeasurementId: z.string().trim().max(40).default(""),
  gscVerificationCode: z.string().trim().max(120).default(""),
  socialLinks: z.object({
    linkedin: z.string().trim().max(240).default(""),
    instagram: z.string().trim().max(240).default(""),
    github: z.string().trim().max(240).default(""),
    x: z.string().trim().max(240).default(""),
  }),
  stats: z
    .array(
      z.object({
        label: z.string().trim().min(1).max(60),
        value: z.number().min(0).max(1000000),
        suffix: z.string().trim().max(12),
        detail: z.string().trim().max(140),
      })
    )
    .default([]),
});

export const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(6).max(160),
  securityCode: z
    .string()
    .trim()
    .regex(/^\d{6}$/, "6-digit security or 2FA code is required"),
});

export const strongPasswordSchema = z
  .string()
  .min(12, "Password must be at least 12 characters")
  .max(128)
  .regex(/[A-Z]/, "Password must include an uppercase letter")
  .regex(/[a-z]/, "Password must include a lowercase letter")
  .regex(/[0-9]/, "Password must include a number")
  .regex(/[^A-Za-z0-9]/, "Password must include a special character");
