import React from "react";
import { render } from "@testing-library/react";
import { fireEvent } from "@testing-library/dom";

import Button from "./Button";

describe("Button", () => {
  it("renders children correctly", () => {
    const { getByText } = render(<Button>Click Me</Button>);
    expect(getByText("Click Me")).toBeInTheDocument();
  });

  it("passes props to the button element", () => {
    const { getByRole } = render(<Button type="submit">Submit</Button>);
    const button = getByRole("button");
    expect(button).toHaveAttribute("type", "submit");
  });

  it("calls onClick handler when clicked", () => {
    const handleClick = jest.fn();
    const { getByRole } = render(<Button onClick={handleClick}>Click</Button>);
    fireEvent.click(getByRole("button"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("applies the button class name", () => {
    const { getByRole } = render(<Button>Test</Button>);
    expect(getByRole("button")).toHaveClass("button");
  });

  it("is disabled when disabled prop is true", () => {
    const { getByRole } = render(<Button disabled>Disabled</Button>);
    expect(getByRole("button")).toBeDisabled();
  });

  it("defaults to the primary variant without an extra variant class", () => {
    const { getByRole } = render(<Button>Primary</Button>);
    expect(getByRole("button")).toHaveClass("button");
    expect(getByRole("button")).not.toHaveClass("secondary", "danger");
  });

  it("applies the matching class for a non-default variant", () => {
    const { getByRole } = render(<Button variant="danger">Delete</Button>);
    expect(getByRole("button")).toHaveClass("button", "danger");
  });

  it("merges a consumer-supplied className instead of overwriting it", () => {
    const { getByRole } = render(<Button className="custom">Custom</Button>);
    expect(getByRole("button")).toHaveClass("button", "custom");
  });
});
