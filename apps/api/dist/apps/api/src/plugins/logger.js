export async function registerLogger(app) {
    // Fastify enables a basic logger when created with { logger: true }.
    // This plugin is a placeholder for custom serializers/formatters if needed later.
    app.log.info({ msg: "logger plugin registered" });
}
