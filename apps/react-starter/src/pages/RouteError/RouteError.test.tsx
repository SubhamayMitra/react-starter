import React from "react";
import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router-dom";

import RouteError from "./RouteError";

const ThrowingComponent: React.FC<{ error: unknown }> = ({ error }) => {
  throw error;
};

describe("RouteError", () => {
  const renderWithError = (error: unknown) => {
    const router = createMemoryRouter(
      [
        {
          path: "/",
          element: <ThrowingComponent error={error} />,
          errorElement: <RouteError />,
        },
      ],
      { initialEntries: ["/"] },
    );
    return render(<RouterProvider router={router} />);
  };

  it("renders the message of a thrown Error", () => {
    renderWithError(new Error("Boom"));
    expect(screen.getByText("Boom")).toBeInTheDocument();
  });

  it("renders a fallback message for non-Error throws", () => {
    renderWithError("a plain string");
    expect(screen.getByText("Something went wrong.")).toBeInTheDocument();
  });

  it("renders status text for a thrown route Response", async () => {
    const router = createMemoryRouter(
      [
        {
          path: "/",
          loader: () => {
            throw new Response("Not Found", {
              status: 404,
              statusText: "Not Found",
            });
          },
          element: <div>unreachable</div>,
          errorElement: <RouteError />,
        },
      ],
      { initialEntries: ["/"] },
    );
    render(<RouterProvider router={router} />);
    expect(await screen.findByText("404 Not Found")).toBeInTheDocument();
  });

  it("renders a link back home", () => {
    renderWithError(new Error("Boom"));
    expect(screen.getByRole("link", { name: /go back home/i })).toHaveAttribute(
      "href",
      "/",
    );
  });
});
