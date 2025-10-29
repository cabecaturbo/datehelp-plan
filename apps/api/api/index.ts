import type { VercelRequest, VercelResponse } from "@vercel/node";
import { build } from "../src/server";

let appPromise: ReturnType<typeof build> | null = null;

export default async function handler(req: VercelRequest, res: VercelResponse) {
	const app = await (appPromise ??= build());
	// Delegate to Fastify's underlying Node server
	app.server.emit("request", req, res);
}


