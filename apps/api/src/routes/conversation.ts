import type { FastifyInstance } from "fastify";
import {
  conversationAnalysisRequestSchema,
  conversationAnalysisResponseSchema,
  askForDateRequestSchema,
  askForDateResponseSchema,
} from "@shared/validation/schemas";

// Simple stub guidance until LLM backing is wired
function buildStubSuggestions(messages: { speaker: "you"|"them"; text: string }[]) {
  const last = messages[messages.length - 1]?.text ?? "";
  return [
    {
      reply: "That sounds fun—want to grab coffee Thu evening?",
      rationale: "Concrete, polite ask with casual tone",
      nextTurns: ["If yes, suggest a time/place", "If no, offer an alternative window"],
    },
    {
      reply: "What’s been the highlight of your week?",
      rationale: "Opens them up, builds rapport",
      nextTurns: ["Mirror their highlight", "Segue to a light ask"],
    },
    {
      reply: "I’m free later this week—are you more coffee or drinks person?",
      rationale: "Preference fork that leads to date",
      nextTurns: ["If coffee: propose a cafe", "If drinks: suggest a venue"],
    },
  ];
}

export async function registerConversationRoutes(app: FastifyInstance) {
  app.post("/conversation/analyze", async (req, reply) => {
    const parsed = conversationAnalysisRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      reply.status(400).send({ code: "validation_error", message: "Validation failed", details: parsed.error.flatten() });
      return;
    }
    const suggestions = buildStubSuggestions(parsed.data.messages);
    const payload = { suggestions, safety: { toxic: false, pii: false } };
    if ((app as any).config?.NODE_ENV !== "production") {
      conversationAnalysisResponseSchema.parse(payload);
    }
    reply.status(200).send(payload);
  });

  app.post("/conversation/ask-for-date", async (req, reply) => {
    const parsed = askForDateRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      reply.status(400).send({ code: "validation_error", message: "Validation failed", details: parsed.error.flatten() });
      return;
    }
    const windows = parsed.data.windows.length ? parsed.data.windows : ["Thu 7pm", "Sat 3pm"];
    const variants = [
      `Want to grab coffee ${windows[0]}?`,
      windows[1] ? `If that’s tight, ${windows[1]} works too!` : "",
    ].filter(Boolean) as string[];
    const payload = { variants };
    if ((app as any).config?.NODE_ENV !== "production") {
      askForDateResponseSchema.parse(payload);
    }
    reply.status(200).send(payload);
  });
}


