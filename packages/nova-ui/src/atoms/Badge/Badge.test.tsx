import React from "react";
import { render, screen } from "@testing-library/react";

import Badge from "./Badge";

describe("Badge", () => {
  describe("standalone (no children)", () => {
    it("renders its content", () => {
      render(<Badge content="New" />);
      expect(screen.getByText("New")).toBeInTheDocument();
    });

    it("renders nothing when there is no content and it's not a dot", () => {
      const { container } = render(<Badge />);
      expect(container).toBeEmptyDOMElement();
    });

    it("renders nothing when invisible is true", () => {
      const { container } = render(<Badge content="New" invisible />);
      expect(container).toBeEmptyDOMElement();
    });

    it("renders a dot with no visible content", () => {
      const { container } = render(<Badge dot content="New" />);
      expect(container.querySelector(".dot")).toBeInTheDocument();
      expect(screen.queryByText("New")).not.toBeInTheDocument();
    });

    it("renders a zero count", () => {
      render(<Badge content={0} />);
      expect(screen.getByText("0")).toBeInTheDocument();
    });

    it("caps numeric content at max", () => {
      render(<Badge content={128} max={99} />);
      expect(screen.getByText("99+")).toBeInTheDocument();
    });

    it("does not cap content at or under max", () => {
      render(<Badge content={99} max={99} />);
      expect(screen.getByText("99")).toBeInTheDocument();
    });

    it("does not cap non-numeric content", () => {
      render(<Badge content="New" max={99} />);
      expect(screen.getByText("New")).toBeInTheDocument();
    });

    it("defaults to the default variant without an extra variant class", () => {
      render(<Badge content="1" />);
      expect(screen.getByText("1")).toHaveClass("badge");
      expect(screen.getByText("1")).not.toHaveClass(
        "primary",
        "secondary",
        "success",
        "danger",
        "warning",
      );
    });

    it("applies the matching class for a non-default variant", () => {
      render(<Badge content="1" variant="danger" />);
      expect(screen.getByText("1")).toHaveClass("badge", "danger");
    });

    it("applies the matching class for a non-default size", () => {
      render(<Badge content="1" size="lg" />);
      expect(screen.getByText("1")).toHaveClass("lg");
    });

    it("merges a consumer-supplied className instead of overwriting it", () => {
      render(<Badge content="1" className="custom" />);
      expect(screen.getByText("1")).toHaveClass("badge", "custom");
    });

    it("passes through extra props to the badge element", () => {
      render(<Badge content="1" aria-label="Unread count" />);
      expect(screen.getByLabelText("Unread count")).toBeInTheDocument();
    });
  });

  describe("anchored (with children)", () => {
    it("renders the children alongside the badge", () => {
      render(
        <Badge content={3}>
          <button type="button">Inbox</button>
        </Badge>,
      );
      expect(screen.getByRole("button", { name: "Inbox" })).toBeInTheDocument();
      expect(screen.getByText("3")).toBeInTheDocument();
    });

    it("renders the children even when the badge is not visible", () => {
      render(
        <Badge invisible>
          <button type="button">Inbox</button>
        </Badge>,
      );
      expect(screen.getByRole("button", { name: "Inbox" })).toBeInTheDocument();
      expect(document.querySelector(".overlay")).not.toBeInTheDocument();
    });

    it("defaults to the top-right placement without an extra placement class", () => {
      render(
        <Badge content={3}>
          <span>Inbox</span>
        </Badge>,
      );
      expect(screen.getByText("3")).toHaveClass("overlay", "top-right");
    });

    it("applies the matching class for a non-default placement", () => {
      render(
        <Badge content={3} placement="bottom-left">
          <span>Inbox</span>
        </Badge>,
      );
      expect(screen.getByText("3")).toHaveClass("overlay", "bottom-left");
    });

    it("merges a consumer-supplied className onto the wrapper", () => {
      const { container } = render(
        <Badge content={3} className="custom">
          <span>Inbox</span>
        </Badge>,
      );
      expect(container.firstChild).toHaveClass("wrapper", "custom");
    });

    it("applies the matching variant, size, and dot classes to the overlay badge", () => {
      render(
        <Badge dot variant="success" size="lg">
          <span>Inbox</span>
        </Badge>,
      );
      expect(document.querySelector(".overlay")).toHaveClass(
        "success",
        "lg",
        "dot",
      );
    });
  });
});
