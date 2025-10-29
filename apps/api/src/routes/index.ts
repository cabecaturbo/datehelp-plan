import type { FastifyInstance } from "fastify";
import { registerHealthRoutes } from "./health";
import { registerAuthRoutes } from "./auth";
import { registerPlanRoutes } from "./plans";
import { registerProfileRoutes } from "./profiles";
import { registerPlanGenerateRoutes } from "./plans-generate";
import { registerShareRoutes } from "./share";
import { registerFeedbackRoutes } from "./feedback";

export async function registerRoutes(app: FastifyInstance) {
	await registerHealthRoutes(app);
	await registerAuthRoutes(app);
	await registerPlanRoutes(app);
	await registerProfileRoutes(app);
	await registerPlanGenerateRoutes(app);
	await registerShareRoutes(app);
	await registerFeedbackRoutes(app);
}


