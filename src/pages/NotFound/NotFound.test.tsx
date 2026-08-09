import React from "react";
import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router-dom";

import NotFound from "./NotFound";

describe("NotFound", () => {
  const renderWithRouter = () => {
    const router = createMemoryRouter(
      [
        { path: "/", element: <div>Home</div> },
        { path: "*", element: <NotFound /> },
      ],
      { initialEntries: ["/unknown-page"] },
    );
    return render(<RouterProvider router={router} />);
  };

  it("renders a 404 heading", () => {
    renderWithRouter();
    expect(screen.getByText("404")).toBeInTheDocument();
  });

  it("renders a link back home", () => {
    renderWithRouter();
    expect(screen.getByRole("link", { name: /go back home/i })).toHaveAttribute(
      "href",
      "/",
    );
  });
});
