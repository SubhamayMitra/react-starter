import React, { useRef, useState } from "react";
import { render, screen, fireEvent } from "@testing-library/react";

import Popover from "./Popover";

type HarnessProps = Omit<React.ComponentProps<typeof Popover>, "anchorRef">;

const PopoverHarness: React.FC<HarnessProps> = (props) => {
  const anchorRef = useRef<HTMLButtonElement>(null);
  return (
    <>
      <button ref={anchorRef} type="button">
        Anchor
      </button>
      <div data-testid="outside">Outside</div>
      <Popover anchorRef={anchorRef} {...props} />
    </>
  );
};

const mockAnchorRect = (rect: Partial<DOMRect>) => {
  jest.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({
    top: 100,
    bottom: 130,
    left: 40,
    right: 90,
    width: 50,
    height: 30,
    x: 40,
    y: 100,
    toJSON: () => {},
    ...rect,
  } as DOMRect);
};

describe("Popover", () => {
  it("renders nothing when closed", () => {
    render(
      <PopoverHarness isOpen={false} onClose={jest.fn()}>
        Content
      </PopoverHarness>,
    );
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("renders the panel with a dialog role when open", () => {
    render(
      <PopoverHarness isOpen onClose={jest.fn()} title="Options">
        Popover content
      </PopoverHarness>,
    );
    expect(screen.getByRole("dialog", { name: "Options" })).toBeInTheDocument();
    expect(screen.getByText("Popover content")).toBeInTheDocument();
  });

  it("does not mark the panel as aria-modal", () => {
    render(
      <PopoverHarness isOpen onClose={jest.fn()}>
        Content
      </PopoverHarness>,
    );
    expect(screen.getByRole("dialog")).not.toHaveAttribute("aria-modal");
  });

  it("calls onClose when Escape is pressed", () => {
    const handleClose = jest.fn();
    render(
      <PopoverHarness isOpen onClose={handleClose}>
        Content
      </PopoverHarness>,
    );
    fireEvent.keyDown(document, { key: "Escape" });
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it("ignores key presses other than Escape", () => {
    const handleClose = jest.fn();
    render(
      <PopoverHarness isOpen onClose={handleClose}>
        Content
      </PopoverHarness>,
    );
    fireEvent.keyDown(document, { key: "Enter" });
    expect(handleClose).not.toHaveBeenCalled();
  });

  it("does not call onClose on Escape when closeOnEscape is false", () => {
    const handleClose = jest.fn();
    render(
      <PopoverHarness isOpen onClose={handleClose} closeOnEscape={false}>
        Content
      </PopoverHarness>,
    );
    fireEvent.keyDown(document, { key: "Escape" });
    expect(handleClose).not.toHaveBeenCalled();
  });

  it("focuses the first focusable element in the panel on open", () => {
    render(
      <PopoverHarness isOpen onClose={jest.fn()}>
        <button type="button">Confirm action</button>
      </PopoverHarness>,
    );
    expect(screen.getByText("Confirm action")).toHaveFocus();
  });

  it("falls back to focusing the panel when there is no focusable content", () => {
    render(
      <PopoverHarness isOpen onClose={jest.fn()}>
        Just text
      </PopoverHarness>,
    );
    expect(screen.getByRole("dialog")).toHaveFocus();
  });

  it("restores focus to the previously focused element on close", () => {
    const Wrapper = () => {
      const [isOpen, setIsOpen] = useState(false);
      const anchorRef = useRef<HTMLButtonElement>(null);
      return (
        <>
          <button ref={anchorRef} type="button" onClick={() => setIsOpen(true)}>
            Open
          </button>
          <Popover
            isOpen={isOpen}
            onClose={() => setIsOpen(false)}
            anchorRef={anchorRef}
          >
            <button type="button" onClick={() => setIsOpen(false)}>
              Close
            </button>
          </Popover>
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

  it("positions the panel relative to the anchor", () => {
    mockAnchorRect({});
    render(
      <PopoverHarness isOpen onClose={jest.fn()}>
        Popover content
      </PopoverHarness>,
    );
    const panel = screen.getByRole("dialog");
    expect(panel.style.top).toBe("138px");
    expect(panel.style.left).toBe("65px");
  });

  it.each([
    ["top", { top: "92px", left: "65px" }],
    ["left", { top: "115px", left: "32px" }],
    ["right", { top: "115px", left: "98px" }],
  ] as const)("positions the panel for placement=%s", (placement, expected) => {
    mockAnchorRect({});
    render(
      <PopoverHarness isOpen onClose={jest.fn()} placement={placement}>
        Popover content
      </PopoverHarness>,
    );
    const panel = screen.getByRole("dialog");
    expect(panel.style.top).toBe(expected.top);
    expect(panel.style.left).toBe(expected.left);
  });

  it("closes on an outside click but not on an anchor or panel click", () => {
    const Wrapper = () => {
      const [isOpen, setIsOpen] = useState(true);
      const anchorRef = useRef<HTMLButtonElement>(null);
      return (
        <>
          <button ref={anchorRef} type="button">
            Anchor
          </button>
          <div data-testid="outside">Outside</div>
          <Popover
            isOpen={isOpen}
            onClose={() => setIsOpen(false)}
            anchorRef={anchorRef}
          >
            Popover content
          </Popover>
        </>
      );
    };
    render(<Wrapper />);

    fireEvent.mouseDown(screen.getByText("Popover content"));
    expect(screen.getByRole("dialog")).toBeInTheDocument();

    fireEvent.mouseDown(screen.getByText("Anchor"));
    expect(screen.getByRole("dialog")).toBeInTheDocument();

    fireEvent.mouseDown(screen.getByTestId("outside"));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("does not close on an outside click when closeOnOutsideClick is false", () => {
    render(
      <PopoverHarness isOpen onClose={jest.fn()} closeOnOutsideClick={false}>
        Popover content
      </PopoverHarness>,
    );
    fireEvent.mouseDown(screen.getByTestId("outside"));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("merges a consumer-supplied className onto the panel", () => {
    render(
      <PopoverHarness isOpen onClose={jest.fn()} className="custom">
        Content
      </PopoverHarness>,
    );
    expect(screen.getByRole("dialog")).toHaveClass("panel", "custom");
  });
});
