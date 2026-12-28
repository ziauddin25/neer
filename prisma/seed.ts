/**
 * Neer DB seed — imports the existing mock/demo dataset into Postgres.
 *
 * Run:  pnpm db:seed   (requires DATABASE_URL + `pnpm prisma migrate dev` first)
 *
 * - Seeds demo listings, requirements, inquiries, visits, reports, audit logs.
 * - Seeds demo admin + demo users from src/lib/api/mock/admin.ts.
 * - Imports existing local accounts from data/users.json (passwordHash preserved).
 * - Idempotent: everything upserts by id.
 */
import { readFileSync, existsSync } from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";
import { hashPassword } from "../src/lib/auth/password";
import { MOCK_LISTINGS, USER_LISTINGS, MOCK_REQUIREMENTS, USER_REQUIREMENTS } from "../src/lib/api/mock/listings";
import { MOCK_INQUIRIES, USER_INQUIRIES, MOCK_VISITS, USER_VISITS } from "../src/lib/api/mock/interactions";
import { MOCK_USERS, MOCK_REPORTS, MOCK_AUDIT_LOGS } from "../src/lib/api/mock/admin";
import type { PropertyListing, HomeRequirement } from "../src/lib/types";

const prisma = new PrismaClient();

const ENUM_MAP = {
  furnishing: { "unfurnished": "UNFURNISHED", "semi-furnished": "SEMI_FURNISHED", "fully-furnished": "FULLY_FURNISHED" },
  propertyType: { apartment: "APARTMENT", family_house: "FAMILY_HOUSE", single_room: "SINGLE_ROOM", office: "OFFICE", sublet: "SUBLET" },
  rentalCategory: { family: "FAMILY", bachelor: "BACHELOR", sublet: "SUBLET", office: "OFFICE" },
  moderation: { DRAFT: "DRAFT", PENDING_REVIEW: "PENDING_REVIEW", NEEDS_CHANGES: "NEEDS_CHANGES", REJECTED: "REJECTED", PUBLISHED: "PUBLISHED", ARCHIVED: "ARCHIVED" },
  availability: { AVAILABLE: "AVAILABLE", PENDING_CONFIRMATION: "PENDING_CONFIRMATION", UNAVAILABLE: "UNAVAILABLE", RENTED: "RENTED" },
  verification: { pending: "PENDING", verified: "VERIFIED", rejected: "REJECTED" },
  urgency: { immediate: "IMMEDIATE", within_1_month: "WITHIN_1_MONTH", within_3_months: "WITHIN_3_MONTHS", flexible: "FLEXIBLE" },
  inquiryStatus: { NEW: "NEW", RESPONDED: "RESPONDED", CONTACT_SHARED: "CONTACT_SHARED", CLOSED: "CLOSED", SPAM: "SPAM" },
  inquiryDirection: { sent: "SENT", received: "RECEIVED" },
  visitStatus: { REQUESTED: "REQUESTED", ACCEPTED: "ACCEPTED", RESCHEDULED: "RESCHEDULED", COMPLETED: "COMPLETED", CANCELLED: "CANCELLED" },
  reportTarget: { listing: "LISTING", requirement: "REQUIREMENT", user: "USER" },
  reportStatus: { open: "OPEN", reviewing: "REVIEWING", resolved: "RESOLVED", dismissed: "DISMISSED" },
} as const;

