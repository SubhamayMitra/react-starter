import React from "react";
import { render, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import configureStore, { MockStoreEnhanced } from "redux-mock-store";

import { increment, decrement } from "@/features/Counter/counterSlice";
import { RootState } from "@/store";

import Counter from "./Counter";

const mockStore = configureStore<RootState>([]);

describe("Counter component", () => {
  let store: MockStoreEnhanced<RootState>;

  beforeEach(() => {
    store = mockStore({
      counter: { value: 5 },
    });
    store.dispatch = jest.fn();
  });

  it("renders the current count", () => {
    const { getByText } = render(
      <Provider store={store}>
        <Counter />
      </Provider>,
    );
    expect(getByText("5")).toBeInTheDocument();
  });

  it("dispatches decrement when - button is clicked", () => {
    const { getByText } = render(
      <Provider store={store}>
        <Counter />
      </Provider>,
    );
    fireEvent.click(getByText("-"));
    expect(store.dispatch).toHaveBeenCalledWith(decrement());
  });

  it("dispatches increment when + button is clicked", () => {
    const { getByText } = render(
      <Provider store={store}>
        <Counter />
      </Provider>,
    );
    fireEvent.click(getByText("+"));
    expect(store.dispatch).toHaveBeenCalledWith(increment());
  });

  it("renders buttons with correct class names", () => {
    const { getAllByRole } = render(
      <Provider store={store}>
        <Counter />
      </Provider>,
    );
    const buttons = getAllByRole("button");
    buttons.forEach((btn) => {
      expect(btn).toHaveClass("counter__button");
    });
  });

  it("renders the counter container", () => {
    const { container } = render(
      <Provider store={store}>
        <Counter />
      </Provider>,
    );
    expect(container.querySelector(".counter")).toBeInTheDocument();
  });
});
