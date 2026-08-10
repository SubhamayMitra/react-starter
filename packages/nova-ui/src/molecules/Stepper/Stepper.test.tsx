import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import Stepper from "./Stepper";

describe("Stepper", () => {
  it("renders the current value and label", () => {
    render(<Stepper label="Quantity" value={3} onChange={jest.fn()} />);
    expect(screen.getByText("Quantity")).toBeInTheDocument();
    expect(screen.getByRole("spinbutton")).toHaveValue(3);
  });

  it("calls onChange with value + step when incrementing", async () => {
    const user = userEvent.setup();
    const handleChange = jest.fn();
    render(<Stepper value={3} step={2} onChange={handleChange} />);
    await user.click(screen.getByRole("button", { name: "Increment" }));
    expect(handleChange).toHaveBeenCalledWith(5);
  });

  it("calls onChange with value - step when decrementing", async () => {
    const user = userEvent.setup();
    const handleChange = jest.fn();
    render(<Stepper value={3} onChange={handleChange} />);
    await user.click(screen.getByRole("button", { name: "Decrement" }));
    expect(handleChange).toHaveBeenCalledWith(2);
  });

  it("defaults to a step of 1", async () => {
    const user = userEvent.setup();
    const handleChange = jest.fn();
    render(<Stepper value={3} onChange={handleChange} />);
    await user.click(screen.getByRole("button", { name: "Increment" }));
    expect(handleChange).toHaveBeenCalledWith(4);
  });

  it("disables the increment button and clamps at max", async () => {
    const handleChange = jest.fn();
    render(<Stepper value={5} max={5} onChange={handleChange} />);
    expect(screen.getByRole("button", { name: "Increment" })).toBeDisabled();
  });

  it("disables the decrement button and clamps at min", () => {
    render(<Stepper value={0} min={0} onChange={jest.fn()} />);
    expect(screen.getByRole("button", { name: "Decrement" })).toBeDisabled();
  });

  it("calls onChange with a clamped value when typed directly", async () => {
    const user = userEvent.setup();
    const handleChange = jest.fn();
    render(<Stepper value={3} max={10} onChange={handleChange} />);
    const input = screen.getByRole("spinbutton");
    await user.clear(input);
    await user.type(input, "20");
    expect(handleChange).toHaveBeenLastCalledWith(10);
  });

  it("does not call onChange while the input is cleared to empty", async () => {
    const user = userEvent.setup();
    const handleChange = jest.fn();
    render(<Stepper value={3} onChange={handleChange} />);
    await user.clear(screen.getByRole("spinbutton"));
    expect(handleChange).not.toHaveBeenCalled();
  });

  it("disables both buttons and the input when disabled", () => {
    render(<Stepper value={3} onChange={jest.fn()} disabled />);
    expect(screen.getByRole("button", { name: "Increment" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Decrement" })).toBeDisabled();
    expect(screen.getByRole("spinbutton")).toBeDisabled();
  });

  it("merges a consumer-supplied className instead of overwriting it", () => {
    const { container } = render(
      <Stepper value={3} onChange={jest.fn()} className="custom" />,
    );
    expect(container.firstChild).toHaveClass("stepper", "custom");
  });
});
