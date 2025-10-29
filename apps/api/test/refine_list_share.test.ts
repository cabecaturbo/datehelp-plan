import request from "supertest";
import { build } from "../src/server";

describe("plans list/refine/share", () => {
	it("lists by userId, refines a plan, and serves share payload", async () => {
		const app = await build();
		const createRes = await request(app.server)
			.post("/plans")
			.send({ userId: "user-list", title: "T", summary: "S", steps: ["A"], tags: [] })
			.expect(200);
		const id = createRes.body.id as string;

		const listRes = await request(app.server).get(`/plans?userId=user-list`).expect(200);
		expect(Array.isArray(listRes.body)).toBe(true);
		expect(listRes.body.find((p: any) => p.id === id)).toBeTruthy();

		await request(app.server)
			.post(`/plans/${id}/refine`)
			.send({ title: "New T" })
			.expect(200);
		const afterRefine = await request(app.server).get(`/plans/${id}`).expect(200);
		expect(afterRefine.body.title).toBe("New T");

		const share = await request(app.server).get(`/share/${id}`).expect(200);
		expect(share.body.id).toBe(id);
		expect(share.body.title).toBe("New T");
		expect(share.body.userId).toBeUndefined();
	});
});
