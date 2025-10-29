import type { FastifyInstance } from "fastify";
import { healthResponseSchema } from "@shared/validation/schemas";

const version =
  process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ??
  process.env.npm_package_version ??
  "0.0.0";

export async function registerHealthRoutes(app: FastifyInstance) {
  app.get("/health", async () => {
    const payload = {
      status: "ok" as const,
      uptime: process.uptime(),
      version
    };
    // In dev, validate the response shape against the shared schema
    if ((app as any).config?.NODE_ENV !== "production") {
      healthResponseSchema.parse(payload);
    }
    return payload;
  });
}


