import { AUTH_TOKEN_STORAGE_KEY, httpClient } from "./httpClient";

describe("httpClient", () => {
  afterEach(() => {
    localStorage.clear();
  });

  it("makes a successful request and returns response data as-is", async () => {
    const response = await httpClient.get("/ping");
    expect(response.data).toEqual({ message: "pong" });
  });

  it("attaches an Authorization header when a token is stored", async () => {
    localStorage.setItem(AUTH_TOKEN_STORAGE_KEY, "test-token");

    const response = await httpClient.get("/protected");
    expect(response.data).toEqual({ message: "ok" });
  });

  it("rejects with a normalized error when no token is present", async () => {
    await expect(httpClient.get("/protected")).rejects.toMatchObject({
      status: 401,
      message: "Unauthorized",
    });
  });

  it("clears the stored token on a 401 response", async () => {
    localStorage.setItem(AUTH_TOKEN_STORAGE_KEY, "stale-token");

    await expect(httpClient.get("/expired")).rejects.toMatchObject({
      status: 401,
    });

    expect(localStorage.getItem(AUTH_TOKEN_STORAGE_KEY)).toBeNull();
  });

  it("normalizes non-401 error responses", async () => {
    await expect(httpClient.get("/boom")).rejects.toMatchObject({
      status: 500,
      message: "Something broke",
    });
  });
});
