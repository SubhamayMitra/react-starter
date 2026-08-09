import React from "react";
import { render, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import configureStore, { MockStoreEnhanced } from "redux-mock-store";

import { RootState } from "@/store";

import { increment, decrement } from "./counterSlice";
import ConnectedCounter from "./ConnectedCounter";

const mockStore = configureStore<RootState>([]);

describe("ConnectedCounter", () => {
  let store: MockStoreEnhanced<RootState>;

  beforeEach(() => {
    store = mockStore({
      counter: { value: 5 },
    });
    store.dispatch = jest.fn();
  });

  it("renders the current count from the store", () => {
    const { getByText } = render(
      <Provider store={store}>
        <ConnectedCounter />
      </Provider>,
    );
    expect(getByText("5")).toBeInTheDocument();
  });

  it("dispatches decrement when - is clicked", () => {
    const { getByText } = render(
      <Provider store={store}>
        <ConnectedCounter />
      </Provider>,
    );
    fireEvent.click(getByText("-"));
    expect(store.dispatch).toHaveBeenCalledWith(decrement());
  });

  it("dispatches increment when + is clicked", () => {
    const { getByText } = render(
      <Provider store={store}>
        <ConnectedCounter />
      </Provider>,
    );
    fireEvent.click(getByText("+"));
    expect(store.dispatch).toHaveBeenCalledWith(increment());
  });
});
