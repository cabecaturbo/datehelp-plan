import { randomUUID } from "crypto";
import { getPrisma } from "./prismaClient";
const plans = new Map();
export async function createDatePlan(input) {
    const prisma = getPrisma();
    if (prisma) {
        const created = await prisma.datePlan.create({
            data: {
                userId: input.userId,
                title: input.title,
                summary: input.summary,
                steps: input.steps,
                tags: input.tags ?? [],
            },
            select: { id: true },
        });
        return { id: created.id };
    }
    const id = randomUUID();
    const now = new Date().toISOString();
    const plan = {
        id,
        userId: input.userId,
        title: input.title,
        summary: input.summary,
        steps: input.steps,
        tags: input.tags ?? [],
        createdAt: now,
        updatedAt: now,
    };
    plans.set(id, plan);
    return { id };
}
export async function getDatePlan(id) {
    const prisma = getPrisma();
    if (prisma) {
        const plan = await prisma.datePlan.findUnique({ where: { id } });
        if (!plan)
            return undefined;
        return {
            id: plan.id,
            userId: plan.userId,
            title: plan.title,
            summary: plan.summary,
            steps: plan.steps,
            tags: plan.tags,
            createdAt: plan.createdAt.toISOString(),
            updatedAt: plan.updatedAt.toISOString(),
        };
    }
    return plans.get(id);
}
export async function listPlansByUser(userId) {
    const prisma = getPrisma();
    if (prisma) {
        const rows = await prisma.datePlan.findMany({ where: { userId }, orderBy: { createdAt: "desc" } });
        return rows.map((plan) => ({
            id: plan.id,
            userId: plan.userId,
            title: plan.title,
            summary: plan.summary,
            steps: plan.steps,
            tags: plan.tags,
            createdAt: plan.createdAt.toISOString(),
            updatedAt: plan.updatedAt.toISOString(),
        }));
    }
    return Array.from(plans.values()).filter((p) => p.userId === userId).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}
export async function refineDatePlan(id, patch) {
    const prisma = getPrisma();
    if (prisma) {
        const updated = await prisma.datePlan.update({
            where: { id },
            data: {
                title: patch.title,
                summary: patch.summary,
                steps: patch.steps,
                tags: patch.tags,
            },
        }).catch(() => null);
        if (!updated)
            return null;
        return {
            id: updated.id,
            userId: updated.userId,
            title: updated.title,
            summary: updated.summary,
            steps: updated.steps,
            tags: updated.tags,
            createdAt: updated.createdAt.toISOString(),
            updatedAt: updated.updatedAt.toISOString(),
        };
    }
    const existing = plans.get(id);
    if (!existing)
        return null;
    const now = new Date().toISOString();
    const merged = {
        ...existing,
        title: patch.title ?? existing.title,
        summary: patch.summary ?? existing.summary,
        steps: patch.steps ?? existing.steps,
        tags: patch.tags ?? existing.tags,
        updatedAt: now,
    };
    plans.set(id, merged);
    return merged;
}
