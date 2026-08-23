import React, { useState } from "react";
import { render, screen } from "@testing-library/react";
import { fireEvent } from "@testing-library/dom";

import Slider from "./Slider";

describe("Slider", () => {
  it("renders a range input", () => {
    render(<Slider aria-label="Volume" />);
    expect(screen.getByRole("slider")).toHaveAttribute("type", "range");
  });

  it("renders a label associated with the input", () => {
    render(<Slider label="Volume" />);
    expect(screen.getByLabelText("Volume")).toBeInTheDocument();
  });

  it("defaults min, max, and step when not provided", () => {
    render(<Slider aria-label="Volume" />);
    const slider = screen.getByRole("slider");
    expect(slider).toHaveAttribute("min", "0");
    expect(slider).toHaveAttribute("max", "100");
    expect(slider).toHaveAttribute("step", "1");
  });

  it("applies custom min, max, and step", () => {
    render(<Slider aria-label="Volume" min={10} max={20} step={5} />);
    const slider = screen.getByRole("slider");
    expect(slider).toHaveAttribute("min", "10");
    expect(slider).toHaveAttribute("max", "20");
    expect(slider).toHaveAttribute("step", "5");
  });

  it("uses defaultValue when uncontrolled", () => {
    render(<Slider aria-label="Volume" defaultValue={30} />);
    expect(screen.getByRole("slider")).toHaveValue("30");
  });

  it("updates its own value when uncontrolled", () => {
    render(<Slider aria-label="Volume" defaultValue={0} />);
    const slider = screen.getByRole("slider");
    fireEvent.change(slider, { target: { value: "42" } });
    expect(slider).toHaveValue("42");
  });

  it("calls onChange with a parsed number", () => {
    const handleChange = jest.fn();
    render(<Slider aria-label="Volume" onChange={handleChange} />);
    fireEvent.change(screen.getByRole("slider"), {
      target: { value: "75" },
    });
    expect(handleChange).toHaveBeenCalledWith(75);
  });

  it("stays controlled by the value prop", () => {
    const Wrapper = () => {
      const [value] = useState(20);
      return <Slider aria-label="Volume" value={value} onChange={jest.fn()} />;
    };
    render(<Wrapper />);
    const slider = screen.getByRole("slider");
    expect(slider).toHaveValue("20");
    fireEvent.change(slider, { target: { value: "80" } });
    // No local state update without the parent re-rendering with a new value.
    expect(slider).toHaveValue("20");
  });

  it("updates when the parent updates a controlled value", () => {
    const Wrapper = () => {
      const [value, setValue] = useState(20);
      return <Slider aria-label="Volume" value={value} onChange={setValue} />;
    };
    render(<Wrapper />);
    const slider = screen.getByRole("slider");
    fireEvent.change(slider, { target: { value: "80" } });
    expect(slider).toHaveValue("80");
  });

  it("renders no header when there is no label and showValue is false", () => {
    const { container } = render(<Slider aria-label="Volume" />);
    expect(container.querySelector(".header")).not.toBeInTheDocument();
  });

  it("shows the current value when showValue is true", () => {
    render(<Slider label="Volume" defaultValue={40} showValue />);
    expect(screen.getByText("40")).toBeInTheDocument();
  });

  it("formats the shown value with formatValue", () => {
    render(
      <Slider
        label="Volume"
        defaultValue={40}
        showValue
        formatValue={(value) => `${value}%`}
      />,
    );
    expect(screen.getByText("40%")).toBeInTheDocument();
  });

  it("renders helper text", () => {
    render(<Slider aria-label="Volume" helperText="Adjust playback volume" />);
    expect(screen.getByText("Adjust playback volume")).toBeInTheDocument();
    expect(screen.getByRole("slider")).toHaveAttribute(
      "aria-describedby",
      expect.stringContaining("helper"),
    );
  });

  it("renders an error message instead of helper text and marks aria-invalid", () => {
    render(
      <Slider
        aria-label="Volume"
        helperText="Adjust playback volume"
        error="Value is too high"
      />,
    );
    expect(screen.getByText("Value is too high")).toBeInTheDocument();
    expect(
      screen.queryByText("Adjust playback volume"),
    ).not.toBeInTheDocument();
    expect(screen.getByRole("slider")).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByRole("slider")).toHaveClass("invalid");
  });

  it("sets the fill percentage as a CSS custom property", () => {
    render(<Slider aria-label="Volume" min={0} max={50} defaultValue={25} />);
    expect(screen.getByRole("slider")).toHaveStyle({
      "--slider-percent": "50%",
    });
  });

  it("does not divide by zero when min and max are equal", () => {
    render(<Slider aria-label="Volume" min={10} max={10} defaultValue={10} />);
    expect(screen.getByRole("slider")).toHaveStyle({
      "--slider-percent": "0%",
    });
  });

  it("does not set aria-invalid without an error", () => {
    render(<Slider aria-label="Volume" />);
    expect(screen.getByRole("slider")).not.toHaveAttribute("aria-invalid");
  });

  it("is disabled when disabled prop is true", () => {
    render(<Slider aria-label="Volume" disabled />);
    expect(screen.getByRole("slider")).toBeDisabled();
  });

  it("merges a consumer-supplied className onto the field wrapper", () => {
    const { container } = render(
      <Slider aria-label="Volume" className="custom" />,
    );
    expect(container.firstChild).toHaveClass("field", "custom");
  });

  it("merges a consumer-supplied aria-describedby with the helper id", () => {
    render(
      <Slider
        aria-label="Volume"
        helperText="Adjust playback volume"
        aria-describedby="external-hint"
      />,
    );
    const describedBy = screen
      .getByRole("slider")
      .getAttribute("aria-describedby");
    expect(describedBy).toContain("external-hint");
    expect(describedBy).toContain("helper");
  });
});
