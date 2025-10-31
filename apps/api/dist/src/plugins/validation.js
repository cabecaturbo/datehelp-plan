import { ZodError } from "zod";
import { Errors } from "@shared/utils/errors";
export async function registerValidation(app) {
    app.setErrorHandler((err, _req, reply) => {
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
