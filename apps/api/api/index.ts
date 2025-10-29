import type { IncomingMessage, ServerResponse } from "http";
import { build } from "../src/server";

let appPromise: ReturnType<typeof build> | null = null;

export default async function handler(req: IncomingMessage, res: ServerResponse) {
	const app = await (appPromise ??= build());
	// Delegate to Fastify's underlying Node server
	app.server.emit("request", req as any, res as any);
}


