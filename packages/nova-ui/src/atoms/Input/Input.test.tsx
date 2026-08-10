import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import Input from "./Input";

describe("Input", () => {
  it("renders a label associated with the input", () => {
    render(<Input label="Email" />);
    const input = screen.getByLabelText("Email");
    expect(input).toBeInTheDocument();
  });

  it("renders without a label", () => {
    render(<Input placeholder="Email" />);
    expect(screen.getByPlaceholderText("Email")).toBeInTheDocument();
  });

  it("forwards a user-supplied id instead of generating one", () => {
    render(<Input label="Email" id="custom-id" />);
    expect(screen.getByLabelText("Email")).toHaveAttribute("id", "custom-id");
  });

  it("accepts typed input and forwards native props", async () => {
    const user = userEvent.setup();
    const handleChange = jest.fn();
    render(<Input label="Email" onChange={handleChange} />);
    await user.type(screen.getByLabelText("Email"), "hi");
    expect(handleChange).toHaveBeenCalled();
    expect(screen.getByLabelText("Email")).toHaveValue("hi");
  });

  it("renders helper text and links it via aria-describedby", () => {
    render(<Input label="Email" helperText="We'll never share it." />);
    const input = screen.getByLabelText("Email");
    const helper = screen.getByText("We'll never share it.");
    expect(input).toHaveAttribute("aria-describedby", helper.id);
  });

  it("renders an error instead of helper text and marks the input invalid", () => {
    render(
      <Input
        label="Email"
        helperText="We'll never share it."
        error="Email is required"
      />,
    );
    const input = screen.getByLabelText("Email");
    const error = screen.getByText("Email is required");
    expect(screen.queryByText("We'll never share it.")).not.toBeInTheDocument();
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAttribute("aria-describedby", error.id);
    expect(input).toHaveClass("invalid");
  });

  it("merges a consumer-supplied className instead of overwriting it", () => {
    render(<Input label="Email" className="custom" />);
    expect(screen.getByLabelText("Email")).toHaveClass("input", "custom");
  });

  it("is disabled when disabled prop is true", () => {
    render(<Input label="Email" disabled />);
    expect(screen.getByLabelText("Email")).toBeDisabled();
  });
});
