import { getPrisma } from "./prismaClient";
import type { z } from "zod";
import { feedbackSchema } from "../../../../packages/shared/src/validation/schemas";

export type Feedback = z.infer<typeof feedbackSchema>;

const feedbacks = new Map<string, Feedback>();

export async function createFeedback(input: Omit<Feedback, "id" | "createdAt">): Promise<Feedback> {
	const prisma = getPrisma();
	const nowIso = new Date().toISOString();
	if (prisma) {
		const created = await prisma.feedback.create({
			data: {
				datePlanId: input.datePlanId,
				userId: input.userId,
				rating: input.rating,
				comment: input.comment ?? null,
			},
		});
		return {
			id: created.id,
			datePlanId: created.datePlanId,
			userId: created.userId,
			rating: created.rating,
			comment: created.comment ?? undefined,
			createdAt: created.createdAt.toISOString(),
		};
	}
	const id = crypto.randomUUID();
	const fb: Feedback = { id, createdAt: nowIso, ...input } as Feedback;
	feedbacks.set(id, fb);
	return fb;
}

export async function listFeedbackForPlan(datePlanId: string): Promise<Feedback[]> {
	const prisma = getPrisma();
	if (prisma) {
		const rows = await prisma.feedback.findMany({ where: { datePlanId }, orderBy: { createdAt: "desc" } });
		return rows.map((r) => ({
			id: r.id,
			datePlanId: r.datePlanId,
			userId: r.userId,
			rating: r.rating,
			comment: r.comment ?? undefined,
			createdAt: r.createdAt.toISOString(),
		}));
	}
	return Array.from(feedbacks.values()).filter((f) => f.datePlanId === datePlanId).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function deleteFeedback(id: string): Promise<boolean> {
	const prisma = getPrisma();
	if (prisma) {
		await prisma.feedback.delete({ where: { id } }).catch(() => null);
		return true;
	}
	return feedbacks.delete(id);
}
