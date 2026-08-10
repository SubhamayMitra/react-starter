import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import CheckBox from "./CheckBox";

describe("CheckBox", () => {
  it("renders a label associated with the checkbox", () => {
    render(<CheckBox label="Accept terms" />);
    expect(screen.getByLabelText("Accept terms")).toBeInTheDocument();
  });

  it("renders without a label", () => {
    render(<CheckBox aria-label="Accept terms" />);
    expect(screen.getByRole("checkbox")).toBeInTheDocument();
  });

  it("forwards a user-supplied id instead of generating one", () => {
    render(<CheckBox label="Accept terms" id="custom-id" />);
    expect(screen.getByLabelText("Accept terms")).toHaveAttribute(
      "id",
      "custom-id",
    );
  });

  it("toggles when clicked and calls onChange", async () => {
    const user = userEvent.setup();
    const handleChange = jest.fn();
    render(<CheckBox label="Accept terms" onChange={handleChange} />);
    const checkbox = screen.getByLabelText("Accept terms");
    expect(checkbox).not.toBeChecked();
    await user.click(checkbox);
    expect(handleChange).toHaveBeenCalledTimes(1);
    expect(checkbox).toBeChecked();
  });

  it("respects a controlled checked value", () => {
    render(<CheckBox label="Accept terms" checked readOnly />);
    expect(screen.getByLabelText("Accept terms")).toBeChecked();
  });

  it("sets the DOM indeterminate property when indeterminate is true", () => {
    render(<CheckBox label="Select all" indeterminate />);
    expect(screen.getByLabelText("Select all")).toHaveProperty(
      "indeterminate",
      true,
    );
  });

  it("clears the DOM indeterminate property when indeterminate becomes false", () => {
    const { rerender } = render(<CheckBox label="Select all" indeterminate />);
    rerender(<CheckBox label="Select all" indeterminate={false} />);
    expect(screen.getByLabelText("Select all")).toHaveProperty(
      "indeterminate",
      false,
    );
  });

  it("renders an error message and marks the checkbox invalid", () => {
    render(<CheckBox label="Accept terms" error="You must accept the terms" />);
    const checkbox = screen.getByLabelText("Accept terms");
    const error = screen.getByText("You must accept the terms");
    expect(checkbox).toHaveAttribute("aria-invalid", "true");
    expect(checkbox).toHaveAttribute("aria-describedby", error.id);
    expect(checkbox).toHaveClass("invalid");
  });

  it("merges a consumer-supplied className instead of overwriting it", () => {
    render(<CheckBox label="Accept terms" className="custom" />);
    expect(screen.getByLabelText("Accept terms")).toHaveClass(
      "checkbox",
      "custom",
    );
  });

  it("is disabled when disabled prop is true", () => {
    render(<CheckBox label="Accept terms" disabled />);
    expect(screen.getByLabelText("Accept terms")).toBeDisabled();
  });
});
