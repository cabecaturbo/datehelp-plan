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

describe("GET /plans/:id", () => {
	it("returns plan by id", async () => {
		const app = await build();
		const created = await request(app.server)
			.post("/plans")
			.send({
				userId: "user-123",
				title: "Park picnic",
				summary: "Picnic in the park",
				steps: ["Shop groceries", "Find a spot", "Relax"],
			})
			.expect(200);
		const id = created.body.id as string;
		const res = await request(app.server).get(`/plans/${id}`).expect(200);
		expect(res.body.id).toBe(id);
		expect(res.body.title).toBe("Park picnic");
	});

	it("returns 404 for missing id", async () => {
		const app = await build();
		await request(app.server).get("/plans/non-existent-id").expect(404);
	});
});
