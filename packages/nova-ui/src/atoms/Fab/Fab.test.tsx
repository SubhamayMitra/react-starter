import React from "react";
import { render, screen } from "@testing-library/react";
import { fireEvent } from "@testing-library/dom";

import Fab from "./Fab";

describe("Fab", () => {
  it("renders an icon-only circular button with an accessible name", () => {
    render(<Fab aria-label="Add" icon={<svg data-testid="icon" />} />);
    const button = screen.getByRole("button", { name: "Add" });
    expect(button).toBeInTheDocument();
    expect(screen.getByTestId("icon")).toBeInTheDocument();
  });

  it("calls onClick when clicked", () => {
    const handleClick = jest.fn();
    render(<Fab aria-label="Add" onClick={handleClick} />);
    fireEvent.click(screen.getByRole("button"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("defaults to a native button type of 'button'", () => {
    render(<Fab aria-label="Add" />);
    expect(screen.getByRole("button")).toHaveAttribute("type", "button");
  });

  it("is disabled when the disabled prop is true", () => {
    render(<Fab aria-label="Add" disabled />);
    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("merges a consumer-supplied className instead of overwriting it", () => {
    render(<Fab aria-label="Add" className="custom" />);
    expect(screen.getByRole("button")).toHaveClass("fab", "custom");
  });

  describe("variant", () => {
    it("defaults to circular and does not render a visible label", () => {
      render(
        <Fab aria-label="Add" icon={<svg />}>
          Ignored
        </Fab>,
      );
      expect(screen.queryByText("Ignored")).not.toBeInTheDocument();
    });

    it("renders the label when extended", () => {
      render(
        <Fab variant="extended" icon={<svg />}>
          Create
        </Fab>,
      );
      expect(screen.getByText("Create")).toBeInTheDocument();
      expect(screen.getByRole("button")).toHaveClass("extended");
    });
  });

  describe("size", () => {
    it("defaults to large without an extra size class", () => {
      render(<Fab aria-label="Add" />);
      expect(screen.getByRole("button")).not.toHaveClass("small", "medium");
    });

    it("applies the matching class for a non-default size", () => {
      render(<Fab aria-label="Add" size="small" />);
      expect(screen.getByRole("button")).toHaveClass("small");
    });

    it("applies the medium size class", () => {
      render(<Fab aria-label="Add" size="medium" />);
      expect(screen.getByRole("button")).toHaveClass("medium");
    });
  });

  describe("color", () => {
    it("defaults to MUI's neutral 'default' color", () => {
      render(<Fab aria-label="Add" />);
      expect(screen.getByRole("button")).toHaveClass("default");
    });

    it.each([
      "default",
      "inherit",
      "primary",
      "secondary",
      "success",
      "danger",
      "warning",
    ] as const)("applies the %s color class", (color) => {
      render(<Fab aria-label="Add" color={color} />);
      expect(screen.getByRole("button")).toHaveClass(color);
    });
  });

  it("hides the icon from assistive tech via aria-hidden", () => {
    render(<Fab aria-label="Add" icon={<svg data-testid="icon" />} />);
    expect(screen.getByTestId("icon").parentElement).toHaveAttribute(
      "aria-hidden",
      "true",
    );
  });
});
