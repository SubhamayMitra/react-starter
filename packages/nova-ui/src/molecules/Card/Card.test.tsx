import React from "react";
import { render, screen } from "@testing-library/react";

import Card from "./Card";

describe("Card", () => {
  it("renders its children", () => {
    render(<Card>Body content</Card>);
    expect(screen.getByText("Body content")).toBeInTheDocument();
  });

  it("renders a title and subtitle", () => {
    render(<Card title="Plan" subtitle="Billed monthly" />);
    expect(screen.getByText("Plan")).toBeInTheDocument();
    expect(screen.getByText("Billed monthly")).toBeInTheDocument();
  });

  it("renders neither title nor subtitle when omitted", () => {
    const { container } = render(<Card>Body content</Card>);
    expect(container.querySelector(".header")).not.toBeInTheDocument();
  });

  it("renders media", () => {
    render(<Card media={<img src="/cover.png" alt="Cover" />} />);
    expect(screen.getByRole("img", { name: "Cover" })).toBeInTheDocument();
  });

  it("renders actions", () => {
    render(
      <Card actions={<button type="button">Buy now</button>}>Content</Card>,
    );
    expect(screen.getByRole("button", { name: "Buy now" })).toBeInTheDocument();
  });

  it("renders no actions element when actions is omitted", () => {
    const { container } = render(<Card>Content</Card>);
    expect(container.querySelector(".actions")).not.toBeInTheDocument();
  });

  it("defaults to the elevated variant without an extra variant class", () => {
    const { container } = render(<Card>Content</Card>);
    expect(container.firstChild).toHaveClass("card");
    expect(container.firstChild).not.toHaveClass("outlined");
  });

  it("applies the matching class for the outlined variant", () => {
    const { container } = render(<Card variant="outlined">Content</Card>);
    expect(container.firstChild).toHaveClass("card", "outlined");
  });

  it("defaults to base padding without an extra padding class", () => {
    const { container } = render(<Card>Content</Card>);
    expect(container.querySelector(".body")).not.toHaveClass(
      "none",
      "sm",
      "lg",
    );
  });

  it("applies the matching class for a non-default padding", () => {
    const { container } = render(<Card padding="lg">Content</Card>);
    expect(container.querySelector(".body")).toHaveClass("lg");
  });

  it("merges a consumer-supplied className instead of overwriting it", () => {
    const { container } = render(<Card className="custom">Content</Card>);
    expect(container.firstChild).toHaveClass("card", "custom");
  });

  it("passes through extra props to the root element", () => {
    render(
      <Card data-testid="pricing-card" aria-label="Pro plan">
        Content
      </Card>,
    );
    expect(screen.getByTestId("pricing-card")).toHaveAttribute(
      "aria-label",
      "Pro plan",
    );
  });
});
