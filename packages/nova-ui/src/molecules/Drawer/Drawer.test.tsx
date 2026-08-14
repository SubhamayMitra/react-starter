import React, { useState } from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import Drawer from "./Drawer";

describe("Drawer", () => {
  afterEach(() => {
    document.body.style.overflow = "";
  });

  it("renders nothing when closed", () => {
    render(
      <Drawer isOpen={false} onClose={jest.fn()}>
        Content
      </Drawer>,
    );
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("renders the panel with a dialog role when open", () => {
    render(
      <Drawer isOpen onClose={jest.fn()} title="Menu">
        Content
      </Drawer>,
    );
    expect(screen.getByRole("dialog", { name: "Menu" })).toBeInTheDocument();
    expect(screen.getByText("Content")).toBeInTheDocument();
  });

  it("marks the panel as aria-modal", () => {
    render(
      <Drawer isOpen onClose={jest.fn()} title="Menu">
        Content
      </Drawer>,
    );
    expect(screen.getByRole("dialog")).toHaveAttribute("aria-modal", "true");
  });

  it("slides in from the left by default", () => {
    render(
      <Drawer isOpen onClose={jest.fn()} title="Menu">
        Content
      </Drawer>,
    );
    expect(screen.getByRole("dialog")).toHaveClass("left");
  });

  it("slides in from the right when side is 'right'", () => {
    render(
      <Drawer isOpen onClose={jest.fn()} title="Menu" side="right">
        Content
      </Drawer>,
    );
    expect(screen.getByRole("dialog")).toHaveClass("right");
  });

  it("calls onClose when the overlay is clicked", async () => {
    const user = userEvent.setup();
    const handleClose = jest.fn();
    render(
      <Drawer isOpen onClose={handleClose} title="Menu">
        Content
      </Drawer>,
    );
    await user.click(screen.getByRole("dialog").parentElement as HTMLElement);
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it("does not call onClose when clicking inside the panel", async () => {
    const user = userEvent.setup();
    const handleClose = jest.fn();
    render(
      <Drawer isOpen onClose={handleClose} title="Menu">
        Content
      </Drawer>,
    );
    await user.click(screen.getByText("Content"));
    expect(handleClose).not.toHaveBeenCalled();
  });

  it("does not call onClose on overlay click when closeOnOverlayClick is false", async () => {
    const user = userEvent.setup();
    const handleClose = jest.fn();
    render(
      <Drawer
        isOpen
        onClose={handleClose}
        title="Menu"
        closeOnOverlayClick={false}
      >
        Content
      </Drawer>,
    );
    await user.click(screen.getByRole("dialog").parentElement as HTMLElement);
    expect(handleClose).not.toHaveBeenCalled();
  });

  it("calls onClose when Escape is pressed", () => {
    const handleClose = jest.fn();
    render(
      <Drawer isOpen onClose={handleClose} title="Menu">
        Content
      </Drawer>,
    );
    fireEvent.keyDown(document, { key: "Escape" });
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it("does not call onClose on Escape when closeOnEscape is false", () => {
    const handleClose = jest.fn();
    render(
      <Drawer isOpen onClose={handleClose} title="Menu" closeOnEscape={false}>
        Content
      </Drawer>,
    );
    fireEvent.keyDown(document, { key: "Escape" });
    expect(handleClose).not.toHaveBeenCalled();
  });

  it("locks body scroll while open and restores it on close", () => {
    const { rerender } = render(
      <Drawer isOpen onClose={jest.fn()} title="Menu">
        Content
      </Drawer>,
    );
    expect(document.body.style.overflow).toBe("hidden");
    rerender(
      <Drawer isOpen={false} onClose={jest.fn()} title="Menu">
        Content
      </Drawer>,
    );
    expect(document.body.style.overflow).toBe("");
  });

  it("focuses the first focusable element in the panel on open", () => {
    render(
      <Drawer isOpen onClose={jest.fn()} title="Menu">
        <button type="button">First action</button>
      </Drawer>,
    );
    expect(screen.getByText("First action")).toHaveFocus();
  });

  it("restores focus to the previously focused element on close", () => {
    const Wrapper = () => {
      const [isOpen, setIsOpen] = useState(false);
      return (
        <>
          <button type="button" onClick={() => setIsOpen(true)}>
            Open
          </button>
          <Drawer isOpen={isOpen} onClose={() => setIsOpen(false)} title="Menu">
            <button type="button" onClick={() => setIsOpen(false)}>
              Close
            </button>
          </Drawer>
        </>
      );
    };
    render(<Wrapper />);
    const openButton = screen.getByText("Open");
    openButton.focus();
    fireEvent.click(openButton);
    expect(screen.getByText("Close")).toHaveFocus();
    fireEvent.click(screen.getByText("Close"));
    expect(openButton).toHaveFocus();
  });

  it("does not render a close button by default", () => {
    render(
      <Drawer isOpen onClose={jest.fn()} title="Menu">
        Content
      </Drawer>,
    );
    expect(
      screen.queryByRole("button", { name: "Close" }),
    ).not.toBeInTheDocument();
  });

  it("renders a close button that calls onClose when showCloseButton is true", async () => {
    const user = userEvent.setup();
    const handleClose = jest.fn();
    render(
      <Drawer isOpen onClose={handleClose} title="Menu" showCloseButton>
        Content
      </Drawer>,
    );
    await user.click(screen.getByRole("button", { name: "Close" }));
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it("renders the close button even without a title when showCloseButton is true", () => {
    render(
      <Drawer isOpen onClose={jest.fn()} showCloseButton>
        Content
      </Drawer>,
    );
    expect(screen.getByRole("button", { name: "Close" })).toBeInTheDocument();
  });

  it("merges a consumer-supplied className onto the panel", () => {
    render(
      <Drawer isOpen onClose={jest.fn()} title="Menu" className="custom">
        Content
      </Drawer>,
    );
    expect(screen.getByRole("dialog")).toHaveClass("panel", "custom");
  });
});
