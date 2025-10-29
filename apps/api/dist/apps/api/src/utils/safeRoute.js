import { HttpError, Errors } from "@shared/utils/errors";
export function safeRoute(handler) {
    return async (req, reply) => {
        try {
            return await handler(req, reply);
        }
        catch (e) {
            if (e instanceof HttpError) {
                reply.status(e.status).send({ code: e.code, message: e.message, details: e.details });
                return;
            }
            const err = Errors.internal();
            reply.status(err.status).send({ code: err.code, message: err.message });
        }
    };
}
