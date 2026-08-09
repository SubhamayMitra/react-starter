import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";

import Home from "./Home";

jest.mock("nova-ui", () => {
  function ButtonMock({
    onClick,
    children,
  }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
    return <button onClick={onClick}>{children}</button>;
  }
  return { Button: ButtonMock };
});

jest.mock("@/features/Counter/ConnectedCounter", () => {
  function ConnectedCounterMock() {
    return <div>Counter Component</div>;
  }
  return ConnectedCounterMock;
});

describe("Home", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders the main headings", () => {
    render(<Home />);
    expect(screen.getByText("Welcome to the Home Page")).toBeInTheDocument();
    expect(screen.getByText("This is a simple subtitle")).toBeInTheDocument();
  });

  it("renders the content paragraph", () => {
    render(<Home />);
    expect(
      screen.getByText("This is some content for the home page."),
    ).toBeInTheDocument();
  });

  it("renders the Button with correct text", () => {
    render(<Home />);
    expect(
      screen.getByRole("button", { name: /click me/i }),
    ).toBeInTheDocument();
  });

  it("shows alert when Button is clicked", () => {
    window.alert = jest.fn();
    render(<Home />);
    fireEvent.click(screen.getByRole("button", { name: /click me/i }));
    expect(window.alert).toHaveBeenCalledWith("Button clicked!");
  });

  it("renders the Counter component", () => {
    render(<Home />);
    expect(screen.getByText("Counter Component")).toBeInTheDocument();
  });

  it("has correct class names for structure", () => {
    const { container } = render(<Home />);
    expect(container.querySelector(".homeContainer")).toBeInTheDocument();
    expect(container.querySelector(".homeTitle")).toBeInTheDocument();
    expect(container.querySelector(".homeSubtitle")).toBeInTheDocument();
    expect(container.querySelector(".homeContent")).toBeInTheDocument();
  });
});
