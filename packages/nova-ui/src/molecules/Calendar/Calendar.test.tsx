import React, { useState } from "react";
import { render, screen, fireEvent, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import Calendar from "./Calendar";

// Fix "today" so the grid, labels, and selection assertions are deterministic.
const FIXED_TODAY = new Date(2024, 5, 15); // June 15, 2024 (Saturday)

beforeEach(() => {
  jest.useFakeTimers().setSystemTime(FIXED_TODAY);
});

afterEach(() => {
  jest.useRealTimers();
});

describe("Calendar", () => {
  it("renders the current month and year by default", () => {
    render(<Calendar />);
    expect(
      screen.getByRole("button", { name: /june 2024/i }),
    ).toBeInTheDocument();
  });

  it("marks today's date with aria-current", () => {
    render(<Calendar />);
    expect(screen.getByRole("gridcell", { name: "15" })).toHaveAttribute(
      "aria-current",
      "date",
    );
  });

  it("shows no selection by default", () => {
    render(<Calendar />);
    expect(
      screen.queryByRole("gridcell", { selected: true }),
    ).not.toBeInTheDocument();
  });

  it("selects a day on click, calling onChange with a normalized date", async () => {
    const handleChange = jest.fn();
    const user = userEvent.setup({ delay: null });
    render(<Calendar onChange={handleChange} />);
    await user.click(screen.getByRole("gridcell", { name: "20" }));
    expect(handleChange).toHaveBeenCalledWith(new Date(2024, 5, 20));
    expect(screen.getByRole("gridcell", { name: "20" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
  });

  it("stays uncontrolled and reflects its own selection when no value prop is given", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Calendar />);
    await user.click(screen.getByRole("gridcell", { name: "20" }));
    expect(screen.getByRole("gridcell", { name: "20" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
  });

  it("stays controlled by the value prop and ignores its own selection until the prop changes", async () => {
    const handleChange = jest.fn();
    const user = userEvent.setup({ delay: null });
    render(<Calendar value={new Date(2024, 5, 10)} onChange={handleChange} />);
    await user.click(screen.getByRole("gridcell", { name: "20" }));
    expect(handleChange).toHaveBeenCalledWith(new Date(2024, 5, 20));
    expect(screen.getByRole("gridcell", { name: "10" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(screen.getByRole("gridcell", { name: "20" })).toHaveAttribute(
      "aria-selected",
      "false",
    );
  });

  it("supports a fully controlled parent that owns the selected value", async () => {
    const user = userEvent.setup({ delay: null });
    const Wrapper = () => {
      const [value, setValue] = useState<Date | null>(null);
      return <Calendar value={value} onChange={setValue} />;
    };
    render(<Wrapper />);
    await user.click(screen.getByRole("gridcell", { name: "20" }));
    expect(screen.getByRole("gridcell", { name: "20" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
  });

  it("navigates to the previous and next month via the header buttons", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Calendar />);
    await user.click(screen.getByRole("button", { name: /next month/i }));
    expect(
      screen.getByRole("button", { name: /july 2024/i }),
    ).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /previous month/i }));
    await user.click(screen.getByRole("button", { name: /previous month/i }));
    expect(
      screen.getByRole("button", { name: /may 2024/i }),
    ).toBeInTheDocument();
  });

  it("disables dates before minDate and after maxDate", () => {
    render(
      <Calendar
        minDate={new Date(2024, 5, 10)}
        maxDate={new Date(2024, 5, 20)}
      />,
    );
    expect(screen.getByRole("gridcell", { name: "5" })).toBeDisabled();
    expect(screen.getByRole("gridcell", { name: "10" })).toBeEnabled();
    expect(screen.getByRole("gridcell", { name: "20" })).toBeEnabled();
    expect(screen.getByRole("gridcell", { name: "25" })).toBeDisabled();
  });

  it("does not select a disabled date on click", async () => {
    const handleChange = jest.fn();
    const user = userEvent.setup({ delay: null });
    render(
      <Calendar onChange={handleChange} maxDate={new Date(2024, 5, 20)} />,
    );
    await user.click(screen.getByRole("gridcell", { name: "25" }));
    expect(handleChange).not.toHaveBeenCalled();
  });

  it("disables the previous-month button when the whole previous month is before minDate", () => {
    render(<Calendar minDate={new Date(2024, 5, 1)} />);
    expect(
      screen.getByRole("button", { name: /previous month/i }),
    ).toBeDisabled();
  });

  it("disables the next-month button when the whole next month is after maxDate", () => {
    render(<Calendar maxDate={new Date(2024, 5, 30)} />);
    expect(screen.getByRole("button", { name: /next month/i })).toBeDisabled();
  });

  it("disables every day and the header when disabled is true", () => {
    render(<Calendar disabled defaultValue={FIXED_TODAY} />);
    expect(screen.getByRole("gridcell", { name: "15" })).toBeDisabled();
    expect(screen.getByRole("button", { name: /june 2024/i })).toBeDisabled();
  });

  it("switches to year view when the header label is clicked", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Calendar />);
    await user.click(screen.getByRole("button", { name: /june 2024/i }));
    expect(screen.getByRole("listbox")).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "2024" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
  });

  it("selecting a year returns to day view on the same month", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Calendar />);
    await user.click(screen.getByRole("button", { name: /june 2024/i }));
    await user.click(screen.getByRole("option", { name: "2030" }));
    expect(
      screen.getByRole("button", { name: /june 2030/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole("grid")).toBeInTheDocument();
  });

  it("hides the month navigation buttons while in year view", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Calendar />);
    await user.click(screen.getByRole("button", { name: /june 2024/i }));
    expect(
      screen.queryByRole("button", { name: /next month/i }),
    ).not.toBeInTheDocument();
  });

  it("moves the roving focus with arrow keys, wrapping into neighboring months", () => {
    render(<Calendar />);
    const grid = screen.getByRole("grid");
    const day15 = screen.getByRole("gridcell", { name: "15" });
    day15.focus();

    fireEvent.keyDown(grid, { key: "ArrowRight" });
    expect(screen.getByRole("gridcell", { name: "16" })).toHaveFocus();

    fireEvent.keyDown(grid, { key: "ArrowDown" });
    expect(screen.getByRole("gridcell", { name: "23" })).toHaveFocus();

    fireEvent.keyDown(grid, { key: "ArrowLeft" });
    expect(screen.getByRole("gridcell", { name: "22" })).toHaveFocus();

    fireEvent.keyDown(grid, { key: "ArrowUp" });
    expect(screen.getByRole("gridcell", { name: "15" })).toHaveFocus();
  });

  it("jumps to the start and end of the week with Home and End", () => {
    render(<Calendar />);
    const grid = screen.getByRole("grid");
    screen.getByRole("gridcell", { name: "15" }).focus();

    fireEvent.keyDown(grid, { key: "End" });
    expect(screen.getByRole("gridcell", { name: "15" })).toHaveFocus();

    fireEvent.keyDown(grid, { key: "Home" });
    expect(screen.getByRole("gridcell", { name: "9" })).toHaveFocus();
  });

  it("pages between months with PageUp/PageDown and between years with Shift+PageUp/PageDown", async () => {
    render(<Calendar />);
    const grid = screen.getByRole("grid");
    screen.getByRole("gridcell", { name: "15" }).focus();

    fireEvent.keyDown(grid, { key: "PageDown" });
    expect(
      screen.getByRole("button", { name: /july 2024/i }),
    ).toBeInTheDocument();
    expect(await screen.findByRole("gridcell", { name: "15" })).toHaveFocus();

    fireEvent.keyDown(screen.getByRole("grid"), {
      key: "PageDown",
      shiftKey: true,
    });
    expect(
      screen.getByRole("button", { name: /july 2025/i }),
    ).toBeInTheDocument();
  });

  it("selects the focused date on Enter", () => {
    const handleChange = jest.fn();
    render(<Calendar onChange={handleChange} />);
    const grid = screen.getByRole("grid");
    screen.getByRole("gridcell", { name: "15" }).focus();
    fireEvent.keyDown(grid, { key: "ArrowRight" });
    fireEvent.keyDown(grid, { key: "Enter" });
    expect(handleChange).toHaveBeenCalledWith(new Date(2024, 5, 16));
  });

  it("renders the weekday header row with accessible full names", () => {
    render(<Calendar />);
    expect(
      within(screen.getByRole("grid")).getByRole("columnheader", {
        name: "Sunday",
      }),
    ).toBeInTheDocument();
  });

  it("merges a consumer-supplied className onto the calendar wrapper", () => {
    const { container } = render(<Calendar className="custom" />);
    expect(container.firstChild).toHaveClass("custom");
  });

  it("uses a custom aria-label when provided", () => {
    render(<Calendar aria-label="Departure date" />);
    expect(
      screen.getByRole("group", { name: "Departure date" }),
    ).toBeInTheDocument();
  });
});
