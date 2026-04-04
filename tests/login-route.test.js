import { describe, it, expect } from "vitest";
import { POST } from "../src/app/api/login/route";

describe("POST /api/login", () => {
  it("returns 401 for invalid credentials", async () => {
    const request = new Request("http://localhost:3000/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "admin@teste.com", senha: "000000" }),
    });

    const response = await POST(request);
    const body = await response.json();

    expect(response.status).toBe(401);
    expect(body.message).toMatch(/invalidos/i);
  });

  it("returns 200 and auth cookie for valid credentials", async () => {
    const request = new Request("http://localhost:3000/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "admin@teste.com", senha: "123456" }),
    });

    const response = await POST(request);
    const setCookie = response.headers.get("set-cookie");

    expect(response.status).toBe(200);
    expect(setCookie).toContain("auth-token=");
  });
});
