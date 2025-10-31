import request from "supertest";
import { build } from "../src/server";

describe("GET /health", () => {
  it("returns ok with version and uptime", async () => {
    const app = await build();
    const res = await request(app.server).get("/health").expect(200);
    expect(res.body.status).toBe("ok");
    expect(typeof res.body.version).toBe("string");
    expect(typeof res.body.uptime).toBe("number");
  });
});




