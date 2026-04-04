import { describe, it, expect } from "vitest";
import { proxy } from "../src/proxy";

function makeRequest({ pathname, token }) {
  return {
    url: `http://localhost:3000${pathname}`,
    nextUrl: { pathname },
    cookies: {
      get(name) {
        if (name !== "auth-token" || !token) {
          return undefined;
        }

        return { value: token };
      },
    },
  };
}

describe("proxy auth guard", () => {
  it("allows unauthenticated access to /login", () => {
    const response = proxy(makeRequest({ pathname: "/login" }));

    expect(response.headers.get("x-middleware-next")).toBe("1");
  });

  it("redirects unauthenticated access from /dashboard to /login", () => {
    const response = proxy(makeRequest({ pathname: "/dashboard" }));

    expect(response.status).toBe(307);
    expect(response.headers.get("location")).toContain("/login");
  });

  it("redirects authenticated access from /login to /dashboard", () => {
    const response = proxy(
      makeRequest({ pathname: "/login", token: "teste-auth-token" })
    );

    expect(response.status).toBe(307);
    expect(response.headers.get("location")).toContain("/dashboard");
  });

  it("allows authenticated access to /dashboard", () => {
    const response = proxy(
      makeRequest({ pathname: "/dashboard", token: "teste-auth-token" })
    );

    expect(response.headers.get("x-middleware-next")).toBe("1");
  });
});
