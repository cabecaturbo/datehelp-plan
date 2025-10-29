import request from "supertest";
import { build } from "../src/server";

describe("POST /plans", () => {
	it("creates a plan and returns id", async () => {
		const app = await build();
		const res = await request(app.server)
			.post("/plans")
			.send({
				userId: "user-123",
				title: "Coffee then museum",
				summary: "Casual coffee followed by a museum visit",
				steps: ["Meet at cafe", "Walk to museum", "Exhibit tour"],
				tags: ["indoors", "budget"],
			})
			.expect(200);
		expect(typeof res.body.id).toBe("string");
	});
});
