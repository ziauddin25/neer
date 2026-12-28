/**
 * Object storage adapter.
 *
 * Local disk is DEVELOPMENT ONLY — files under public/uploads are served
 * by Next but are NOT durable on serverless hosts (Vercel). For production
 * set STORAGE_DRIVER to a cloud driver (cloudinary/s3) — implement the
 * StorageDriver interface in this folder; no frontend or API changes needed.
 */

export interface StoredObject {
  /** Public URL the frontend can render. */
  url: string;
  /** Driver-specific object key. */
  key: string;
}

export interface StorageDriver {
  /** Persist an object and return its public URL. */
  put(key: string, body: Buffer, contentType: string): Promise<StoredObject>;
  /** Remove an object. Optional — drivers without delete can omit it. */
  delete?(key: string): Promise<void>;
}
