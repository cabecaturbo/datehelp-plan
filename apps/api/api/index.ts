import type { IncomingMessage, ServerResponse } from "http";
import { build } from "../dist/server.js";

let appPromise: ReturnType<typeof build> | null = null;

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  const app = await (appPromise ??= build());
  app.server.emit("request", req as any, res as any);
}
}


