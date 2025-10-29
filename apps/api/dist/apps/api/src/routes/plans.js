import { createDatePlanRequestSchema, createDatePlanResponseSchema, datePlanIdSchema, userIdSchema } from "@shared/validation/schemas";
import { createDatePlan, getDatePlan, listPlansByUser, refineDatePlan } from "../services/datePlanRepo";
export async function registerPlanRoutes(app) {
    app.post("/plans", async (req, reply) => {
        const parsed = createDatePlanRequestSchema.safeParse(req.body);
        if (!parsed.success) {
            const details = parsed.error.flatten();
            reply.status(400).send({ code: "validation_error", message: "Validation failed", details });
            return;
        }
        const result = await createDatePlan(parsed.data);
        // Validate response in non-production
        if (app.config?.NODE_ENV !== "production") {
            createDatePlanResponseSchema.parse(result);
        }
        reply.status(200).send(result);
    });
    app.get("/plans", async (req, reply) => {
        const userId = req.query?.userId;
        const valid = userIdSchema.safeParse(userId);
        if (!valid.success) {
            reply.status(400).send({ code: "validation_error", message: "Invalid userId" });
            return;
        }
        const rows = await listPlansByUser(userId);
        reply.status(200).send(rows);
    });
    app.get("/plans/:id", async (req, reply) => {
        const id = req.params?.id;
        const valid = datePlanIdSchema.safeParse(id);
        if (!valid.success) {
            reply.status(400).send({ code: "validation_error", message: "Invalid plan id" });
            return;
        }
        const plan = await getDatePlan(id);
        if (!plan) {
            reply.status(404).send({ code: "not_found", message: "plan not found" });
            return;
        }
        reply.status(200).send(plan);
    });
    app.post("/plans/:id/refine", async (req, reply) => {
        const id = req.params?.id;
        const valid = datePlanIdSchema.safeParse(id);
        if (!valid.success) {
            reply.status(400).send({ code: "validation_error", message: "Invalid plan id" });
            return;
        }
        const patch = req.body;
        const updated = await refineDatePlan(id, {
            title: typeof patch?.title === "string" ? patch.title : undefined,
            summary: typeof patch?.summary === "string" ? patch.summary : undefined,
            steps: Array.isArray(patch?.steps) ? patch.steps : undefined,
            tags: Array.isArray(patch?.tags) ? patch.tags : undefined,
        });
        if (!updated) {
            reply.status(404).send({ code: "not_found", message: "plan not found" });
            return;
        }
        reply.status(200).send(updated);
    });
}
