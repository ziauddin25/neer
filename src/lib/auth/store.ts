import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { hashPassword, verifyPassword } from "./password";

export type UserRole = "user" | "admin";

export interface StoredUser {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  createdAt: string;
}

export interface PublicUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const USERS_FILE = path.join(DATA_DIR, "users.json");

function readUsers(): StoredUser[] {
  try {
    return JSON.parse(readFileSync(USERS_FILE, "utf8")) as StoredUser[];
  } catch {
    return [];
  }
}

function writeUsers(users: StoredUser[]) {
  mkdirSync(DATA_DIR, { recursive: true });
  writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), "utf8");
}

function toPublic(u: StoredUser): PublicUser {
  const { passwordHash: _ph, ...rest } = u;
  return rest;
}

/** Seed a default admin on first run so /admin stays reachable in dev. */
function ensureSeed() {
  const isProd = process.env.NODE_ENV === "production";
  const email = process.env.ADMIN_SEED_EMAIL;
  const password = process.env.ADMIN_SEED_PASSWORD;

  // Never create an admin with predictable credentials in production.
  if (isProd && (!email || !password)) return;
  const seedEmail = (isProd ? email : (email ?? "admin@neer.local"))!.toLowerCase();
  const seedPassword = isProd ? password! : (password ?? "admin123");

  const users = readUsers();
  if (users.some((u) => u.role === "admin")) return;
  users.push({
    id: "usr-admin-seed",
    name: "Neer Admin",
    email: seedEmail,
    passwordHash: hashPassword(seedPassword),
    role: "admin",
    createdAt: new Date().toISOString(),
  });
  writeUsers(users);
}

ensureSeed();

export function findUserByEmail(email: string): StoredUser | undefined {
  const normalized = email.trim().toLowerCase();
  return readUsers().find((u) => u.email === normalized);
}

export function findUserById(id: string): StoredUser | undefined {
  return readUsers().find((u) => u.id === id);
}

export function verifyCredentials(email: string, password: string): StoredUser | null {
  const user = findUserByEmail(email);
  if (!user || !verifyPassword(password, user.passwordHash)) return null;
  return user;
}

export function createUser(input: { name: string; email: string; password: string }): StoredUser {
  const users = readUsers();
  const email = input.email.trim().toLowerCase();
  if (users.some((u) => u.email === email)) {
    throw new Error("EMAIL_TAKEN");
  }
  const user: StoredUser = {
    id: `usr-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
    name: input.name.trim() || email.split("@")[0],
    email,
    passwordHash: hashPassword(input.password),
    role: "user",
    createdAt: new Date().toISOString(),
  };
  users.push(user);
  writeUsers(users);
  return user;
}

export function updateUser(id: string, patch: { name?: string }): PublicUser | null {
  const users = readUsers();
  const idx = users.findIndex((u) => u.id === id);
  if (idx === -1) return null;
  if (patch.name?.trim()) users[idx].name = patch.name.trim();
  writeUsers(users);
  return toPublic(users[idx]);
}

export function toPublicUser(u: StoredUser): PublicUser {
  return toPublic(u);
}
