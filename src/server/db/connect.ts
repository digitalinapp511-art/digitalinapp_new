import fs from "node:fs/promises";
import path from "node:path";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { generateTotpSecret } from "@/server/auth/totp";
import type {
  AdminUserRecord,
  DbMode,
  LeadRecord,
  PortfolioProjectRecord,
  SeoConfigRecord,
  ServiceRecord,
  SiteSettingsRecord,
} from "@/types/cms";
import {
  DEFAULT_LEADS,
  DEFAULT_PORTFOLIO,
  DEFAULT_SEO_CONFIGS,
  DEFAULT_SERVICES,
  DEFAULT_SITE_SETTINGS,
} from "@/server/seed/defaultData";
import {
  AdminUserModel,
  LeadModel,
  PortfolioModel,
  SeoConfigModel,
  ServiceModel,
  SiteSettingsModel,
} from "@/server/db/models";

export interface LocalDbSnapshot {
  leads: LeadRecord[];
  services: ServiceRecord[];
  portfolio: PortfolioProjectRecord[];
  seo: SeoConfigRecord[];
  settings: SiteSettingsRecord;
  admins: AdminUserRecord[];
}

declare global {
  var __diaMongooseCache:
    | {
        conn: typeof mongoose | null;
        promise: Promise<typeof mongoose> | null;
        mode: DbMode;
        seeded: boolean;
        lastError?: string;
      }
    | undefined;
}

const cache = (globalThis.__diaMongooseCache ??= {
  conn: null,
  promise: null,
  mode: "local-json",
  seeded: false,
});

const DATA_DIR = path.join(process.cwd(), "data");
const LOCAL_DB_PATH = path.join(DATA_DIR, "digitalinapp-db.json");

let fileLock: Promise<void> = Promise.resolve();

function withFileLock<T>(fn: () => Promise<T>): Promise<T> {
  const next = fileLock.then(fn, fn);
  fileLock = next.then(
    () => undefined,
    () => undefined
  );
  return next;
}

async function createDefaultSnapshot(): Promise<LocalDbSnapshot> {
  const defaultEmail = (
    process.env.ADMIN_DEFAULT_EMAIL || "digitalinapp511@gmail.com"
  ).toLowerCase();
  const defaultPassword =
    process.env.ADMIN_DEFAULT_PASSWORD || "DIA!ChangeThisImmediately#9Z";
  const defaultPin = process.env.ADMIN_SECURITY_PIN || "626498";
  const totpSecret = process.env.ADMIN_TOTP_SECRET || generateTotpSecret();
  const [passwordHash, securityPinHash] = await Promise.all([
    bcrypt.hash(defaultPassword, 12),
    bcrypt.hash(defaultPin, 12),
  ]);

  return {
    leads: structuredClone(DEFAULT_LEADS),
    services: structuredClone(DEFAULT_SERVICES),
    portfolio: structuredClone(DEFAULT_PORTFOLIO),
    seo: structuredClone(DEFAULT_SEO_CONFIGS),
    settings: structuredClone(DEFAULT_SITE_SETTINGS),
    admins: [
      {
        id: "admin-root",
        email: defaultEmail,
        name: "Digital In App Admin",
        passwordHash,
        securityPinHash,
        totpSecret,
        totpEnabled: false,
        tokenVersion: 1,
        role: "superadmin",
        createdAt: new Date().toISOString(),
      },
    ],
  };
}

export async function readLocalDb(): Promise<LocalDbSnapshot> {
  return withFileLock(async () => {
    await fs.mkdir(DATA_DIR, { recursive: true });
    try {
      const raw = await fs.readFile(LOCAL_DB_PATH, "utf-8");
      const parsed = JSON.parse(raw) as Partial<LocalDbSnapshot>;
      const fallback = await createDefaultSnapshot();
      return {
        leads: parsed.leads ?? fallback.leads,
        services: parsed.services ?? fallback.services,
        portfolio: parsed.portfolio ?? fallback.portfolio,
        seo: parsed.seo ?? fallback.seo,
        settings: parsed.settings ?? fallback.settings,
        admins: parsed.admins && parsed.admins.length > 0 ? parsed.admins : fallback.admins,
      };
    } catch {
      const initial = await createDefaultSnapshot();
      await fs.writeFile(
        LOCAL_DB_PATH,
        JSON.stringify(initial, null, 2),
        "utf-8"
      );
      return initial;
    }
  });
}