function listingData(l: PropertyListing) {
  return {
    ownerId: l.ownerId ?? null,
    title: l.title,
    description: l.description,
    areaId: l.areaId,
    locationDetail: l.locationDetail,
    priceMonthly: l.priceMonthly,
    bedrooms: l.bedrooms,
    bathrooms: l.bathrooms,
    areaSqft: l.areaSqft,
    floor: l.floor ?? null,
    totalFloors: l.totalFloors ?? null,
    furnishing: ENUM_MAP.furnishing[l.furnishing],
    propertyType: l.propertyType ? ENUM_MAP.propertyType[l.propertyType] : null,
    rentalCategory: l.rentalCategory ? ENUM_MAP.rentalCategory[l.rentalCategory] : null,
    amenities: l.amenities ?? [],
    serviceChargeMonthly: l.serviceChargeMonthly ?? null,
    deposit: l.deposit ?? null,
    moderationStatus: ENUM_MAP.moderation[l.moderationStatus ?? "PUBLISHED"],
    availabilityStatus: ENUM_MAP.availability[l.availabilityStatus ?? "AVAILABLE"],
    lastConfirmedAt: l.lastConfirmedAt ? new Date(l.lastConfirmedAt) : null,
    utilitiesIncluded: l.utilitiesIncluded,
    availableFrom: l.availableFrom,
    postedByName: l.postedByName,
    verificationStatus: ENUM_MAP.verification[l.verificationStatus],
    isDemo: l.isDemo,
    createdAt: new Date(l.createdAt),
  };
}

function requirementData(r: HomeRequirement) {
  return {
    ownerId: r.ownerId ?? null,
    budgetMin: r.budgetMin,
    budgetMax: r.budgetMax,
    bedrooms: r.bedrooms,
    preferredAreaIds: r.preferredAreaIds,
    moveInDate: r.moveInDate ?? null,
    urgency: ENUM_MAP.urgency[r.urgency],
    description: r.description,
    postedByName: r.postedByName,
    verificationStatus: ENUM_MAP.verification[r.verificationStatus],
    isDemo: r.isDemo,
    createdAt: new Date(r.createdAt),
  };
}

