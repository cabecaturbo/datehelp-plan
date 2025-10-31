import Fastify from "fastify";
import * as dotenv from "dotenv";
import { registerCors } from "./plugins/cors";
import { registerLogger } from "./plugins/logger";
import { registerSecurity } from "./plugins/security";
import { registerValidation } from "./plugins/validation";
import { registerErrorHandler } from "./plugins/error-handler";
import { registerRoutes } from "./routes";
dotenv.config();
async function build() {
    const app = Fastify({ logger: true });
    // Simple config exposure for conditional logic
    app.config = { NODE_ENV: process.env.NODE_ENV };
    await registerLogger(app);
    await registerSecurity(app);
    await registerCors(app);
    await registerValidation(app);
    await registerErrorHandler(app);
    await registerRoutes(app);
    await app.ready();
    return app;
}
async function start() {
    const port = Number(process.env.PORT ?? 3000);
    const host = process.env.HOST ?? "0.0.0.0";
    const app = await build();
    try {
        await app.listen({ port, host });
        app.log.info(`api listening on http://${host}:${port}`);
    }
    catch (err) {
        app.log.error(err);
        process.exit(1);
    }
}
// Start if run directly
if (import.meta.url === `file://${process.argv[1]}`) {
    start();
}
export { build };
