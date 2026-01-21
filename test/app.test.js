const request = require("supertest");
const app = require("../src/app");

describe("GET /", () => {
  it("should return success message", async () => {
    const res = await request(app).get("/");
    expect(res.text).toContain("Azure Pipeline");
  });
});