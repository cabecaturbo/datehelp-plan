import { z } from "zod";

export const userIdSchema = z.string().min(1);
export const datePlanIdSchema = z.string().min(1);
export const feedbackIdSchema = z.string().min(1);

export const isoDateString = z
  .string()
  .refine((s) => !Number.isNaN(Date.parse(s)), { message: "Invalid ISO date" });

export const profileSchema = z.object({
  userId: userIdSchema,
  displayName: z.string().min(1),
  interests: z.array(z.string()).default([]),
  budgetRange: z
    .object({ min: z.number().int().nonnegative(), max: z.number().int() })
    .refine((r) => r.max >= r.min, { message: "max must be >= min" })
    .optional(),
  location: z.string().optional(),
});

export const datePlanSchema = z.object({
  id: datePlanIdSchema,
  userId: userIdSchema,
  title: z.string().min(1),
  summary: z.string().min(1),
  steps: z.array(z.string()).default([]),
  tags: z.array(z.string()).default([]),
  createdAt: isoDateString,
  updatedAt: isoDateString,
});

export const feedbackSchema = z.object({
  id: feedbackIdSchema,
  datePlanId: datePlanIdSchema,
  userId: userIdSchema,
  rating: z.number().int().min(1).max(5),
  comment: z.string().optional(),
  createdAt: isoDateString,
});

// Request/Response DTOs
export const createDatePlanRequestSchema = z.object({
  userId: userIdSchema,
  title: z.string().min(1),
  summary: z.string().min(1),
  steps: z.array(z.string()).min(1),
  tags: z.array(z.string()).default([]),
});

export const createDatePlanResponseSchema = z.object({
  id: datePlanIdSchema,
});

export const generatePlanRequestSchema = z.object({
  userId: userIdSchema,
  titleHint: z.string().optional(),
  summaryContext: z.string().optional(),
  interests: z.array(z.string()).optional(),
});

export const generatePlanResponseSchema = z.object({
  title: z.string(),
  summary: z.string(),
  steps: z.array(z.string()),
  tags: z.array(z.string()),
});

export const sharePlanResponseSchema = z.object({
  shareId: z.string(),
});

export const healthResponseSchema = z.object({
  status: z.literal("ok"),
  uptime: z.number(),
  version: z.string(),
});

export type CreateDatePlanRequest = z.infer<typeof createDatePlanRequestSchema>;
export type CreateDatePlanResponse = z.infer<typeof createDatePlanResponseSchema>;

// ------------------------------------------------------------
// Conversation Guidance (iOS MVP) DTOs
// ------------------------------------------------------------

export const speakerSchema = z.enum(["you", "them"]);
export const messageSchema = z.object({
  speaker: speakerSchema,
  text: z.string().min(1),
});

export const toneConfigSchema = z
  .object({ playful: z.number().min(0).max(1), direct: z.number().min(0).max(1), polite: z.number().min(0).max(1) })
  .partial();

export const conversationAnalysisRequestSchema = z.object({
  userId: z.string().min(1),
  messages: z.array(messageSchema).min(1),
  tone: toneConfigSchema.optional(),
});

export const suggestionCategorySchema = z.enum(["question", "statement", "pass"]);

export const suggestionSchema = z.object({
  reply: z.string().min(1),
  rationale: z.string().min(1),
  nextTurns: z.array(z.string()).default([]),
  category: suggestionCategorySchema
});

export const safetySchema = z.object({ toxic: z.boolean().default(false), pii: z.boolean().default(false) });

export const conversationAnalysisResponseSchema = z.object({
  suggestions: z.array(suggestionSchema).min(1),
  safety: safetySchema,
});

export const askForDateRequestSchema = z.object({
  context: z.string().min(1),
  windows: z.array(z.string()).min(1),
  style: z.enum(["polite", "direct", "playful"]).default("polite"),
});

export const askForDateResponseSchema = z.object({ variants: z.array(z.string()).min(1) });

export type ConversationAnalysisRequest = z.infer<typeof conversationAnalysisRequestSchema>;
export type ConversationAnalysisResponse = z.infer<typeof conversationAnalysisResponseSchema>;
export type AskForDateRequest = z.infer<typeof askForDateRequestSchema>;
export type AskForDateResponse = z.infer<typeof askForDateResponseSchema>;


