import type { FastifyInstance } from "fastify";
import { generatePlanRequestSchema, generatePlanResponseSchema } from "../../../../packages/shared/src/validation/schemas";
import { getAiService } from "../../../../packages/ai-service/src";

export async function registerPlanGenerateRoutes(app: FastifyInstance) {
	app.post("/plans/generate", async (req, reply) => {
		const parsed = generatePlanRequestSchema.safeParse(req.body);
		if (!parsed.success) {
			reply.status(400).send({ code: "validation_error", message: "Validation failed", details: parsed.error.flatten() });
			return;
		}
		const ai = getAiService();
		const draft = await ai.generatePlan(parsed.data);
		if ((app as any).config?.NODE_ENV !== "production") {
			generatePlanResponseSchema.parse(draft);
		}
		reply.status(200).send(draft);
	});
}
