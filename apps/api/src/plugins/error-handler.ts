import type { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import { ZodError } from "zod";
import { Errors, HttpError } from "../../../../packages/shared/src/utils/errors";

export async function registerErrorHandler(app: FastifyInstance) {
  app.setErrorHandler((err: unknown, _req: FastifyRequest, reply: FastifyReply) => {
    if (err instanceof ZodError) {
      const httpErr = Errors.validation(err.flatten());
      reply.status(httpErr.status).send({ code: httpErr.code, message: httpErr.message, details: httpErr.details });
      return;
    }
    if (err instanceof HttpError) {
      reply.status(err.status).send({ code: err.code, message: err.message, details: err.details });
      return;
    }
    app.log.error(err);
    const httpErr = Errors.internal();
    reply.status(httpErr.status).send({ code: httpErr.code, message: httpErr.message });
  });
}


