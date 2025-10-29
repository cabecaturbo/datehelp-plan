    import { z } from "zod";

    export function redactPII(text: string): string {
      const patterns = [
        /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi,
        /\+?\d[\d\s\-]{6,}\d/g,
        /@[A-Za-z0-9_]+/g
      ];
      return patterns.reduce((acc, re) => acc.replace(re, "[REDACTED]"), text);
    }

    export function redactMessages<T extends { text: string }>(msgs: T[]): T[] {
      return msgs.map(m => ({ ...m, text: redactPII(m.text) }));
    }
    ```

Step 3 — Add OpenAI guidance service
- Create file: apps/api/src/services/guidanceService.ts
  - Paste:
    ```ts
    import OpenAI from "openai";
    import {
      ConversationAnalysisRequest,
      conversationAnalysisResponseSchema,
      AskForDateRequest,
      askForDateResponseSchema
    } from "@shared/validation/schemas";
    import { redactMessages } from "./redaction";

    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const MODEL = process.env.OPENAI_MODEL || "gpt-4o-mini";

    export async function analyzeConversation(req: ConversationAnalysisRequest) {
      const redacted = redactMessages(req.messages);
      const tone = req.tone ?? { playful: 0.5, direct: 0.5, polite: 0.5 };
      const system = `You are a dating-conversation coach. Give 3 respectful suggestions to progress toward a date.
    Return JSON: { "suggestions": [{ "reply": string, "rationale": string, "nextTurns": string[] }] }`;

      const user = `Conversation (redacted):
    ${redacted.map(m => `${m.speaker === "you" ? "You" : "Them"}: ${m.text}`).join("\n")}
    Tone prefs (0..1): playful=${tone.playful ?? 0.5}, direct=${tone.direct ?? 0.5}, polite=${tone.polite ?? 0.5}`;

      const resp = await client.chat.completions.create({
        model: MODEL,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: system },
          { role: "user", content: user }
        ],
        temperature: 0.7
      });

      const content = resp.choices[0]?.message?.content ?? "{}";
      const parsed = JSON.parse(content);
      return conversationAnalysisResponseSchema.parse({
        suggestions: parsed.suggestions ?? [],
        safety: { toxic: false, pii: false }
      });
    }

    export async function askForDate(req: AskForDateRequest) {
      const windows = req.windows?.length ? req.windows : ["Thu 7pm", "Sat 3pm"];
      const system = `Generate 2 polite, concise "ask for a date" variants from context.
    Return JSON: { "variants": [string, string] }`;
      const user = `Context: ${req.context}
    Suggested windows: ${windows.join(", ")}
    Style: ${req.style}`;

      const resp = await client.chat.completions.create({
        model: MODEL,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: system },
          { role: "user", content: user }
        ],
        temperature: 0.6
      });

      const content = resp.choices[0]?.message?.content ?? "{}";
      const parsed = JSON.parse(content);
      return askForDateResponseSchema.parse({ variants: parsed.variants ?? [] });
    }
    ```

Step 4 — Point routes to the guidance service
- File: apps/api/src/routes/conversation.ts
  - Replace the handler body with:
    ```ts
    import type { FastifyInstance } from "fastify";
    import {
      conversationAnalysisRequestSchema,
      askForDateRequestSchema
    } from "@shared/validation/schemas";
    import { analyzeConversation, askForDate } from "../services/guidanceService";

    export async function registerConversationRoutes(app: FastifyInstance) {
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
    ```

Step 5 — Set environment variables
- Locally (apps/api/.env):
  - OPENAI_API_KEY=your_key
  - OPENAI_MODEL=gpt-4o-mini
  - NODE_ENV=development
  - USE_DB=false
- Vercel (API project Settings → Environment Variables):
  - `OPENAI_API_KEY` = your key
  - `OPENAI_MODEL` = gpt-4o-mini
  - `NODE_ENV` = production
  - `USE_DB` = false

Step 6 — Install and run locally to verify
- `cd apps/api && npm install && npm run postinstall && npm run dev`
- POST http://localhost:3000/conversation/analyze with a small conversation to see suggestions.

Step 7 — Deploy API to staging (Vercel)
- Trigger a new deploy (Root Directory: apps/api).
- Confirm build logs show `postinstall … && npm run build`.
- Test https://your-api.vercel.app/conversation/analyze.

Step 8 — Point iOS to staging
- In Xcode scheme for `DateHelpAI`, set `API_URL=https://your-api.vercel.app`.
- Run → “Try Now” → import screenshots → OCR Review → Guidance (now powered by OpenAI).

If you want me to apply these edits and do the staging env setup for you, switch to agent mode and say “apply OpenAI guidance and deploy staging.”
