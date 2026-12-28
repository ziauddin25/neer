import { PrismaClient } from "@prisma/client";

/**
 * Prisma singleton. Instantiated lazily — mock mode never touches the DB,
 * and the client is only created when DATA_MODE=db code paths run.
 */
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export function getPrisma(): PrismaClient {
  if (!globalForPrisma.prisma) {
    if (!process.env.DATABASE_URL) {
      throw new Error("DATABASE_URL is required when DATA_MODE=db.");
    }
    globalForPrisma.prisma = new PrismaClient();
  }
  return globalForPrisma.prisma;
}
