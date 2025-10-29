export function createApiError(code, message, details) {
    return { code, message, details };
}
export class HttpError extends Error {
    status;
    code;
    details;
    constructor(status, code, message, details) {
        super(message);
        this.status = status;
        this.code = code;
        this.details = details;
    }
}
export const Errors = {
    validation(details) {
        return new HttpError(400, "validation_error", "Validation failed", details);
    },
    unauthorized() {
        return new HttpError(401, "unauthorized", "Unauthorized");
    },
    forbidden() {
        return new HttpError(403, "forbidden", "Forbidden");
    },
    notFound(resource = "resource") {
        return new HttpError(404, "not_found", `${resource} not found`);
    },
    conflict(message = "Conflict") {
        return new HttpError(409, "conflict", message);
    },
    internal(details) {
        return new HttpError(500, "internal_error", "Internal server error", details);
    },
};
