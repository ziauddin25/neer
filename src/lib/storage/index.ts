import { STORAGE_DRIVER } from "@/lib/env";
import { localStorage } from "./local";
import type { StorageDriver } from "./types";

/**
 * Returns the configured storage driver.
 * Add cloud drivers (cloudinary.ts, s3.ts) here — callers never change.
 */
export function getStorage(): StorageDriver {
  switch (STORAGE_DRIVER) {
    case "local":
      return localStorage;
    case "cloudinary":
    case "s3":
      throw new Error(`Storage driver "${STORAGE_DRIVER}" is not implemented yet.`);
    default:
      return localStorage;
  }
}

export type { StorageDriver, StoredObject } from "./types";
