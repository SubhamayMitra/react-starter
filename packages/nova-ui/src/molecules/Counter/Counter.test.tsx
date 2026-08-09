import React from "react";
import { render, fireEvent } from "@testing-library/react";

import Counter from "./Counter";

describe("Counter component", () => {
  it("renders the current value", () => {
    const { getByText } = render(
      <Counter value={5} onIncrement={jest.fn()} onDecrement={jest.fn()} />,
    );
    expect(getByText("5")).toBeInTheDocument();
  });

  it("calls onDecrement when - is clicked", () => {
    const onDecrement = jest.fn();
    const { getByText } = render(
      <Counter value={5} onIncrement={jest.fn()} onDecrement={onDecrement} />,
    );
    fireEvent.click(getByText("-"));
    expect(onDecrement).toHaveBeenCalledTimes(1);
  });

  it("calls onIncrement when + is clicked", () => {
    const onIncrement = jest.fn();
    const { getByText } = render(
      <Counter value={5} onIncrement={onIncrement} onDecrement={jest.fn()} />,
    );
    fireEvent.click(getByText("+"));
    expect(onIncrement).toHaveBeenCalledTimes(1);
  });

  it("renders buttons with correct class names", () => {
    const { getAllByRole } = render(
      <Counter value={5} onIncrement={jest.fn()} onDecrement={jest.fn()} />,
    );
    const buttons = getAllByRole("button");
    buttons.forEach((btn) => {
      expect(btn).toHaveClass("counterButton");
    });
  });

  it("renders the counter container", () => {
    const { container } = render(
      <Counter value={5} onIncrement={jest.fn()} onDecrement={jest.fn()} />,
    );
    expect(container.querySelector(".counter")).toBeInTheDocument();
  });
});
