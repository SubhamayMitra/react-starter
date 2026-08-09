import React from "react";
import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { createMemoryRouter, RouterProvider } from "react-router-dom";

import { store } from "@/store";

import { routes } from "./routes";

describe("routes", () => {
  const renderAt = (initialPath: string) => {
    const router = createMemoryRouter(routes, {
      initialEntries: [initialPath],
    });
    return render(
      <Provider store={store}>
        <RouterProvider router={router} />
      </Provider>,
    );
  };

  it("renders the Home page at the index route", () => {
    renderAt("/");
    expect(screen.getByText("Welcome to the Home Page")).toBeInTheDocument();
  });

  it("renders NotFound for an unmatched path", () => {
    renderAt("/this-page-does-not-exist");
    expect(screen.getByText("404")).toBeInTheDocument();
  });

  it("renders the shared layout on every route", () => {
    renderAt("/this-page-does-not-exist");
    expect(screen.getByText("React Starter")).toBeInTheDocument();
  });
});
