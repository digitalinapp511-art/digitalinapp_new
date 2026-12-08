import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import type {
  AdminUserRecord,
  LeadRecord,
  LeadStatus,
  PortfolioProjectRecord,
  SeoConfigRecord,
  ServiceRecord,
  SiteSettingsRecord,
} from "@/types/cms";
import {
  connectDatabase,
  readLocalDb,
  updateLocalDb,
} from "@/server/db/connect";
import {
  AdminUserModel,
  LeadModel,
  PortfolioModel,
  SeoConfigModel,
  ServiceModel,
  SiteSettingsModel,
} from "@/server/db/models";
import { verifyTotpCode, generateTotpSecret } from "@/server/auth/totp";
import {
  DEFAULT_SEO_CONFIGS,
  DEFAULT_SERVICES,
  DEFAULT_SITE_SETTINGS,
} from "@/server/seed/defaultData";

function toIso(dateValue: unknown): string {
  if (dateValue instanceof Date) return dateValue.toISOString();
  if (typeof dateValue === "string") return dateValue;
  return new Date().toISOString();
}

function mapLeadDoc(doc: Record<string, unknown>): LeadRecord {
  return {
    id: String(doc._id ?? doc.id),
    name: String(doc.name ?? ""),
    email: String(doc.email ?? ""),
    phone: String(doc.phone ?? ""),
    company: String(doc.company ?? ""),
    serviceInterest: String(doc.serviceInterest ?? ""),
    budget: String(doc.budget ?? "Flexible"),
    timeline: String(doc.timeline ?? "Flexible"),
    message: String(doc.message ?? ""),
    sourcePage: String(doc.sourcePage ?? "/contact"),
    status: (doc.status as LeadStatus) ?? "new",
    notes: String(doc.notes ?? ""),
    emailNotified: Boolean(doc.emailNotified),
    createdAt: toIso(doc.createdAt),
    updatedAt: toIso(doc.updatedAt),
  };
}

function mapServiceDoc(doc: Record<string, unknown>): ServiceRecord {
  return {
    id: String(doc._id ?? doc.id),
    slug: String(doc.slug ?? ""),
    title: String(doc.title ?? ""),
    shortTitle: String(doc.shortTitle ?? ""),
    tagline: String(doc.tagline ?? ""),
    summary: String(doc.summary ?? ""),
    description: String(doc.description ?? ""),
    category: (doc.category as ServiceRecord["category"]) ?? "web",
    icon: String(doc.icon ?? "Code2"),
    accentColor: (doc.accentColor as ServiceRecord["accentColor"]) ?? "blue",
    href: String(doc.href ?? `/services/${String(doc.slug ?? "")}`),
    features: Array.isArray(doc.features) ? doc.features.map(String) : [],
    deliverables: Array.isArray(doc.deliverables) ? doc.deliverables.map(String) : [],
    technologies: Array.isArray(doc.technologies) ? doc.technologies.map(String) : [],
    startingPrice: String(doc.startingPrice ?? "Custom Quote"),
    timelineEstimate: String(doc.timelineEstimate ?? "4–8 Weeks"),
    featured: Boolean(doc.featured),
    isActive: doc.isActive !== false,
    order: Number(doc.order ?? 10),
    createdAt: toIso(doc.createdAt),
    updatedAt: toIso(doc.updatedAt),
  };
}

function mapPortfolioDoc(doc: Record<string, unknown>): PortfolioProjectRecord {
  const rawMetrics = Array.isArray(doc.metrics) ? doc.metrics : [];
  return {
    id: String(doc._id ?? doc.id),
    slug: String(doc.slug ?? ""),
    title: String(doc.title ?? ""),
    client: String(doc.client ?? ""),
    location: String(doc.location ?? "Global"),
    category: (doc.category as PortfolioProjectRecord["category"]) ?? "web",
    summary: String(doc.summary ?? ""),
    challenge: String(doc.challenge ?? ""),
    solution: String(doc.solution ?? ""),
    impact: String(doc.impact ?? ""),
    metrics: rawMetrics.map((m: Record<string, unknown>) => ({
      label: String(m?.label ?? ""),
      value: String(m?.value ?? ""),
    })),
    technologies: Array.isArray(doc.technologies) ? doc.technologies.map(String) : [],
    liveUrl: String(doc.liveUrl ?? ""),
    accentTheme: (doc.accentTheme as PortfolioProjectRecord["accentTheme"]) ?? "blue",
    featured: Boolean(doc.featured),
    isPublished: doc.isPublished !== false,
    order: Number(doc.order ?? 10),
    year: String(doc.year ?? "2026"),
    createdAt: toIso(doc.createdAt),
    updatedAt: toIso(doc.updatedAt),
  };
}

