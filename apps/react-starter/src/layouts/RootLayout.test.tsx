import React from "react";
import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router-dom";

import RootLayout from "./RootLayout";

describe("RootLayout", () => {
  const renderLayout = () => {
    const router = createMemoryRouter(
      [
        {
          path: "/",
          element: <RootLayout />,
          children: [{ index: true, element: <div>Page content</div> }],
        },
      ],
      { initialEntries: ["/"] },
    );
    return render(<RouterProvider router={router} />);
  };

  it("renders the site title", () => {
    renderLayout();
    expect(screen.getByText("React Starter")).toBeInTheDocument();
  });

  it("renders navigation with a Home link", () => {
    renderLayout();
    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute(
      "href",
      "/",
    );
  });

  it("renders the matched child route via the Outlet", () => {
    renderLayout();
    expect(screen.getByText("Page content")).toBeInTheDocument();
  });
});
