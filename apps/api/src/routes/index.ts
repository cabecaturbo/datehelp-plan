import type { FastifyInstance } from "fastify";
import { registerHealthRoutes } from "./health";
import { registerAuthRoutes } from "./auth";
import { registerPlanRoutes } from "./plans";
import { registerProfileRoutes } from "./profiles";
import { registerPlanGenerateRoutes } from "./plans-generate";
import { registerShareRoutes } from "./share";
import { registerFeedbackRoutes } from "./feedback";
import { registerConversationRoutes } from "./conversation";

export async function registerRoutes(app: FastifyInstance) {
	await registerHealthRoutes(app);
	await registerAuthRoutes(app);
	await registerPlanRoutes(app);
	await registerProfileRoutes(app);
	await registerPlanGenerateRoutes(app);
	await registerShareRoutes(app);
	await registerFeedbackRoutes(app);
  await registerConversationRoutes(app);
}