function mapSeoDoc(doc: Record<string, unknown>): SeoConfigRecord {
  return {
    id: String(doc._id ?? doc.id),
    route: String(doc.route ?? "/"),
    pageLabel: String(doc.pageLabel ?? "Page"),
    metaTitle: String(doc.metaTitle ?? ""),
    metaDescription: String(doc.metaDescription ?? ""),
    keywords: Array.isArray(doc.keywords) ? doc.keywords.map(String) : [],
    ogTitle: String(doc.ogTitle ?? ""),
    ogDescription: String(doc.ogDescription ?? ""),
    canonicalUrl: String(doc.canonicalUrl ?? ""),
    noIndex: Boolean(doc.noIndex),
    updatedAt: toIso(doc.updatedAt),
  };
}

function mapSettingsDoc(doc: Record<string, unknown>): SiteSettingsRecord {
  const social = (doc.socialLinks as Record<string, unknown>) ?? {};
  const stats = Array.isArray(doc.stats) ? doc.stats : DEFAULT_SITE_SETTINGS.stats;
  return {
    id: String(doc._id ?? doc.id ?? "settings-global"),
    key: "global",
    companyName: String(doc.companyName ?? DEFAULT_SITE_SETTINGS.companyName),
    tagline: String(doc.tagline ?? DEFAULT_SITE_SETTINGS.tagline),
    heroBadge: String(doc.heroBadge ?? DEFAULT_SITE_SETTINGS.heroBadge),
    whatsappNumber: String(doc.whatsappNumber ?? DEFAULT_SITE_SETTINGS.whatsappNumber),
    whatsappDefaultMessage: String(
      doc.whatsappDefaultMessage ?? DEFAULT_SITE_SETTINGS.whatsappDefaultMessage
    ),
    contactEmail: String(doc.contactEmail ?? DEFAULT_SITE_SETTINGS.contactEmail),
    contactPhone: String(doc.contactPhone ?? DEFAULT_SITE_SETTINGS.contactPhone),
    address: String(doc.address ?? DEFAULT_SITE_SETTINGS.address),
    city: String(doc.city ?? DEFAULT_SITE_SETTINGS.city),
    state: String(doc.state ?? DEFAULT_SITE_SETTINGS.state),
    country: String(doc.country ?? DEFAULT_SITE_SETTINGS.country),
    gaMeasurementId: String(doc.gaMeasurementId ?? ""),
    gscVerificationCode: String(doc.gscVerificationCode ?? ""),
    socialLinks: {
      linkedin: String(social.linkedin ?? ""),
      instagram: String(social.instagram ?? ""),
      github: String(social.github ?? ""),
      x: String(social.x ?? ""),
    },
    stats: stats.map((s: Record<string, unknown>) => ({
      label: String(s?.label ?? ""),
      value: Number(s?.value ?? 0),
      suffix: String(s?.suffix ?? ""),
      detail: String(s?.detail ?? ""),
    })),
    updatedAt: toIso(doc.updatedAt),
  };
}

/* ============================================================================
 * LEADS
 * ========================================================================== */

export async function listLeads(filter?: {
  status?: string;
  search?: string;
}): Promise<LeadRecord[]> {
  const { mode } = await connectDatabase();
  let items: LeadRecord[];
  if (mode === "mongodb") {
    const query: Record<string, unknown> = {};
    if (filter?.status && filter.status !== "all") {
      query.status = filter.status;
    }
    const docs = await LeadModel.find(query).sort({ createdAt: -1 }).lean();
    items = docs.map((d) => mapLeadDoc(d as unknown as Record<string, unknown>));
  } else {
    const db = await readLocalDb();
    items = [...db.leads].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    if (filter?.status && filter.status !== "all") {
      items = items.filter((l) => l.status === filter.status);
    }
  }

  if (filter?.search?.trim()) {
    const q = filter.search.trim().toLowerCase();
    items = items.filter(
      (l) =>
        l.name.toLowerCase().includes(q) ||
        l.email.toLowerCase().includes(q) ||
        l.company.toLowerCase().includes(q) ||
        l.serviceInterest.toLowerCase().includes(q) ||
        l.message.toLowerCase().includes(q)
    );
  }
  return items;
}

