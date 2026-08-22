import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import Alert from "./Alert";

describe("Alert", () => {
  it("renders the message with an alert role", () => {
    render(<Alert>Something happened.</Alert>);
    expect(screen.getByRole("alert")).toHaveTextContent("Something happened.");
  });

  it("renders an optional title above the message", () => {
    render(<Alert title="Heads up">Something happened.</Alert>);
    expect(screen.getByText("Heads up")).toBeInTheDocument();
    expect(screen.getByText("Something happened.")).toBeInTheDocument();
  });

  it("defaults to the info variant without an extra variant class", () => {
    render(<Alert>Message</Alert>);
    expect(screen.getByRole("alert")).toHaveClass("alert", "info");
  });

  it("applies the matching class for a non-default variant", () => {
    render(<Alert variant="danger">Message</Alert>);
    expect(screen.getByRole("alert")).toHaveClass("alert", "danger");
  });

  it("merges a consumer-supplied className instead of overwriting it", () => {
    render(<Alert className="custom">Message</Alert>);
    expect(screen.getByRole("alert")).toHaveClass("alert", "custom");
  });

  describe("icon", () => {
    it("renders a default icon hidden from assistive tech", () => {
      const { container } = render(<Alert>Message</Alert>);
      const icon = container.querySelector("svg");
      expect(icon).toBeInTheDocument();
      expect(icon?.parentElement).toHaveAttribute("aria-hidden", "true");
    });

    it("renders a custom icon when provided", () => {
      render(<Alert icon={<span data-testid="custom-icon" />}>Message</Alert>);
      expect(screen.getByTestId("custom-icon")).toBeInTheDocument();
    });

    it("renders no icon when icon is false", () => {
      const { container } = render(<Alert icon={false}>Message</Alert>);
      expect(container.querySelector("svg")).not.toBeInTheDocument();
    });
  });

  describe("dismiss", () => {
    it("does not render a close button by default", () => {
      render(<Alert>Message</Alert>);
      expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });

    it("renders a close button that calls onClose when clicked", async () => {
      const user = userEvent.setup();
      const handleClose = jest.fn();
      render(<Alert onClose={handleClose}>Message</Alert>);
      await user.click(screen.getByRole("button", { name: "Dismiss" }));
      expect(handleClose).toHaveBeenCalledTimes(1);
    });

    it("uses closeLabel as the accessible name when provided", () => {
      render(
        <Alert onClose={jest.fn()} closeLabel="Close alert">
          Message
        </Alert>,
      );
      expect(
        screen.getByRole("button", { name: "Close alert" }),
      ).toBeInTheDocument();
    });
  });
});
