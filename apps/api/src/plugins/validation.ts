import type { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import { ZodError } from "zod";
import { Errors } from "../../../../packages/shared/src/utils/errors";

export async function registerValidation(app: FastifyInstance) {
  app.setErrorHandler((err, _req: FastifyRequest, reply: FastifyReply) => {
    if (err instanceof ZodError) {
      const httpErr = Errors.validation(err.flatten());
      reply.status(httpErr.status).send({ code: httpErr.code, message: httpErr.message, details: httpErr.details });
      return;
    }
    app.log.error(err);
    const httpErr = Errors.internal();
    reply.status(httpErr.status).send({ code: httpErr.code, message: httpErr.message });
  });
}


