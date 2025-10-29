import request from "supertest";
import { build } from "../src/server";

describe("POST /plans/generate", () => {
	it("returns a generated draft plan", async () => {
		const app = await build();
		const res = await request(app.server)
			.post("/plans/generate")
			.send({ userId: "user-gen", titleHint: "Brunch + Gallery" })
			.expect(200);
		expect(typeof res.body.title).toBe("string");
		expect(Array.isArray(res.body.steps)).toBe(true);
	});
});