export async function createLead(
  input: Omit<LeadRecord, "id" | "status" | "notes" | "emailNotified" | "createdAt" | "updatedAt"> & {
    emailNotified?: boolean;
  }
): Promise<LeadRecord> {
  const { mode } = await connectDatabase();
  if (mode === "mongodb") {
    const created = await LeadModel.create({
      ...input,
      status: "new",
      notes: "",
      emailNotified: Boolean(input.emailNotified),
    });
    return mapLeadDoc(created.toObject() as unknown as Record<string, unknown>);
  }

  const now = new Date().toISOString();
  const record: LeadRecord = {
    id: `lead-${crypto.randomUUID().slice(0, 8)}`,
    ...input,
    status: "new",
    notes: "",
    emailNotified: Boolean(input.emailNotified),
    createdAt: now,
    updatedAt: now,
  };
  await updateLocalDb((db) => {
    db.leads.unshift(record);
  });
  return record;
}

export async function updateLead(
  id: string,
  updates: Partial<Pick<LeadRecord, "status" | "notes" | "emailNotified">>
): Promise<LeadRecord | null> {
  const { mode } = await connectDatabase();
  if (mode === "mongodb") {
    const updated = await LeadModel.findByIdAndUpdate(
      id,
      { $set: updates },
      { new: true }
    ).lean();
    return updated ? mapLeadDoc(updated as unknown as Record<string, unknown>) : null;
  }

  return updateLocalDb((db) => {
    const idx = db.leads.findIndex((l) => l.id === id);
    if (idx === -1) return null;
    db.leads[idx] = {
      ...db.leads[idx],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    return db.leads[idx];
  });
}

export async function deleteLead(id: string): Promise<boolean> {
  const { mode } = await connectDatabase();
  if (mode === "mongodb") {
    const res = await LeadModel.findByIdAndDelete(id);
    return Boolean(res);
  }
  return updateLocalDb((db) => {
    const before = db.leads.length;
    db.leads = db.leads.filter((l) => l.id !== id);
    return db.leads.length < before;
  });
}

/* ============================================================================
 * SERVICES
 * ========================================================================== */

export async function listServices(options?: {
  includeInactive?: boolean;
}): Promise<ServiceRecord[]> {
  const { mode } = await connectDatabase();
  let items: ServiceRecord[];
  if (mode === "mongodb") {
    const query = options?.includeInactive ? {} : { isActive: true };
    const docs = await ServiceModel.find(query).sort({ order: 1, createdAt: 1 }).lean();
    items = docs.map((d) => mapServiceDoc(d as unknown as Record<string, unknown>));
  } else {
    const db = await readLocalDb();
    items = [...db.services].sort((a, b) => a.order - b.order);
    if (!options?.includeInactive) {
      items = items.filter((s) => s.isActive);
    }
  }
  return items.length > 0 ? items : DEFAULT_SERVICES;
}

export async function getServiceBySlug(slug: string): Promise<ServiceRecord | null> {
  const services = await listServices({ includeInactive: true });
  return services.find((s) => s.slug === slug) ?? null;
}

export async function createService(
  input: Omit<ServiceRecord, "id" | "createdAt" | "updatedAt">
): Promise<ServiceRecord> {
  const { mode } = await connectDatabase();
  if (mode === "mongodb") {
    const created = await ServiceModel.create(input);
    return mapServiceDoc(created.toObject() as unknown as Record<string, unknown>);
  }

  const now = new Date().toISOString();
  const record: ServiceRecord = {
    id: `srv-${crypto.randomUUID().slice(0, 8)}`,
    ...input,
    createdAt: now,
    updatedAt: now,
  };
  await updateLocalDb((db) => {
    if (db.services.some((s) => s.slug === record.slug)) {
      throw new Error("A service with this slug already exists");
    }
    db.services.push(record);
  });
  return record;
}

export async function updateService(
  id: string,
  updates: Partial<Omit<ServiceRecord, "id" | "createdAt" | "updatedAt">>
): Promise<ServiceRecord | null> {
  const { mode } = await connectDatabase();
  if (mode === "mongodb") {
    const updated = await ServiceModel.findByIdAndUpdate(
      id,
      { $set: updates },
      { new: true }
    ).lean();
    return updated ? mapServiceDoc(updated as unknown as Record<string, unknown>) : null;
  }

  return updateLocalDb((db) => {
    const idx = db.services.findIndex((s) => s.id === id);
    if (idx === -1) return null;
    db.services[idx] = {
      ...db.services[idx],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    return db.services[idx];
  });
}

export async function deleteService(id: string): Promise<boolean> {
  const { mode } = await connectDatabase();
  if (mode === "mongodb") {
    const res = await ServiceModel.findByIdAndDelete(id);
    return Boolean(res);
  }
  return updateLocalDb((db) => {
    const before = db.services.length;
    db.services = db.services.filter((s) => s.id !== id);
    return db.services.length < before;
  });
}

/* ============================================================================
 * PORTFOLIO
 * ========================================================================== */

export async function listPortfolio(options?: {
  includeUnpublished?: boolean;
  category?: string;
  featuredOnly?: boolean;
}): Promise<PortfolioProjectRecord[]> {
  const { mode } = await connectDatabase();
  let items: PortfolioProjectRecord[];
  if (mode === "mongodb") {
    const query: Record<string, unknown> = {};
    if (!options?.includeUnpublished) query.isPublished = true;
    if (options?.category && options.category !== "all") query.category = options.category;
    if (options?.featuredOnly) query.featured = true;
    const docs = await PortfolioModel.find(query).sort({ order: 1, createdAt: -1 }).lean();
    items = docs.map((d) => mapPortfolioDoc(d as unknown as Record<string, unknown>));
  } else {
    const db = await readLocalDb();
    items = [...db.portfolio].sort((a, b) => a.order - b.order);
    if (!options?.includeUnpublished) items = items.filter((p) => p.isPublished);
    if (options?.category && options.category !== "all") {
      items = items.filter((p) => p.category === options.category);
    }
    if (options?.featuredOnly) items = items.filter((p) => p.featured);
  }
  return items;
}

export async function createPortfolioProject(
  input: Omit<PortfolioProjectRecord, "id" | "createdAt" | "updatedAt">
): Promise<PortfolioProjectRecord> {
  const { mode } = await connectDatabase();
  if (mode === "mongodb") {
    const created = await PortfolioModel.create(input);
    return mapPortfolioDoc(created.toObject() as unknown as Record<string, unknown>);
  }

  const now = new Date().toISOString();
  const record: PortfolioProjectRecord = {
    id: `proj-${crypto.randomUUID().slice(0, 8)}`,
    ...input,
    createdAt: now,
    updatedAt: now,
  };
  await updateLocalDb((db) => {
    if (db.portfolio.some((p) => p.slug === record.slug)) {
      throw new Error("A portfolio project with this slug already exists");
    }
    db.portfolio.push(record);
  });
  return record;
}

export async function updatePortfolioProject(
  id: string,
  updates: Partial<Omit<PortfolioProjectRecord, "id" | "createdAt" | "updatedAt">>
): Promise<PortfolioProjectRecord | null> {
  const { mode } = await connectDatabase();
  if (mode === "mongodb") {
    const updated = await PortfolioModel.findByIdAndUpdate(
      id,
      { $set: updates },
      { new: true }
    ).lean();
    return updated ? mapPortfolioDoc(updated as unknown as Record<string, unknown>) : null;
  }

  return updateLocalDb((db) => {
    const idx = db.portfolio.findIndex((p) => p.id === id);
    if (idx === -1) return null;
    db.portfolio[idx] = {
      ...db.portfolio[idx],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    return db.portfolio[idx];
  });
}

export async function deletePortfolioProject(id: string): Promise<boolean> {
  const { mode } = await connectDatabase();
  if (mode === "mongodb") {
    const res = await PortfolioModel.findByIdAndDelete(id);
    return Boolean(res);
  }
  return updateLocalDb((db) => {
    const before = db.portfolio.length;
    db.portfolio = db.portfolio.filter((p) => p.id !== id);
    return db.portfolio.length < before;
  });
}

/* ============================================================================
 * SEO CONFIGS
 * ========================================================================== */

export async function listSeoConfigs(): Promise<SeoConfigRecord[]> {
  const { mode } = await connectDatabase();
  if (mode === "mongodb") {
    const docs = await SeoConfigModel.find({}).sort({ route: 1 }).lean();
    return docs.map((d) => mapSeoDoc(d as unknown as Record<string, unknown>));
  }
  const db = await readLocalDb();
  return [...db.seo].sort((a, b) => a.route.localeCompare(b.route));
}

export async function getSeoForRoute(route: string): Promise<SeoConfigRecord | null> {
  const configs = await listSeoConfigs();
  return (
    configs.find((c) => c.route === route) ??
    DEFAULT_SEO_CONFIGS.find((c) => c.route === route) ??
    null
  );
}

export async function upsertSeoConfig(
  input: Omit<SeoConfigRecord, "id" | "updatedAt">
): Promise<SeoConfigRecord> {
  const { mode } = await connectDatabase();
  if (mode === "mongodb") {
    const doc = await SeoConfigModel.findOneAndUpdate(
      { route: input.route },
      { $set: input },
      { new: true, upsert: true }
    ).lean();
    return mapSeoDoc(doc as unknown as Record<string, unknown>);
  }

  return updateLocalDb((db) => {
    const now = new Date().toISOString();
    const idx = db.seo.findIndex((s) => s.route === input.route);
    if (idx >= 0) {
      db.seo[idx] = { ...db.seo[idx], ...input, updatedAt: now };
      return db.seo[idx];
    }
    const created: SeoConfigRecord = {
      id: `seo-${crypto.randomUUID().slice(0, 8)}`,
      ...input,
      updatedAt: now,
    };
    db.seo.push(created);
    return created;
  });
}

/* ============================================================================
 * SITE SETTINGS & ADMIN AUTH
 * ========================================================================== */

export async function getSiteSettings(): Promise<SiteSettingsRecord> {
  const { mode } = await connectDatabase();
  if (mode === "mongodb") {
    const doc = await SiteSettingsModel.findOne({ key: "global" }).lean();
    if (doc) return mapSettingsDoc(doc as unknown as Record<string, unknown>);
    return DEFAULT_SITE_SETTINGS;
  }
  const db = await readLocalDb();
  return db.settings ?? DEFAULT_SITE_SETTINGS;
}

export async function updateSiteSettings(
  updates: Omit<SiteSettingsRecord, "id" | "key" | "updatedAt">
): Promise<SiteSettingsRecord> {
  const { mode } = await connectDatabase();
  if (mode === "mongodb") {
    const doc = await SiteSettingsModel.findOneAndUpdate(
      { key: "global" },
      { $set: { key: "global", ...updates } },
      { new: true, upsert: true }
    ).lean();
    return mapSettingsDoc(doc as unknown as Record<string, unknown>);
  }

  return updateLocalDb((db) => {
    db.settings = {
      ...db.settings,
      ...updates,
      key: "global",
      updatedAt: new Date().toISOString(),
    };
    return db.settings;
  });
}

function mapAdminDoc(doc: Record<string, unknown>): AdminUserRecord {
  return {
    id: String(doc._id ?? doc.id),
    email: String(doc.email ?? ""),
    name: String(doc.name ?? "Admin"),
    passwordHash: String(doc.passwordHash ?? ""),
    securityPinHash: String(doc.securityPinHash ?? ""),
    totpSecret: String(doc.totpSecret ?? ""),
    totpEnabled: Boolean(doc.totpEnabled),
    tokenVersion: Number(doc.tokenVersion ?? 1),
    role: doc.role === "editor" ? "editor" : "superadmin",
    createdAt: toIso(doc.createdAt),
  };
}

export async function getAdminById(id: string): Promise<AdminUserRecord | null> {
  const { mode } = await connectDatabase();
  if (mode === "mongodb") {
    const doc = await AdminUserModel.findById(id).lean();
    return doc ? mapAdminDoc(doc as unknown as Record<string, unknown>) : null;
  }
  const db = await readLocalDb();
  const found = db.admins.find((a) => a.id === id);
  return found ? mapAdminDoc(found as unknown as Record<string, unknown>) : null;
}

export async function authenticateAdmin(
  email: string,
  password: string,
  securityCode: string
): Promise<AdminUserRecord | null> {
  const { mode } = await connectDatabase();
  const normalizedEmail = email.trim().toLowerCase();

  let admin: AdminUserRecord | null = null;
  if (mode === "mongodb") {
    const user = await AdminUserModel.findOne({ email: normalizedEmail }).lean();
    if (user) {
      admin = mapAdminDoc(user as unknown as Record<string, unknown>);
    }
  } else {
    const db = await readLocalDb();
    const found = db.admins.find((a) => a.email.toLowerCase() === normalizedEmail);
    if (found) {
      admin = mapAdminDoc(found as unknown as Record<string, unknown>);
    }
  }

  if (!admin) {
    // Perform dummy bcrypt compare to keep response timing uniform
    await bcrypt.compare(password, "$2b$12$invalidhashplaceholder000000000000000000000000000000");
    return null;
  }

  const passwordOk = await bcrypt.compare(password, admin.passwordHash);
  if (!passwordOk) return null;

  if (admin.totpEnabled && admin.totpSecret) {
    const totpOk = verifyTotpCode(admin.totpSecret, securityCode);
    return totpOk ? admin : null;
  }

  if (!admin.securityPinHash) return null;
  const pinOk = await bcrypt.compare(securityCode.trim(), admin.securityPinHash);
  return pinOk ? admin : null;
}

export async function rotateAdminPassword(
  adminId: string,
  currentPassword: string,
  newPassword: string
): Promise<{ ok: boolean; error?: string; tokenVersion?: number }> {
  const admin = await getAdminById(adminId);
  if (!admin) return { ok: false, error: "Admin account not found." };

  const matches = await bcrypt.compare(currentPassword, admin.passwordHash);
  if (!matches) return { ok: false, error: "Current password is incorrect." };

  const nextHash = await bcrypt.hash(newPassword, 12);
  const nextVersion = admin.tokenVersion + 1;
  const { mode } = await connectDatabase();

  if (mode === "mongodb") {
    await AdminUserModel.findByIdAndUpdate(adminId, {
      $set: { passwordHash: nextHash, tokenVersion: nextVersion },
    });
  } else {
    await updateLocalDb((db) => {
      const idx = db.admins.findIndex((a) => a.id === adminId);
      if (idx !== -1) {
        db.admins[idx].passwordHash = nextHash;
        db.admins[idx].tokenVersion = nextVersion;
      }
    });
  }

  return { ok: true, tokenVersion: nextVersion };
}

export async function revokeAllAdminSessions(adminId: string): Promise<number> {
  const admin = await getAdminById(adminId);
  const nextVersion = (admin?.tokenVersion ?? 1) + 1;
  const { mode } = await connectDatabase();

  if (mode === "mongodb") {
    await AdminUserModel.findByIdAndUpdate(adminId, {
      $set: { tokenVersion: nextVersion },
    });
  } else {
    await updateLocalDb((db) => {
      const idx = db.admins.findIndex((a) => a.id === adminId);
      if (idx !== -1) {
        db.admins[idx].tokenVersion = nextVersion;
      }
    });
  }
  return nextVersion;
}

export async function updateAdminTotpSettings(
  adminId: string,
  action: "enable" | "disable" | "rotate-secret",
  verificationCode?: string
): Promise<{ ok: boolean; error?: string; totpSecret?: string; totpEnabled?: boolean }> {
  const admin = await getAdminById(adminId);
  if (!admin) return { ok: false, error: "Admin not found" };

  const { mode } = await connectDatabase();

  if (action === "rotate-secret") {
    const newSecret = generateTotpSecret();
    if (mode === "mongodb") {
      await AdminUserModel.findByIdAndUpdate(adminId, {
        $set: { totpSecret: newSecret, totpEnabled: false },
      });
    } else {
      await updateLocalDb((db) => {
        const idx = db.admins.findIndex((a) => a.id === adminId);
        if (idx !== -1) {
          db.admins[idx].totpSecret = newSecret;
          db.admins[idx].totpEnabled = false;
        }
      });
    }
    return { ok: true, totpSecret: newSecret, totpEnabled: false };
  }

  if (action === "enable") {
    if (!verificationCode || !verifyTotpCode(admin.totpSecret, verificationCode)) {
      return { ok: false, error: "Invalid 6-digit Authenticator code. Sync your app and retry." };
    }
    if (mode === "mongodb") {
      await AdminUserModel.findByIdAndUpdate(adminId, {
        $set: { totpEnabled: true },
      });
    } else {
      await updateLocalDb((db) => {
        const idx = db.admins.findIndex((a) => a.id === adminId);
        if (idx !== -1) db.admins[idx].totpEnabled = true;
      });
    }
    return { ok: true, totpSecret: admin.totpSecret, totpEnabled: true };
  }

  if (mode === "mongodb") {
    await AdminUserModel.findByIdAndUpdate(adminId, {
      $set: { totpEnabled: false },
    });
  } else {
    await updateLocalDb((db) => {
      const idx = db.admins.findIndex((a) => a.id === adminId);
      if (idx !== -1) db.admins[idx].totpEnabled = false;
    });
  }
  return { ok: true, totpSecret: admin.totpSecret, totpEnabled: false };
}
