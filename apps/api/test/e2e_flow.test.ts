import request from "supertest";
import { build } from "../src/server";

describe("E2E flow: profile → generate → save → share", () => {
	it("runs the core MVP flow", async () => {
		const app = await build();
		// Create profile
		await request(app.server)
			.post("/profiles")
			.send({ userId: "user-e2e", displayName: "E2E User", interests: ["parks"], location: "City" })
			.expect(200);
		// Generate draft
		const gen = await request(app.server)
			.post("/plans/generate")
			.send({ userId: "user-e2e", titleHint: "Picnic" })
			.expect(200);
		// Save plan
		const saved = await request(app.server)
			.post("/plans")
			.send({ userId: "user-e2e", title: gen.body.title, summary: gen.body.summary, steps: gen.body.steps, tags: gen.body.tags })
			.expect(200);
		const id = saved.body.id as string;
		// Share page payload
		const share = await request(app.server).get(`/share/${id}`).expect(200);
		expect(share.body.id).toBe(id);
	});
});
