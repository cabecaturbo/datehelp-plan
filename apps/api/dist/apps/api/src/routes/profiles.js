import { profileSchema, userIdSchema } from "@shared/validation/schemas";
import { getProfile, upsertProfile } from "../services/profileRepo";
export async function registerProfileRoutes(app) {
    app.post("/profiles", async (req, reply) => {
        const parsed = profileSchema.safeParse(req.body);
        if (!parsed.success) {
            reply.status(400).send({ code: "validation_error", message: "Validation failed", details: parsed.error.flatten() });
            return;
        }
        const saved = await upsertProfile(parsed.data);
        reply.status(200).send(saved);
    });
    app.get("/profiles/:userId", async (req, reply) => {
        const userId = req.params?.userId;
        const valid = userIdSchema.safeParse(userId);
        if (!valid.success) {
            reply.status(400).send({ code: "validation_error", message: "Invalid userId" });
            return;
        }
        const p = await getProfile(userId);
        if (!p) {
            reply.status(404).send({ code: "not_found", message: "profile not found" });
            return;
        }
        reply.status(200).send(p);
    });
}
