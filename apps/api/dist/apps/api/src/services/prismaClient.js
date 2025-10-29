import { PrismaClient } from "@prisma/client";
let prisma = null;
export function getPrisma() {
    if (prisma)
        return prisma;
    // Opt-in only: require explicit USE_DB=true to activate Prisma at runtime
    if (!process.env.DATABASE_URL || process.env.USE_DB !== "true")
        return null;
    prisma = new PrismaClient();
    return prisma;
}
export function hasDatabase() {
    return Boolean(process.env.DATABASE_URL);
}
