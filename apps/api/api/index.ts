import type { IncomingMessage, ServerResponse } from "http";
// On Vercel, we compile src -> dist during postinstall and import the built server
// The .js extension is required for ESM in the serverless runtime
import { build } from "../dist/server.js";

let appPromise: ReturnType<typeof build> | null = null;

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  const app = await (appPromise ??= build());
  app.server.emit("request", req as any, res as any);
}


