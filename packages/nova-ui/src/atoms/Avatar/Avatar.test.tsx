import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";

import Avatar from "./Avatar";

describe("Avatar", () => {
  it("renders an image when src is provided", () => {
    render(<Avatar src="/john.png" name="John Doe" />);
    const img = screen.getByRole("img", { name: "John Doe" });
    expect(img.tagName).toBe("IMG");
    expect(img).toHaveAttribute("src", "/john.png");
  });

  it("prefers the alt prop over name for the accessible label", () => {
    render(<Avatar src="/john.png" name="John Doe" alt="Custom label" />);
    expect(
      screen.getByRole("img", { name: "Custom label" }),
    ).toBeInTheDocument();
  });

  it("falls back to initials when no src is provided", () => {
    render(<Avatar name="John Doe" />);
    expect(screen.getByText("JD")).toBeInTheDocument();
  });

  it("derives a single-letter initial from a one-word name", () => {
    render(<Avatar name="Cher" />);
    expect(screen.getByText("C")).toBeInTheDocument();
  });

  it("falls back to initials when the image fails to load", () => {
    render(<Avatar src="/broken.png" name="John Doe" />);
    fireEvent.error(screen.getByRole("img", { name: "John Doe" }));
    expect(screen.getByText("JD")).toBeInTheDocument();
    expect(document.querySelector("img")).not.toBeInTheDocument();
  });

  it("falls back to a generic placeholder when name is whitespace-only", () => {
    render(<Avatar name="   " />);
    expect(screen.queryByText(/\w/)).not.toBeInTheDocument();
    expect(document.querySelector("svg.placeholder")).toBeInTheDocument();
  });

  it("falls back to a generic placeholder when neither src nor name is provided", () => {
    render(<Avatar />);
    expect(screen.getByRole("img", { name: "avatar" })).toBeInTheDocument();
    expect(screen.queryByText(/\w/)).not.toBeInTheDocument();
  });

  it("applies the requested size class", () => {
    const { container } = render(<Avatar name="John Doe" size="lg" />);
    expect(container.firstChild).toHaveClass("avatar", "lg");
  });

  it("defaults to the base size", () => {
    const { container } = render(<Avatar name="John Doe" />);
    expect(container.firstChild).toHaveClass("base");
  });

  it("merges a consumer-supplied className instead of overwriting it", () => {
    const { container } = render(<Avatar name="John Doe" className="custom" />);
    expect(container.firstChild).toHaveClass("avatar", "custom");
  });
});
