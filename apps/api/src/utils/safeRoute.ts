import type { FastifyReply, FastifyRequest } from "fastify";
import { HttpError, Errors } from "../../../../packages/shared/src/utils/errors";

type RouteHandler = (req: FastifyRequest, reply: FastifyReply) => unknown | Promise<unknown>;

export function safeRoute(handler: RouteHandler): RouteHandler {
  return async (req, reply) => {
    try {
      return await handler(req, reply);
    } catch (e) {
      if (e instanceof HttpError) {
        reply.status(e.status).send({ code: e.code, message: e.message, details: e.details });
        return;
      }
      const err = Errors.internal();
      reply.status(err.status).send({ code: err.code, message: err.message });
    }
  };
}


