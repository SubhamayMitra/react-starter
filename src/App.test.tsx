import React from "react";
import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";

import App from "./App";
import { store } from "./store";

describe("App", () => {
  it("renders the root layout and the default (Home) route", () => {
    render(
      <Provider store={store}>
        <App />
      </Provider>,
    );

    expect(screen.getByText("React Starter")).toBeInTheDocument();
    expect(screen.getByText("Welcome to the Home Page")).toBeInTheDocument();
  });
});
