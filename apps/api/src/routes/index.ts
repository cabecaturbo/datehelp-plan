import type { FastifyInstance } from "fastify";
import { registerHealthRoutes } from "./health";
import { registerConversationRoutes } from "./conversation";

export async function registerRoutes(app: FastifyInstance) {
    await registerHealthRoutes(app);
    await registerConversationRoutes(app);
}


