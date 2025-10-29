import type { FastifyInstance } from "fastify";
import helmet from "@fastify/helmet";

export async function registerSecurity(app: FastifyInstance) {
	await app.register(helmet, {
		hsts: { maxAge: 15552000, includeSubDomains: true, preload: false },
		contentSecurityPolicy: false,
		crossOriginEmbedderPolicy: false,
	});
}
