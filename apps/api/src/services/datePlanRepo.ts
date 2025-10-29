import { randomUUID } from "crypto";
import type { CreateDatePlanRequest } from "../../../../packages/shared/src/validation/schemas";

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

export function createDatePlan(input: CreateDatePlanRequest): { id: string } {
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

export function getDatePlan(id: string): StoredDatePlan | undefined {
	return plans.get(id);
}
