import type { FastifyInstance } from "fastify";
import { healthResponseSchema } from "../../../../packages/shared/src/validation/schemas";
import pkg from "../../package.json" assert { type: "json" };

export async function registerHealthRoutes(app: FastifyInstance) {
  app.get("/health", async () => {
    const payload = {
      status: "ok" as const,
      uptime: process.uptime(),
      version: pkg.version ?? "0.0.0"
    };
    // In dev, validate the response shape against the shared schema
    if ((app as any).config?.NODE_ENV !== "production") {
      healthResponseSchema.parse(payload);
    }
    return payload;
  });
}


