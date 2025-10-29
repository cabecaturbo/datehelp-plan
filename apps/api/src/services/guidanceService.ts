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
