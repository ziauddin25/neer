import { auth, currentUser } from "@clerk/nextjs/server";
import { getPrisma } from "@/lib/db";
import type { PublicUser } from "./store";

/**
 * Clerk-backed session resolution (AUTH_PROVIDER=clerk).
 *
 * This module is only imported when clerk mode is enabled, so the app
 * builds and runs without CLERK_* keys in local/mock mode.
 *
 * Role safety: the DB `role` column is authoritative. New Clerk users
 * default to USER; ADMIN is granted only via the ADMIN_EMAILS allowlist
 * or manual DB update — never from client input.
 */

function adminEmails(): Set<string> {
  return new Set(
    (process.env.ADMIN_EMAILS ?? "")
      .split(",")
      .map((e) => e.trim().toLowerCase())
      .filter(Boolean),
  );
}

export async function getClerkSessionUser(): Promise<PublicUser | null> {
  const { userId } = await auth();
  if (!userId) return null;

  const clerkUser = await currentUser();
  const email =
    clerkUser?.primaryEmailAddress?.emailAddress ??
    clerkUser?.emailAddresses[0]?.emailAddress ??
    `${userId}@clerk.invalid`;
  const name =
    [clerkUser?.firstName, clerkUser?.lastName].filter(Boolean).join(" ").trim() ||
    clerkUser?.username ||
    email;

  const prisma = getPrisma();
  const dbUser = await prisma.user.upsert({
    where: { clerkId: userId },
    update: { name, email },
    create: {
      clerkId: userId,
      email,
      name,
      role: adminEmails().has(email.toLowerCase()) ? "ADMIN" : "USER",
      isDemo: false,
    },
  });

  return {
    id: dbUser.id,
    name: dbUser.name,
    email: dbUser.email,
    role: dbUser.role === "ADMIN" ? "admin" : "user",
    createdAt: dbUser.createdAt.toISOString(),
  };
}