export async function updateLocalDb<T>(
  mutator: (db: LocalDbSnapshot) => Promise<T> | T
): Promise<T> {
  return withFileLock(async () => {
    await fs.mkdir(DATA_DIR, { recursive: true });
    let db: LocalDbSnapshot;
    try {
      const raw = await fs.readFile(LOCAL_DB_PATH, "utf-8");
      db = JSON.parse(raw) as LocalDbSnapshot;
    } catch {
      db = await createDefaultSnapshot();
    }
    const result = await mutator(db);
    const tmpPath = `${LOCAL_DB_PATH}.tmp`;
    await fs.writeFile(tmpPath, JSON.stringify(db, null, 2), "utf-8");
    await fs.rename(tmpPath, LOCAL_DB_PATH);
    return result;
  });
}

async function seedMongoIfEmpty(): Promise<void> {
  if (cache.seeded) return;

  const [serviceCount, portfolioCount, seoCount, settingsCount, adminCount] =
    await Promise.all([
      ServiceModel.countDocuments(),
      PortfolioModel.countDocuments(),
      SeoConfigModel.countDocuments(),
      SiteSettingsModel.countDocuments(),
      AdminUserModel.countDocuments(),
    ]);

  if (serviceCount === 0) {
    await ServiceModel.insertMany(
      DEFAULT_SERVICES.map(({ id: _id, createdAt: _c, updatedAt: _u, ...rest }) => rest)
    );
  }
  if (portfolioCount === 0) {
    await PortfolioModel.insertMany(
      DEFAULT_PORTFOLIO.map(({ id: _id, createdAt: _c, updatedAt: _u, ...rest }) => rest)
    );
  }
  if (seoCount === 0) {
    await SeoConfigModel.insertMany(
      DEFAULT_SEO_CONFIGS.map(({ id: _id, updatedAt: _u, ...rest }) => rest)
    );
  }
  if (settingsCount === 0) {
    const { id: _id, updatedAt: _u, ...rest } = DEFAULT_SITE_SETTINGS;
    await SiteSettingsModel.create(rest);
  }
  if (adminCount === 0) {
    const defaultEmail = (
      process.env.ADMIN_DEFAULT_EMAIL || "digitalinapp511@gmail.com"
    ).toLowerCase();
    const defaultPassword =
      process.env.ADMIN_DEFAULT_PASSWORD || "DIA!ChangeThisImmediately#9Z";
    const defaultPin = process.env.ADMIN_SECURITY_PIN || "626498";
    const totpSecret = process.env.ADMIN_TOTP_SECRET || generateTotpSecret();
    const [passwordHash, securityPinHash] = await Promise.all([
      bcrypt.hash(defaultPassword, 12),
      bcrypt.hash(defaultPin, 12),
    ]);
    await AdminUserModel.create({
      email: defaultEmail,
      name: "Digital In App Admin",
      passwordHash,
      securityPinHash,
      totpSecret,
      totpEnabled: false,
      tokenVersion: 1,
      role: "superadmin",
    });
  }
  const leadCount = await LeadModel.countDocuments();
  if (leadCount === 0) {
    await LeadModel.insertMany(
      DEFAULT_LEADS.map(({ id: _id, createdAt: _c, updatedAt: _u, ...rest }) => rest)
    );
  }

  cache.seeded = true;
}

export async function connectDatabase(): Promise<{
  mode: DbMode;
  lastError?: string;
}> {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) {
    cache.mode = "local-json";
    await readLocalDb();
    return { mode: "local-json" };
  }

  if (cache.conn && mongoose.connection.readyState === 1) {
    cache.mode = "mongodb";
    await seedMongoIfEmpty();
    return { mode: "mongodb" };
  }

  try {
    if (!cache.promise) {
      cache.promise = mongoose.connect(uri, {
        bufferCommands: false,
        serverSelectionTimeoutMS: 4500,
      });
    }
    cache.conn = await cache.promise;
    cache.mode = "mongodb";
    cache.lastError = undefined;
    await seedMongoIfEmpty();
    return { mode: "mongodb" };
  } catch (err) {
    cache.promise = null;
    cache.conn = null;
    cache.mode = "local-json";
    cache.lastError =
      err instanceof Error ? err.message : "MongoDB connection failed";
    await readLocalDb();
    return { mode: "local-json", lastError: cache.lastError };
  }
}

export function getDbStatus(): { mode: DbMode; lastError?: string } {
  return { mode: cache.mode, lastError: cache.lastError };
}
