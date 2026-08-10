import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import Accordion from "./Accordion";

const items = [
  { id: "a", title: "Section A", content: "Content A" },
  { id: "b", title: "Section B", content: "Content B" },
  { id: "c", title: "Section C", content: "Content C", disabled: true },
];

describe("Accordion", () => {
  it("renders every item title", () => {
    render(<Accordion items={items} />);
    expect(screen.getByText("Section A")).toBeInTheDocument();
    expect(screen.getByText("Section B")).toBeInTheDocument();
    expect(screen.getByText("Section C")).toBeInTheDocument();
  });

  it("keeps every panel closed by default", () => {
    render(<Accordion items={items} />);
    expect(screen.getByText("Content A")).not.toBeVisible();
    expect(screen.getByRole("button", { name: "Section A" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  });

  it("opens a panel when its trigger is clicked", async () => {
    const user = userEvent.setup();
    render(<Accordion items={items} />);
    await user.click(screen.getByRole("button", { name: "Section A" }));
    expect(screen.getByText("Content A")).toBeVisible();
    expect(screen.getByRole("button", { name: "Section A" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
  });

  it("closes an open panel when its trigger is clicked again", async () => {
    const user = userEvent.setup();
    render(<Accordion items={items} defaultOpenIds={["a"]} />);
    expect(screen.getByText("Content A")).toBeVisible();
    await user.click(screen.getByRole("button", { name: "Section A" }));
    expect(screen.getByText("Content A")).not.toBeVisible();
  });

  it("closes the previously open panel when a new one opens by default", async () => {
    const user = userEvent.setup();
    render(<Accordion items={items} />);
    await user.click(screen.getByRole("button", { name: "Section A" }));
    await user.click(screen.getByRole("button", { name: "Section B" }));
    expect(screen.getByText("Content A")).not.toBeVisible();
    expect(screen.getByText("Content B")).toBeVisible();
  });

  it("allows multiple open panels when allowMultiple is set", async () => {
    const user = userEvent.setup();
    render(<Accordion items={items} allowMultiple />);
    await user.click(screen.getByRole("button", { name: "Section A" }));
    await user.click(screen.getByRole("button", { name: "Section B" }));
    expect(screen.getByText("Content A")).toBeVisible();
    expect(screen.getByText("Content B")).toBeVisible();
  });

  it("respects defaultOpenIds", () => {
    render(<Accordion items={items} defaultOpenIds={["b"]} />);
    expect(screen.getByText("Content B")).toBeVisible();
    expect(screen.getByText("Content A")).not.toBeVisible();
  });

  it("does not toggle a disabled item", () => {
    render(<Accordion items={items} />);
    const trigger = screen.getByRole("button", { name: "Section C" });
    expect(trigger).toBeDisabled();
    fireEvent.click(trigger);
    expect(screen.getByText("Content C")).not.toBeVisible();
  });

  it("links each trigger to its panel via aria-controls / aria-labelledby", () => {
    render(<Accordion items={items} />);
    const trigger = screen.getByRole("button", { name: "Section A" });
    const panelId = trigger.getAttribute("aria-controls");
    expect(panelId).toBeTruthy();
    expect(document.getElementById(panelId as string)).toHaveAttribute(
      "aria-labelledby",
      trigger.id,
    );
  });

  it("merges a consumer-supplied className instead of overwriting it", () => {
    const { container } = render(
      <Accordion items={items} className="custom" />,
    );
    expect(container.firstChild).toHaveClass("accordion", "custom");
  });
});
