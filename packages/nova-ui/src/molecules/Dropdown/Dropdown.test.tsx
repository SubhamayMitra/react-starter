import React, { useState } from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import Dropdown from "./Dropdown";
import type { DropdownOption } from "./Dropdown";

const options: DropdownOption[] = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "cherry", label: "Cherry", disabled: true },
  { value: "date", label: "Date" },
];

describe("Dropdown", () => {
  it("renders the placeholder when nothing is selected", () => {
    render(<Dropdown options={options} placeholder="Choose one" />);
    expect(screen.getByText("Choose one")).toBeInTheDocument();
  });

  it("renders the label and associates it with the trigger", () => {
    render(<Dropdown options={options} label="Fruit" />);
    expect(screen.getByRole("button", { name: /fruit/i })).toBeInTheDocument();
  });

  it("does not render the listbox until opened", () => {
    render(<Dropdown options={options} />);
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("opens the listbox and lists all options on trigger click", async () => {
    const user = userEvent.setup();
    render(<Dropdown options={options} />);
    await user.click(screen.getByRole("button"));
    expect(screen.getByRole("listbox")).toBeInTheDocument();
    expect(screen.getAllByRole("option")).toHaveLength(options.length);
  });

  it("marks the trigger as expanded while the listbox is open", async () => {
    const user = userEvent.setup();
    render(<Dropdown options={options} />);
    const trigger = screen.getByRole("button");
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    await user.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
  });

  it("selects an option on click, closes the listbox, and calls onChange", async () => {
    const handleChange = jest.fn();
    const user = userEvent.setup();
    render(<Dropdown options={options} onChange={handleChange} />);
    await user.click(screen.getByRole("button"));
    await user.click(screen.getByRole("option", { name: "Banana" }));
    expect(handleChange).toHaveBeenCalledWith("banana");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    expect(screen.getByText("Banana")).toBeInTheDocument();
  });

  it("does not select a disabled option on click", async () => {
    const handleChange = jest.fn();
    const user = userEvent.setup();
    render(<Dropdown options={options} onChange={handleChange} />);
    await user.click(screen.getByRole("button"));
    await user.click(screen.getByRole("option", { name: "Cherry" }));
    expect(handleChange).not.toHaveBeenCalled();
    expect(screen.getByRole("listbox")).toBeInTheDocument();
  });

  it("marks the selected option with aria-selected", async () => {
    const user = userEvent.setup();
    render(<Dropdown options={options} defaultValue="apple" />);
    await user.click(screen.getByRole("button"));
    expect(screen.getByRole("option", { name: "Apple" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(screen.getByRole("option", { name: "Banana" })).toHaveAttribute(
      "aria-selected",
      "false",
    );
  });

  it("stays uncontrolled and updates its own display when no value prop is given", async () => {
    const user = userEvent.setup();
    render(<Dropdown options={options} />);
    await user.click(screen.getByRole("button"));
    await user.click(screen.getByRole("option", { name: "Date" }));
    expect(screen.getByText("Date")).toBeInTheDocument();
  });

  it("stays controlled by the value prop and ignores its own selection until the prop changes", async () => {
    const handleChange = jest.fn();
    const user = userEvent.setup();
    render(
      <Dropdown options={options} value="apple" onChange={handleChange} />,
    );
    await user.click(screen.getByRole("button"));
    await user.click(screen.getByRole("option", { name: "Banana" }));
    expect(handleChange).toHaveBeenCalledWith("banana");
    expect(screen.getByText("Apple")).toBeInTheDocument();
  });

  it("closes on Escape", async () => {
    const user = userEvent.setup();
    render(<Dropdown options={options} />);
    await user.click(screen.getByRole("button"));
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("closes on an outside click but not on a trigger or listbox click", async () => {
    const user = userEvent.setup();
    render(
      <>
        <div data-testid="outside">Outside</div>
        <Dropdown options={options} />
      </>,
    );
    await user.click(screen.getByRole("button"));
    fireEvent.mouseDown(screen.getByRole("listbox"));
    expect(screen.getByRole("listbox")).toBeInTheDocument();

    fireEvent.mouseDown(screen.getByTestId("outside"));
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("closes when the trigger is clicked again while open", async () => {
    const user = userEvent.setup();
    render(<Dropdown options={options} />);
    const trigger = screen.getByRole("button");
    await user.click(trigger);
    expect(screen.getByRole("listbox")).toBeInTheDocument();
    await user.click(trigger);
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("opens on ArrowDown from the trigger and focuses an option", () => {
    render(<Dropdown options={options} />);
    const trigger = screen.getByRole("button");
    trigger.focus();
    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    expect(screen.getByRole("option", { name: "Apple" })).toHaveFocus();
  });

  it("opens on ArrowUp from the trigger and focuses the last selectable option", () => {
    render(<Dropdown options={options} />);
    const trigger = screen.getByRole("button");
    trigger.focus();
    fireEvent.keyDown(trigger, { key: "ArrowUp" });
    expect(screen.getByRole("option", { name: "Date" })).toHaveFocus();
  });

  it("jumps to the first and last selectable option with Home and End", () => {
    render(<Dropdown options={options} />);
    const trigger = screen.getByRole("button");
    trigger.focus();
    fireEvent.keyDown(trigger, { key: "ArrowDown" });

    const listbox = screen.getByRole("listbox");
    fireEvent.keyDown(listbox, { key: "End" });
    expect(screen.getByRole("option", { name: "Date" })).toHaveFocus();

    fireEvent.keyDown(listbox, { key: "Home" });
    expect(screen.getByRole("option", { name: "Apple" })).toHaveFocus();
  });

  it("closes the listbox on Tab", () => {
    render(<Dropdown options={options} />);
    const trigger = screen.getByRole("button");
    trigger.focus();
    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    fireEvent.keyDown(screen.getByRole("listbox"), { key: "Tab" });
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("moves the active option with ArrowDown/ArrowUp, skipping disabled options", () => {
    render(<Dropdown options={options} />);
    const trigger = screen.getByRole("button");
    trigger.focus();
    fireEvent.keyDown(trigger, { key: "ArrowDown" });

    const listbox = screen.getByRole("listbox");
    fireEvent.keyDown(listbox, { key: "ArrowDown" });
    expect(screen.getByRole("option", { name: "Banana" })).toHaveFocus();

    fireEvent.keyDown(listbox, { key: "ArrowDown" });
    expect(screen.getByRole("option", { name: "Date" })).toHaveFocus();

    fireEvent.keyDown(listbox, { key: "ArrowUp" });
    expect(screen.getByRole("option", { name: "Banana" })).toHaveFocus();
  });

  it("selects the focused option on Enter", () => {
    const handleChange = jest.fn();
    render(<Dropdown options={options} onChange={handleChange} />);
    const trigger = screen.getByRole("button");
    trigger.focus();
    fireEvent.keyDown(trigger, { key: "ArrowDown" });

    const listbox = screen.getByRole("listbox");
    fireEvent.keyDown(listbox, { key: "ArrowDown" });
    fireEvent.keyDown(listbox, { key: "Enter" });

    expect(handleChange).toHaveBeenCalledWith("banana");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("restores focus to the trigger on close", () => {
    render(<Dropdown options={options} />);
    const trigger = screen.getByRole("button");
    trigger.focus();
    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    fireEvent.keyDown(document, { key: "Escape" });
    expect(trigger).toHaveFocus();
  });

  it("ignores unhandled keys on the trigger and the listbox", () => {
    render(<Dropdown options={options} />);
    const trigger = screen.getByRole("button");
    trigger.focus();
    fireEvent.keyDown(trigger, { key: "a" });
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();

    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    fireEvent.keyDown(screen.getByRole("listbox"), { key: "a" });
    expect(screen.getByRole("listbox")).toBeInTheDocument();
  });

  it("does nothing on arrow/Home/End navigation when there are no selectable options", () => {
    const emptyOptions: DropdownOption[] = [
      { value: "only", label: "Only", disabled: true },
    ];
    render(<Dropdown options={emptyOptions} />);
    const trigger = screen.getByRole("button");
    trigger.focus();
    fireEvent.keyDown(trigger, { key: "ArrowDown" });

    const listbox = screen.getByRole("listbox");
    fireEvent.keyDown(listbox, { key: "ArrowDown" });
    fireEvent.keyDown(listbox, { key: "Home" });
    expect(screen.getByRole("listbox")).toBeInTheDocument();
  });

  it("disables the trigger when disabled is true", () => {
    render(<Dropdown options={options} disabled />);
    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("renders an error message described by the trigger", () => {
    render(<Dropdown options={options} error="A selection is required" />);
    const message = screen.getByText("A selection is required");
    expect(message).toBeInTheDocument();
    expect(screen.getByRole("button")).toHaveAttribute(
      "aria-describedby",
      message.id,
    );
  });

  it("merges a consumer-supplied className onto the field wrapper", () => {
    const { container } = render(
      <Dropdown options={options} className="custom" />,
    );
    expect(container.firstChild).toHaveClass("field", "custom");
  });

  it("supports a fully controlled parent that owns the selected value", async () => {
    const user = userEvent.setup();
    const Wrapper = () => {
      const [value, setValue] = useState<string | null>(null);
      return <Dropdown options={options} value={value} onChange={setValue} />;
    };
    render(<Wrapper />);
    await user.click(screen.getByRole("button"));
    await user.click(screen.getByRole("option", { name: "Apple" }));
    expect(screen.getByText("Apple")).toBeInTheDocument();
  });
});
