import { http, HttpResponse } from "msw";

export const handlers = [
  http.get("*/ping", () => HttpResponse.json({ message: "pong" })),

  http.get("*/protected", ({ request }) => {
    if (!request.headers.get("authorization")) {
      return HttpResponse.json({ message: "Unauthorized" }, { status: 401 });
    }
    return HttpResponse.json({ message: "ok" });
  }),

  http.get("*/boom", () =>
    HttpResponse.json({ message: "Something broke" }, { status: 500 }),
  ),

  http.get("*/expired", () =>
    HttpResponse.json({ message: "Token expired" }, { status: 401 }),
  ),
];
