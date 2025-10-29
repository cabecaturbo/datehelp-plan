import type { ApiError } from "../types";

export function createApiError(code: string, message: string, details?: unknown): ApiError {
  return { code, message, details };
}

export class HttpError extends Error {
  public readonly status: number;
  public readonly code: string;
  public readonly details?: unknown;

  constructor(status: number, code: string, message: string, details?: unknown) {
    super(message);
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export const Errors = {
  validation(details?: unknown): HttpError {
    return new HttpError(400, "validation_error", "Validation failed", details);
  },
  unauthorized(): HttpError {
    return new HttpError(401, "unauthorized", "Unauthorized");
  },
  forbidden(): HttpError {
    return new HttpError(403, "forbidden", "Forbidden");
  },
  notFound(resource = "resource"): HttpError {
    return new HttpError(404, "not_found", `${resource} not found`);
  },
  conflict(message = "Conflict"): HttpError {
    return new HttpError(409, "conflict", message);
  },
  internal(details?: unknown): HttpError {
    return new HttpError(500, "internal_error", "Internal server error", details);
  },
};


