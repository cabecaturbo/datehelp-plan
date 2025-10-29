import request from "supertest";
import { build } from "../src/server";

describe("profiles", () => {
	it("creates/updates a profile and returns it", async () => {
		const app = await build();
		const profile = {
			userId: "user-abc",
			displayName: "Alex",
			interests: ["coffee", "museums"],
			budgetRange: { min: 10, max: 50 },
			location: "Seattle",
		};
		const res = await request(app.server).post("/profiles").send(profile).expect(200);
		expect(res.body.userId).toBe(profile.userId);
		expect(res.body.displayName).toBe("Alex");
	});

	it("gets a profile by userId", async () => {
		const app = await build();
		await request(app.server)
			.post("/profiles")
			.send({ userId: "user-xyz", displayName: "Sam", interests: [] })
			.expect(200);
		const res = await request(app.server).get("/profiles/user-xyz").expect(200);
		expect(res.body.userId).toBe("user-xyz");
		expect(res.body.displayName).toBe("Sam");
	});
});
