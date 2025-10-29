import type { FastifyInstance } from "fastify";
import { createDatePlanRequestSchema, createDatePlanResponseSchema } from "../../../../packages/shared/src/validation/schemas";
import { createDatePlan } from "../services/datePlanRepo";

export async function registerPlanRoutes(app: FastifyInstance) {
	app.post("/plans", async (req, reply) => {
		const parsed = createDatePlanRequestSchema.safeParse(req.body);
		if (!parsed.success) {
			const details = parsed.error.flatten();
			reply.status(400).send({ code: "validation_error", message: "Validation failed", details });
			return;
		}
		const result = createDatePlan(parsed.data);
		// Validate response in non-production
		if ((app as any).config?.NODE_ENV !== "production") {
			createDatePlanResponseSchema.parse(result);
		}
		reply.status(200).send(result);
	});
}
