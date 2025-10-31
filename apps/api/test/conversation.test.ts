import request from "supertest";
import { build } from "../src/server";

describe("conversation endpoints", () => {
  it("analyzes conversation and returns suggestions", async () => {
    const app = await build();
    const res = await request(app.server)
      .post("/conversation/analyze")
      .send({
        userId: "user-ios",
        messages: [
          { speaker: "them", text: "Hey! How's your week?" },
          { speaker: "you", text: "Pretty good—just wrapped a project." },
        ],
      })
      .expect(200);
    expect(Array.isArray(res.body.suggestions)).toBe(true);
    expect(res.body.suggestions[0].reply).toBeTruthy();
    expect(["question","statement","pass"]).toContain(res.body.suggestions[0].category);
  });

  it("returns ask-for-date variants", async () => {
    const app = await build();
    const res = await request(app.server)
      .post("/conversation/ask-for-date")
      .send({ context: "Coffee chat", windows: ["Thu 7pm", "Sat 3pm"], style: "polite" })
      .expect(200);
    expect(Array.isArray(res.body.variants)).toBe(true);
    expect(res.body.variants.length).toBeGreaterThan(0);
  });
});


