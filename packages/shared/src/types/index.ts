// Domain types
export type UserId = string;
export type DatePlanId = string;
export type FeedbackId = string;

export interface User {
  id: UserId;
  email: string;
  createdAt: string; // ISO timestamp
  updatedAt: string; // ISO timestamp
}

export interface Profile {
  userId: UserId;
  displayName: string;
  interests: string[];
  budgetRange?: {
    min: number;
    max: number;
  };
  location?: string;
}

export interface DatePlan {
  id: DatePlanId;
  userId: UserId;
  title: string;
  summary: string;
  steps: string[];
  tags: string[];
  createdAt: string; // ISO timestamp
  updatedAt: string; // ISO timestamp
}

export interface Feedback {
  id: FeedbackId;
  datePlanId: DatePlanId;
  userId: UserId;
  rating: number; // 1-5
  comment?: string;
  createdAt: string; // ISO timestamp
}

// API contracts
export interface ApiError {
  code: string; // machine-readable error code
  message: string; // safe, user-facing message
  details?: unknown; // optional structured details
}

export type Result<T, E = ApiError> =
  | { ok: true; value: T }
  | { ok: false; error: E };

// Auth context
export interface AuthenticatedUserContext {
  userId: UserId;
  email: string;
}


