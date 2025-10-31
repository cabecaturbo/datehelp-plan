import { registerHealthRoutes } from "./health";
import { registerConversationRoutes } from "./conversation";
export async function registerRoutes(app) {
    await registerHealthRoutes(app);
    await registerConversationRoutes(app);
}
