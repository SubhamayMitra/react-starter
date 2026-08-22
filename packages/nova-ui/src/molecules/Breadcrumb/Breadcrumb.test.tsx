import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import Breadcrumb from "./Breadcrumb";

const items = [
  { label: "Home", href: "/" },
  { label: "Settings", href: "/settings" },
  { label: "Profile" },
];

describe("Breadcrumb", () => {
  it("renders nothing when items is empty", () => {
    const { container } = render(<Breadcrumb items={[]} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("renders a nav landmark labeled Breadcrumb", () => {
    render(<Breadcrumb items={items} />);
    expect(
      screen.getByRole("navigation", { name: "Breadcrumb" }),
    ).toBeInTheDocument();
  });

  it("renders every item's label", () => {
    render(<Breadcrumb items={items} />);
    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByText("Settings")).toBeInTheDocument();
    expect(screen.getByText("Profile")).toBeInTheDocument();
  });

  it("renders non-final items as links using their href", () => {
    render(<Breadcrumb items={items} />);
    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute(
      "href",
      "/",
    );
    expect(screen.getByRole("link", { name: "Settings" })).toHaveAttribute(
      "href",
      "/settings",
    );
  });

  it("falls back to '#' for a link item with no href", () => {
    render(<Breadcrumb items={[{ label: "Home" }, { label: "Current" }]} />);
    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute(
      "href",
      "#",
    );
  });

  it("renders the last item as non-link text marked aria-current", () => {
    render(<Breadcrumb items={items} />);
    const current = screen.getByText("Profile");
    expect(current.tagName).not.toBe("A");
    expect(current).toHaveAttribute("aria-current", "page");
  });

  it("does not mark non-final items as current", () => {
    render(<Breadcrumb items={items} />);
    expect(screen.getByRole("link", { name: "Home" })).not.toHaveAttribute(
      "aria-current",
    );
  });

  it("calls onClick when a link item is clicked", async () => {
    const user = userEvent.setup();
    const handleClick = jest.fn();
    render(
      <Breadcrumb
        items={[
          { label: "Home", href: "/", onClick: handleClick },
          { label: "Current" },
        ]}
      />,
    );
    await user.click(screen.getByRole("link", { name: "Home" }));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("merges a consumer-supplied className onto the nav", () => {
    render(<Breadcrumb items={items} className="custom" />);
    expect(screen.getByRole("navigation")).toHaveClass("breadcrumb", "custom");
  });

  it("applies a consumer-supplied id to the nav", () => {
    render(<Breadcrumb items={items} id="page-trail" />);
    expect(screen.getByRole("navigation")).toHaveAttribute("id", "page-trail");
  });

  describe("collapsing with maxItems", () => {
    const longTrail = [
      { label: "Home", href: "/" },
      { label: "Category", href: "/category" },
      { label: "Subcategory", href: "/category/sub" },
      { label: "Product", href: "/category/sub/product" },
      { label: "Details" },
    ];

    it("renders the full trail when maxItems is not reached", () => {
      render(<Breadcrumb items={longTrail} maxItems={10} />);
      expect(screen.queryByText("…")).not.toBeInTheDocument();
      longTrail.forEach(({ label }) =>
        expect(screen.getByText(label)).toBeInTheDocument(),
      );
    });

    it("ignores maxItems values too small to fit first item + ellipsis + tail", () => {
      render(<Breadcrumb items={longTrail} maxItems={2} />);
      expect(screen.queryByText("…")).not.toBeInTheDocument();
    });

    it("collapses the middle items behind an ellipsis", () => {
      render(<Breadcrumb items={longTrail} maxItems={3} />);
      expect(screen.getByText("Home")).toBeInTheDocument();
      expect(screen.getByText("…")).toBeInTheDocument();
      expect(screen.getByText("Details")).toBeInTheDocument();
      expect(screen.queryByText("Category")).not.toBeInTheDocument();
      expect(screen.queryByText("Subcategory")).not.toBeInTheDocument();
      expect(screen.queryByText("Product")).not.toBeInTheDocument();
    });

    it("keeps the last (maxItems - 2) items after the ellipsis", () => {
      render(<Breadcrumb items={longTrail} maxItems={4} />);
      expect(screen.getByText("Home")).toBeInTheDocument();
      expect(screen.getByText("…")).toBeInTheDocument();
      expect(screen.getByText("Product")).toBeInTheDocument();
      expect(screen.getByText("Details")).toBeInTheDocument();
      expect(screen.queryByText("Category")).not.toBeInTheDocument();
    });

    it("still marks the true last item as current when collapsed", () => {
      render(<Breadcrumb items={longTrail} maxItems={3} />);
      const current = screen.getByText("Details");
      expect(current.tagName).not.toBe("A");
      expect(current).toHaveAttribute("aria-current", "page");
    });
  });
});
