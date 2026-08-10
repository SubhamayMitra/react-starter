import React, { useState } from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import Modal from "./Modal";

describe("Modal", () => {
  afterEach(() => {
    document.body.style.overflow = "";
  });

  it("renders nothing when closed", () => {
    render(
      <Modal isOpen={false} onClose={jest.fn()}>
        Content
      </Modal>,
    );
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("renders the panel with a dialog role when open", () => {
    render(
      <Modal isOpen onClose={jest.fn()} title="Confirm">
        Content
      </Modal>,
    );
    expect(screen.getByRole("dialog", { name: "Confirm" })).toBeInTheDocument();
    expect(screen.getByText("Content")).toBeInTheDocument();
  });

  it("marks the panel as aria-modal", () => {
    render(
      <Modal isOpen onClose={jest.fn()} title="Confirm">
        Content
      </Modal>,
    );
    expect(screen.getByRole("dialog")).toHaveAttribute("aria-modal", "true");
  });

  it("calls onClose when the overlay is clicked", async () => {
    const user = userEvent.setup();
    const handleClose = jest.fn();
    render(
      <Modal isOpen onClose={handleClose} title="Confirm">
        Content
      </Modal>,
    );
    await user.click(screen.getByRole("dialog").parentElement as HTMLElement);
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it("does not call onClose when clicking inside the panel", async () => {
    const user = userEvent.setup();
    const handleClose = jest.fn();
    render(
      <Modal isOpen onClose={handleClose} title="Confirm">
        Content
      </Modal>,
    );
    await user.click(screen.getByText("Content"));
    expect(handleClose).not.toHaveBeenCalled();
  });

  it("does not call onClose on overlay click when closeOnOverlayClick is false", async () => {
    const user = userEvent.setup();
    const handleClose = jest.fn();
    render(
      <Modal
        isOpen
        onClose={handleClose}
        title="Confirm"
        closeOnOverlayClick={false}
      >
        Content
      </Modal>,
    );
    await user.click(screen.getByRole("dialog").parentElement as HTMLElement);
    expect(handleClose).not.toHaveBeenCalled();
  });

  it("calls onClose when Escape is pressed", () => {
    const handleClose = jest.fn();
    render(
      <Modal isOpen onClose={handleClose} title="Confirm">
        Content
      </Modal>,
    );
    fireEvent.keyDown(document, { key: "Escape" });
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it("ignores key presses other than Escape", () => {
    const handleClose = jest.fn();
    render(
      <Modal isOpen onClose={handleClose} title="Confirm">
        Content
      </Modal>,
    );
    fireEvent.keyDown(document, { key: "Enter" });
    expect(handleClose).not.toHaveBeenCalled();
  });

  it("does not call onClose on Escape when closeOnEscape is false", () => {
    const handleClose = jest.fn();
    render(
      <Modal isOpen onClose={handleClose} title="Confirm" closeOnEscape={false}>
        Content
      </Modal>,
    );
    fireEvent.keyDown(document, { key: "Escape" });
    expect(handleClose).not.toHaveBeenCalled();
  });

  it("locks body scroll while open and restores it on close", () => {
    const { rerender } = render(
      <Modal isOpen onClose={jest.fn()} title="Confirm">
        Content
      </Modal>,
    );
    expect(document.body.style.overflow).toBe("hidden");
    rerender(
      <Modal isOpen={false} onClose={jest.fn()} title="Confirm">
        Content
      </Modal>,
    );
    expect(document.body.style.overflow).toBe("");
  });

  it("focuses the first focusable element in the panel on open", () => {
    render(
      <Modal isOpen onClose={jest.fn()} title="Confirm">
        <button type="button">Confirm action</button>
      </Modal>,
    );
    expect(screen.getByText("Confirm action")).toHaveFocus();
  });

  it("falls back to focusing the panel when there is no focusable content", () => {
    render(
      <Modal isOpen onClose={jest.fn()} title="Confirm">
        Just text
      </Modal>,
    );
    expect(screen.getByRole("dialog")).toHaveFocus();
  });

  it("restores focus to the previously focused element on close", () => {
    const Wrapper = () => {
      const [isOpen, setIsOpen] = useState(false);
      return (
        <>
          <button type="button" onClick={() => setIsOpen(true)}>
            Open
          </button>
          <Modal
            isOpen={isOpen}
            onClose={() => setIsOpen(false)}
            title="Confirm"
          >
            <button type="button" onClick={() => setIsOpen(false)}>
              Close
            </button>
          </Modal>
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

  it("merges a consumer-supplied className onto the panel", () => {
    render(
      <Modal isOpen onClose={jest.fn()} title="Confirm" className="custom">
        Content
      </Modal>,
    );
    expect(screen.getByRole("dialog")).toHaveClass("panel", "custom");
  });
});
