import React from "react";
import { render, screen, fireEvent, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import Tooltip from "./Tooltip";

describe("Tooltip", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("does not render the tooltip initially", () => {
    render(
      <Tooltip content="More info">
        <button type="button">Trigger</button>
      </Tooltip>,
    );
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  });

  it("shows the tooltip after the delay on mouse enter", () => {
    render(
      <Tooltip content="More info" delay={300}>
        <button type="button">Trigger</button>
      </Tooltip>,
    );
    fireEvent.mouseEnter(screen.getByText("Trigger"));
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();

    act(() => jest.advanceTimersByTime(300));
    expect(screen.getByRole("tooltip")).toHaveTextContent("More info");
  });

  it("cancels showing if the pointer leaves before the delay elapses", () => {
    render(
      <Tooltip content="More info" delay={300}>
        <button type="button">Trigger</button>
      </Tooltip>,
    );
    const trigger = screen.getByText("Trigger");
    fireEvent.mouseEnter(trigger);
    fireEvent.mouseLeave(trigger);

    act(() => jest.advanceTimersByTime(300));
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  });

  it("hides the tooltip on mouse leave", () => {
    render(
      <Tooltip content="More info" delay={0}>
        <button type="button">Trigger</button>
      </Tooltip>,
    );
    const trigger = screen.getByText("Trigger");
    fireEvent.mouseEnter(trigger);
    act(() => jest.advanceTimersByTime(0));
    expect(screen.getByRole("tooltip")).toBeInTheDocument();

    fireEvent.mouseLeave(trigger);
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  });

  it("shows the tooltip on focus and hides it on blur", () => {
    render(
      <Tooltip content="More info" delay={0}>
        <button type="button">Trigger</button>
      </Tooltip>,
    );
    const trigger = screen.getByText("Trigger");
    fireEvent.focus(trigger);
    act(() => jest.advanceTimersByTime(0));
    expect(screen.getByRole("tooltip")).toBeInTheDocument();

    fireEvent.blur(trigger);
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  });

  it("hides the tooltip when Escape is pressed", () => {
    render(
      <Tooltip content="More info" delay={0}>
        <button type="button">Trigger</button>
      </Tooltip>,
    );
    fireEvent.mouseEnter(screen.getByText("Trigger"));
    act(() => jest.advanceTimersByTime(0));
    expect(screen.getByRole("tooltip")).toBeInTheDocument();

    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  });

  it("does not show the tooltip when disabled", () => {
    render(
      <Tooltip content="More info" delay={0} disabled>
        <button type="button">Trigger</button>
      </Tooltip>,
    );
    fireEvent.mouseEnter(screen.getByText("Trigger"));
    act(() => jest.advanceTimersByTime(0));
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  });

  it("does not show the tooltip when content is empty", () => {
    render(
      <Tooltip content="" delay={0}>
        <button type="button">Trigger</button>
      </Tooltip>,
    );
    fireEvent.mouseEnter(screen.getByText("Trigger"));
    act(() => jest.advanceTimersByTime(0));
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  });

  it("links the trigger to the tooltip via aria-describedby only while visible", () => {
    render(
      <Tooltip content="More info" delay={0} id="hint">
        <button type="button">Trigger</button>
      </Tooltip>,
    );
    const trigger = screen.getByText("Trigger");
    expect(trigger).not.toHaveAttribute("aria-describedby");

    fireEvent.mouseEnter(trigger);
    act(() => jest.advanceTimersByTime(0));
    expect(trigger).toHaveAttribute("aria-describedby", "hint");
    expect(screen.getByRole("tooltip")).toHaveAttribute("id", "hint");

    fireEvent.mouseLeave(trigger);
    expect(trigger).not.toHaveAttribute("aria-describedby");
  });

  it("preserves an existing aria-describedby on the trigger while hidden", () => {
    render(
      <Tooltip content="More info" delay={0}>
        <button type="button" aria-describedby="existing-hint">
          Trigger
        </button>
      </Tooltip>,
    );
    expect(screen.getByText("Trigger")).toHaveAttribute(
      "aria-describedby",
      "existing-hint",
    );
  });

  it("applies the matching class for a non-default placement", () => {
    render(
      <Tooltip content="More info" delay={0} placement="right">
        <button type="button">Trigger</button>
      </Tooltip>,
    );
    fireEvent.mouseEnter(screen.getByText("Trigger"));
    act(() => jest.advanceTimersByTime(0));
    expect(screen.getByRole("tooltip")).toHaveClass("tooltip", "right");
  });

  it.each(["top", "bottom", "left", "right"] as const)(
    "positions the tooltip for placement=%s",
    (placement) => {
      jest
        .spyOn(HTMLElement.prototype, "getBoundingClientRect")
        .mockReturnValue({
          top: 100,
          bottom: 130,
          left: 40,
          right: 90,
          width: 50,
          height: 30,
          x: 40,
          y: 100,
          toJSON: () => {},
        } as DOMRect);
      render(
        <Tooltip content="More info" delay={0} placement={placement}>
          <button type="button">Trigger</button>
        </Tooltip>,
      );
      fireEvent.mouseEnter(screen.getByText("Trigger"));
      act(() => jest.advanceTimersByTime(0));
      const tooltip = screen.getByRole("tooltip");
      expect(tooltip.style.top).not.toBe("");
      expect(tooltip.style.left).not.toBe("");
    },
  );

  it("merges a consumer-supplied className onto the tooltip", () => {
    render(
      <Tooltip content="More info" delay={0} className="custom">
        <button type="button">Trigger</button>
      </Tooltip>,
    );
    fireEvent.mouseEnter(screen.getByText("Trigger"));
    act(() => jest.advanceTimersByTime(0));
    expect(screen.getByRole("tooltip")).toHaveClass("tooltip", "custom");
  });

  it("supports pointer interaction end-to-end with real timers", async () => {
    jest.useRealTimers();
    const user = userEvent.setup({ delay: null });
    render(
      <Tooltip content="More info" delay={0}>
        <button type="button">Trigger</button>
      </Tooltip>,
    );
    await user.hover(screen.getByText("Trigger"));
    expect(await screen.findByRole("tooltip")).toHaveTextContent("More info");
    await user.unhover(screen.getByText("Trigger"));
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  });
});
