import helmet from "@fastify/helmet";
export async function registerSecurity(app) {
    await app.register(helmet, {
        hsts: { maxAge: 15552000, includeSubDomains: true, preload: false },
        contentSecurityPolicy: false,
        crossOriginEmbedderPolicy: false,
    });
}
