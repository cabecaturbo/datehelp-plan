import { conversationAnalysisRequestSchema, askForDateRequestSchema } from "@shared/validation/schemas";
import { analyzeConversation, askForDate } from "../services/guidanceService";
export async function registerConversationRoutes(app) {
    app.post("/conversation/analyze", async (req, reply) => {
        const parsed = conversationAnalysisRequestSchema.safeParse(req.body);
        if (!parsed.success) {
            reply.status(400).send({ code: "validation_error", message: "Validation failed", details: parsed.error.flatten() });
            return;
        }
        const result = await analyzeConversation(parsed.data);
        reply.status(200).send(result);
    });
    app.post("/conversation/ask-for-date", async (req, reply) => {
        const parsed = askForDateRequestSchema.safeParse(req.body);
        if (!parsed.success) {
            reply.status(400).send({ code: "validation_error", message: "Validation failed", details: parsed.error.flatten() });
            return;
        }
        const result = await askForDate(parsed.data);
        reply.status(200).send(result);
    });
}
