import request from "supertest";
import { build } from "../src/server";

describe("feedback", () => {
	it("creates, lists, and deletes feedback", async () => {
		const app = await build();
		const created = await request(app.server)
			.post("/plans")
			.send({ userId: "user-fb", title: "T", summary: "S", steps: ["A"], tags: [] })
			.expect(200);
		const planId = created.body.id as string;

		const fb = await request(app.server)
			.post("/feedback")
			.send({ datePlanId: planId, userId: "user-fb", rating: 5, comment: "Great" })
			.expect(200);
		expect(fb.body.rating).toBe(5);
		const fbId = fb.body.id as string;

		const list = await request(app.server).get(`/plans/${planId}/feedback`).expect(200);
		expect(list.body.length).toBeGreaterThan(0);

		await request(app.server).delete(`/feedback/${fbId}`).expect(204);
		const listAfter = await request(app.server).get(`/plans/${planId}/feedback`).expect(200);
		expect(listAfter.body.find((r: any) => r.id === fbId)).toBeUndefined();
	});
});
