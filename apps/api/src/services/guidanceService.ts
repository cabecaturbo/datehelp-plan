import OpenAI from "openai";
import {
  ConversationAnalysisRequest,
  conversationAnalysisResponseSchema,
  AskForDateRequest,
  askForDateResponseSchema
} from "@shared/validation/schemas";
import { redactMessages } from "./redaction";

const MODEL = process.env.OPENAI_MODEL || "gpt-4o-mini";
const IS_TEST = process.env.NODE_ENV === "test" || !process.env.OPENAI_API_KEY;
function getOpenAIClient() {
  return new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
}

export async function analyzeConversation(req: ConversationAnalysisRequest) {
  const redacted = redactMessages(req.messages);
  const tone = req.tone ?? { playful: 0.5, direct: 0.5, polite: 0.5 };
  const system = `You are a dating-conversation coach. Produce 3 respectful, effective suggestions to progress toward an in-person date.
Return JSON: {
  "suggestions": [{
    "reply": string,
    "rationale": string,
    "nextTurns": string[],
    "category": "question" | "statement" | "pass"
  }]
}
Rules:
- "question" if the reply asks a question that advances toward meeting.
- "statement" if the reply proposes/clarifies a plan or confirms logistics.
- "pass" if the best move is to wait or not reply (explain briefly).`;

  const user = `Conversation (redacted):
${redacted.map(m => `${m.speaker === "you" ? "You" : "Them"}: ${m.text}`).join("\n")}
Tone prefs (0..1): playful=${tone.playful ?? 0.5}, direct=${tone.direct ?? 0.5}, polite=${tone.polite ?? 0.5}`;

  if (IS_TEST) {
    const sample = {
      suggestions: [
        {
          reply: "Want to grab coffee this week?",
          rationale: "Moves toward scheduling with a simple, low-pressure question.",
          nextTurns: ["Sure, when works?", "I'm free Thu 7pm or Sat 3pm"],
          category: "question"
        }
      ],
      safety: { toxic: false, pii: false }
    } as const;
    return conversationAnalysisResponseSchema.parse(sample as any);
  }

  const resp = await getOpenAIClient().chat.completions.create({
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

  if (IS_TEST) {
    return askForDateResponseSchema.parse({ variants: [
      `How about ${windows[0]}?`,
      `Does ${windows[1] || windows[0]} work for you?`
    ]});
  }

  const resp = await getOpenAIClient().chat.completions.create({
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
