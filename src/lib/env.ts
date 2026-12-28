/**
 * Runtime mode flags. Everything defaults to the existing mock/local
 * behavior so the app keeps working with zero configuration.
 *
 * DATA_MODE:        "mock" (default) | "db"  — services read Postgres via Prisma
 * AUTH_PROVIDER:    "local" (default) | "clerk" — session source
 * STORAGE_DRIVER:   "local" (default, dev only) | future: "cloudinary" | "s3"
 */

export const DATA_MODE = (process.env.DATA_MODE ?? "mock") as "mock" | "db";
export const AUTH_PROVIDER = (process.env.AUTH_PROVIDER ?? "local") as "local" | "clerk";
export const STORAGE_DRIVER = (process.env.STORAGE_DRIVER ?? "local") as
  | "local"
  | "cloudinary"
  | "s3";

export function isDbMode(): boolean {
  return DATA_MODE === "db";
}

export function isClerkMode(): boolean {
  return AUTH_PROVIDER === "clerk";
}
