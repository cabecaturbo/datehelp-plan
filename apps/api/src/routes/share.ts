import type { FastifyInstance } from "fastify";
import { datePlanIdSchema } from "../../../../packages/shared/src/validation/schemas";
import { getDatePlan } from "../services/datePlanRepo";

export async function registerShareRoutes(app: FastifyInstance) {
	app.get("/share/:id", async (req, reply) => {
		const id = (req.params as any)?.id as string;
		const valid = datePlanIdSchema.safeParse(id);
		if (!valid.success) {
			reply.status(400).send({ code: "validation_error", message: "Invalid id" });
			return;
		}
		const plan = await getDatePlan(id);
		if (!plan) {
			reply.status(404).send({ code: "not_found", message: "not found" });
			return;
		}
		const publicPayload = {
			id: plan.id,
			title: plan.title,
			summary: plan.summary,
			steps: plan.steps,
			tags: plan.tags,
		};
		reply.status(200).send(publicPayload);
	});
}
