import React from "react";
import { render, screen } from "@testing-library/react";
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

  describe("size", () => {
    it("defaults to the base size without an extra size class", () => {
      const { getByRole } = render(<Button>Base</Button>);
      expect(getByRole("button")).not.toHaveClass("sm", "lg");
    });

    it("applies the matching class for a non-default size", () => {
      const { getByRole } = render(<Button size="sm">Small</Button>);
      expect(getByRole("button")).toHaveClass("sm");
    });

    it("applies the lg size class", () => {
      const { getByRole } = render(<Button size="lg">Large</Button>);
      expect(getByRole("button")).toHaveClass("lg");
    });
  });

  describe("icons", () => {
    it("renders a startIcon before the label", () => {
      render(
        <Button startIcon={<svg data-testid="start-icon" />}>Save</Button>,
      );
      const icon = screen.getByTestId("start-icon");
      const label = screen.getByText("Save");
      expect(icon.compareDocumentPosition(label)).toBe(
        Node.DOCUMENT_POSITION_FOLLOWING,
      );
    });

    it("renders an endIcon after the label", () => {
      render(<Button endIcon={<svg data-testid="end-icon" />}>Next</Button>);
      const icon = screen.getByTestId("end-icon");
      const label = screen.getByText("Next");
      expect(label.compareDocumentPosition(icon)).toBe(
        Node.DOCUMENT_POSITION_FOLLOWING,
      );
    });

    it("hides icons from assistive tech via aria-hidden", () => {
      render(
        <Button
          startIcon={<svg data-testid="start-icon" />}
          endIcon={<svg data-testid="end-icon" />}
        >
          Both
        </Button>,
      );
      expect(screen.getByTestId("start-icon").parentElement).toHaveAttribute(
        "aria-hidden",
        "true",
      );
      expect(screen.getByTestId("end-icon").parentElement).toHaveAttribute(
        "aria-hidden",
        "true",
      );
    });
  });

  describe("icon-only", () => {
    it("renders no visible label and applies the iconOnly class", () => {
      const { getByRole, queryByText } = render(
        <Button aria-label="Delete" startIcon={<svg />} />,
      );
      expect(getByRole("button")).toHaveClass("iconOnly");
      expect(queryByText(/\w/)).not.toBeInTheDocument();
    });

    it("exposes the aria-label as the accessible name", () => {
      render(<Button aria-label="Delete" startIcon={<svg />} />);
      expect(
        screen.getByRole("button", { name: "Delete" }),
      ).toBeInTheDocument();
    });
  });

  describe("loading", () => {
    it("renders a spinner and hides icons while loading", () => {
      const { container } = render(
        <Button
          loading
          startIcon={<svg data-testid="start-icon" />}
          endIcon={<svg data-testid="end-icon" />}
        >
          Save
        </Button>,
      );
      expect(container.querySelector(".spinner")).toBeInTheDocument();
      expect(screen.queryByTestId("start-icon")).not.toBeInTheDocument();
      expect(screen.queryByTestId("end-icon")).not.toBeInTheDocument();
    });

    it("does not render a spinner when not loading", () => {
      const { container } = render(<Button>Save</Button>);
      expect(container.querySelector(".spinner")).not.toBeInTheDocument();
    });

    it("marks the button as busy and disables it while loading", () => {
      const { getByRole } = render(<Button loading>Save</Button>);
      const button = getByRole("button");
      expect(button).toHaveAttribute("aria-busy", "true");
      expect(button).toBeDisabled();
    });

    it("does not set aria-busy when not loading", () => {
      const { getByRole } = render(<Button>Save</Button>);
      expect(getByRole("button")).not.toHaveAttribute("aria-busy");
    });

    it("stays disabled when both disabled and loading are true", () => {
      const { getByRole } = render(
        <Button loading disabled>
          Save
        </Button>,
      );
      expect(getByRole("button")).toBeDisabled();
    });
  });
});