async function main() {
  // --- Admin (env-configurable, same defaults as local seed) ---
  const adminEmail = (process.env.ADMIN_SEED_EMAIL ?? "admin@neer.local").toLowerCase();
  const adminPassword = process.env.ADMIN_SEED_PASSWORD ?? "admin123";
  await prisma.user.upsert({
    where: { email: adminEmail },
    update: { role: "ADMIN", status: "ACTIVE" },
    create: {
      email: adminEmail,
      name: "Admin",
      role: "ADMIN",
      passwordHash: hashPassword(adminPassword),
      isDemo: false,
    },
  });

  // --- Demo users ---
  for (const u of MOCK_USERS) {
    await prisma.user.upsert({
      where: { email: u.email },
      update: { name: u.name, role: u.role === "admin" ? "ADMIN" : "USER", status: "ACTIVE", isDemo: true },
      create: {
        email: u.email,
        name: u.name,
        role: u.role === "admin" ? "ADMIN" : "USER",
        status: u.status === "suspended" ? "SUSPENDED" : "ACTIVE",
        isDemo: true,
        createdAt: new Date(u.createdAt),
      },
    });
  }

  // --- Existing local accounts from data/users.json (passwords preserved) ---
  const usersFile = path.join(process.cwd(), "data", "users.json");
  if (existsSync(usersFile)) {
    const localUsers = JSON.parse(readFileSync(usersFile, "utf8")) as {
      id: string; name: string; email: string; passwordHash: string; role: string; createdAt: string;
    }[];
    for (const u of localUsers) {
      await prisma.user.upsert({
        where: { email: u.email.toLowerCase() },
        update: { name: u.name, passwordHash: u.passwordHash },
        create: {
          email: u.email.toLowerCase(),
          name: u.name,
          passwordHash: u.passwordHash,
          role: u.role === "admin" ? "ADMIN" : "USER",
          isDemo: false,
          createdAt: new Date(u.createdAt),
        },
      });
    }
    console.log(`Imported ${localUsers.length} local user account(s).`);
  }

  // --- Listings (+ images) ---
  for (const l of [...MOCK_LISTINGS, ...USER_LISTINGS]) {
    const images = l.images.map((img) => ({ url: img.url, alt: img.alt }));
    await prisma.propertyListing.upsert({
      where: { id: l.id },
      update: { ...listingData(l), images: { deleteMany: {}, create: images } },
      create: {
        id: l.id,
        ...listingData(l),
        images: { create: images },
      },
    });
  }
  console.log(`Seeded ${MOCK_LISTINGS.length + USER_LISTINGS.length} listings.`);

  // --- Requirements ---
  for (const r of [...MOCK_REQUIREMENTS, ...USER_REQUIREMENTS]) {
    await prisma.homeRequirement.upsert({
      where: { id: r.id },
      update: requirementData(r),
      create: { id: r.id, ...requirementData(r) },
    });
  }
  console.log(`Seeded ${MOCK_REQUIREMENTS.length + USER_REQUIREMENTS.length} requirements.`);

  // --- Inquiries ---
  for (const i of [...MOCK_INQUIRIES, ...USER_INQUIRIES]) {
    await prisma.inquiry.upsert({
      where: { id: i.id },
      update: {
        listingId: i.listingId ?? null,
        requirementId: i.requirementId ?? null,
        name: i.name,
        phone: i.phone,
        message: i.message,
        status: ENUM_MAP.inquiryStatus[i.status],
        direction: ENUM_MAP.inquiryDirection[i.direction],
        userId: i.userId ?? null,
        isDemo: i.isDemo,
        createdAt: new Date(i.createdAt),
      },
      create: {
        id: i.id,
        listingId: i.listingId ?? null,
        requirementId: i.requirementId ?? null,
        name: i.name,
        phone: i.phone,
        message: i.message,
        status: ENUM_MAP.inquiryStatus[i.status],
        direction: ENUM_MAP.inquiryDirection[i.direction],
        userId: i.userId ?? null,
        isDemo: i.isDemo,
        createdAt: new Date(i.createdAt),
      },
    });
  }

  // --- Visits ---
  for (const v of [...MOCK_VISITS, ...USER_VISITS]) {
    await prisma.visit.upsert({
      where: { id: v.id },
      update: {
        listingId: v.listingId,
        name: v.name,
        phone: v.phone,
        date: v.date,
        time: v.time,
        status: ENUM_MAP.visitStatus[v.status],
        userId: v.userId ?? null,
        isDemo: v.isDemo,
        createdAt: new Date(v.createdAt),
      },
      create: {
        id: v.id,
        listingId: v.listingId,
        name: v.name,
        phone: v.phone,
        date: v.date,
        time: v.time,
        status: ENUM_MAP.visitStatus[v.status],
        userId: v.userId ?? null,
        isDemo: v.isDemo,
        createdAt: new Date(v.createdAt),
      },
    });
  }

  // --- Reports ---
  for (const r of MOCK_REPORTS) {
    await prisma.report.upsert({
      where: { id: r.id },
      update: {
        targetType: ENUM_MAP.reportTarget[r.targetType],
        targetId: r.targetId,
        reason: r.reason,
        status: ENUM_MAP.reportStatus[r.status],
        isDemo: r.isDemo,
      },
      create: {
        id: r.id,
        targetType: ENUM_MAP.reportTarget[r.targetType],
        targetId: r.targetId,
        reason: r.reason,
        status: ENUM_MAP.reportStatus[r.status],
        isDemo: r.isDemo,
        createdAt: new Date(r.createdAt),
      },
    });
  }

  // --- Audit logs ---
  for (const a of MOCK_AUDIT_LOGS) {
    await prisma.auditLog.upsert({
      where: { id: a.id },
      update: { actorName: a.actor, action: a.action, targetType: a.targetType, targetId: a.targetId, note: a.note ?? null },
      create: {
        id: a.id,
        actorName: a.actor,
        action: a.action,
        targetType: a.targetType,
        targetId: a.targetId,
        note: a.note ?? null,
        createdAt: new Date(a.createdAt),
      },
    });
  }

  console.log("Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
