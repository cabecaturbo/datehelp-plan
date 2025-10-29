import { datePlanIdSchema, feedbackSchema } from "@shared/validation/schemas";
import { createFeedback, deleteFeedback, listFeedbackForPlan } from "../services/feedbackRepo";
export async function registerFeedbackRoutes(app) {
    app.post("/feedback", async (req, reply) => {
        const body = req.body;
        const parsed = feedbackSchema.omit({ id: true, createdAt: true }).safeParse(body);
        if (!parsed.success) {
            reply.status(400).send({ code: "validation_error", message: "Validation failed", details: parsed.error.flatten() });
            return;
        }
        const saved = await createFeedback(parsed.data);
        reply.status(200).send(saved);
    });
    app.get("/plans/:id/feedback", async (req, reply) => {
        const id = req.params?.id;
        const valid = datePlanIdSchema.safeParse(id);
        if (!valid.success) {
            reply.status(400).send({ code: "validation_error", message: "Invalid plan id" });
            return;
        }
        const rows = await listFeedbackForPlan(id);
        reply.status(200).send(rows);
    });
    app.delete("/feedback/:id", async (req, reply) => {
        const id = req.params?.id;
        if (!id) {
            reply.status(400).send({ code: "validation_error", message: "Invalid id" });
            return;
        }
        await deleteFeedback(id);
        reply.status(204).send();
    });
}
