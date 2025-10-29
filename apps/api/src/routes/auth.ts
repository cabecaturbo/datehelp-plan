import type { FastifyInstance } from "fastify";
import { Errors } from "../../../../packages/shared/src/utils/errors";

export async function registerAuthRoutes(app: FastifyInstance) {
  app.post("/auth/signup", async (_req, reply) => {
    const err = Errors.internal({ reason: "auth_scaffold_pending" });
    reply.status(501).send({ code: "not_implemented", message: "Signup not implemented yet" });
  });

  app.post("/auth/login", async (_req, reply) => {
    reply.status(501).send({ code: "not_implemented", message: "Login not implemented yet" });
  });
}


