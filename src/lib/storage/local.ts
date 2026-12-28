import { mkdir, writeFile, unlink } from "node:fs/promises";
import path from "node:path";
import type { StorageDriver, StoredObject } from "./types";

const UPLOAD_DIR = process.env.UPLOAD_DIR ?? path.join(process.cwd(), "public", "uploads");

/**
 * Local-disk driver — development only.
 * Writes into public/uploads so files are served at /uploads/<key>.
 * Not durable on serverless platforms; configure STORAGE_DRIVER for prod.
 */
export const localStorage: StorageDriver = {
  async put(key, body) {
    if (process.env.NODE_ENV === "production" && process.env.ALLOW_LOCAL_UPLOADS_IN_PROD !== "1") {
      throw new Error(
        "Local disk storage is disabled in production. Set STORAGE_DRIVER to a cloud provider.",
      );
    }
    const safeKey = key.replace(/\.\./g, "").replace(/^\/+/, "");
    const filePath = path.join(UPLOAD_DIR, safeKey);
    await mkdir(path.dirname(filePath), { recursive: true });
    await writeFile(filePath, body);
    return { url: `/uploads/${safeKey.split(path.sep).join("/")}`, key: safeKey };
  },

  async delete(key) {
    const safeKey = key.replace(/\.\./g, "").replace(/^\/+/, "");
    await unlink(path.join(UPLOAD_DIR, safeKey)).catch(() => {});
  },
};
