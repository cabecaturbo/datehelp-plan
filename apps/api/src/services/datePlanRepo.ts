import { randomUUID } from "crypto";
import type { CreateDatePlanRequest } from "../../../../packages/shared/src/validation/schemas";
import { getPrisma } from "./prismaClient";

interface StoredDatePlan {
	id: string;
	userId: string;
	title: string;
	summary: string;
	steps: string[];
	tags: string[];
	createdAt: string;
	updatedAt: string;
}

const plans = new Map<string, StoredDatePlan>();

export async function createDatePlan(input: CreateDatePlanRequest): Promise<{ id: string }> {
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
	const plan: StoredDatePlan = {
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

export async function getDatePlan(id: string): Promise<StoredDatePlan | undefined> {
	const prisma = getPrisma();
	if (prisma) {
		const plan = await prisma.datePlan.findUnique({ where: { id } });
		if (!plan) return undefined;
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

export async function listPlansByUser(userId: string): Promise<StoredDatePlan[]> {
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

export async function refineDatePlan(id: string, patch: Partial<Omit<StoredDatePlan, "id" | "userId" | "createdAt" | "updatedAt"> & { title: string; summary: string; steps: string[]; tags: string[] }>): Promise<StoredDatePlan | null> {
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
		}).catch(() => null as any);
		if (!updated) return null;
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
	if (!existing) return null;
	const now = new Date().toISOString();
	const merged: StoredDatePlan = {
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
