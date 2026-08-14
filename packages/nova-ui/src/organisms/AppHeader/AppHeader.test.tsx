import React from "react";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import AppHeader from "./AppHeader";
import type { AppHeaderNavItem } from "./AppHeader";

const navItems: AppHeaderNavItem[] = [
  { label: "Product", href: "/product", active: true },
  { label: "Pricing", href: "/pricing" },
];

describe("AppHeader", () => {
  it("renders the logo", () => {
    render(<AppHeader logo="NovaUI" />);
    expect(screen.getByText("NovaUI")).toBeInTheDocument();
  });

  it("renders the logo as a link when logoHref is given", () => {
    render(<AppHeader logo="NovaUI" logoHref="/" />);
    expect(screen.getByRole("link", { name: "NovaUI" })).toHaveAttribute(
      "href",
      "/",
    );
  });

  it("renders nav links with the active one marked via aria-current", () => {
    const { container } = render(
      <AppHeader logo="NovaUI" navItems={navItems} />,
    );
    const nav = within(container).getByRole("navigation", {
      name: "Primary",
    });
    expect(within(nav).getByRole("link", { name: "Product" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(
      within(nav).getByRole("link", { name: "Pricing" }),
    ).not.toHaveAttribute("aria-current");
  });

  it("does not render a menu button or drawer when there are no nav items", () => {
    render(<AppHeader logo="NovaUI" />);
    expect(
      screen.queryByRole("button", { name: /open menu/i }),
    ).not.toBeInTheDocument();
  });

  it("opens and closes the drawer via the menu button", async () => {
    const user = userEvent.setup();
    render(<AppHeader logo="NovaUI" navItems={navItems} />);
    const menuButton = screen.getByRole("button", { name: /open menu/i });
    expect(menuButton).toHaveAttribute("aria-expanded", "false");

    await user.click(menuButton);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /close menu/i })).toHaveAttribute(
      "aria-expanded",
      "true",
    );

    await user.click(screen.getByRole("button", { name: /close menu/i }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("lists the nav links inside the drawer and closes it on selection", async () => {
    const handleClick = jest.fn();
    const user = userEvent.setup();
    render(
      <AppHeader
        logo="NovaUI"
        navItems={[
          {
            label: "Product",
            href: "/product",
            onClick: (e) => {
              e.preventDefault();
              handleClick();
            },
          },
        ]}
      />,
    );
    await user.click(screen.getByRole("button", { name: /open menu/i }));
    const dialog = screen.getByRole("dialog");
    await user.click(within(dialog).getByRole("link", { name: "Product" }));

    expect(handleClick).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("fires the CTA's onClick when the inline CTA is clicked", async () => {
    const handleClick = jest.fn();
    const user = userEvent.setup();
    const { container } = render(
      <AppHeader
        logo="NovaUI"
        cta={{ label: "Sign up", onClick: handleClick }}
      />,
    );
    await user.click(
      within(container).getByRole("button", { name: "Sign up" }),
    );
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("fires the CTA's onClick and closes the drawer when the drawer CTA is clicked", async () => {
    const handleClick = jest.fn();
    const user = userEvent.setup();
    render(
      <AppHeader
        logo="NovaUI"
        navItems={navItems}
        cta={{ label: "Sign up", onClick: handleClick }}
      />,
    );
    await user.click(screen.getByRole("button", { name: /open menu/i }));
    const dialog = screen.getByRole("dialog");
    await user.click(within(dialog).getByRole("button", { name: "Sign up" }));

    expect(handleClick).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("calls onChange as the inline search input changes and onSubmit when submitted", async () => {
    const handleChange = jest.fn();
    const handleSubmit = jest.fn();
    const user = userEvent.setup();
    const { container } = render(
      <AppHeader
        logo="NovaUI"
        search={{ onChange: handleChange, onSubmit: handleSubmit }}
      />,
    );
    const input = within(container).getByRole("searchbox");
    await user.type(input, "hello");
    expect(handleChange).toHaveBeenLastCalledWith("hello");

    await user.type(input, "{Enter}");
    expect(handleSubmit).toHaveBeenCalledWith("hello");
  });

  it("renders a separate search input inside the drawer", async () => {
    const user = userEvent.setup();
    render(<AppHeader logo="NovaUI" navItems={navItems} search={{}} />);
    await user.click(screen.getByRole("button", { name: /open menu/i }));
    const dialog = screen.getByRole("dialog");
    expect(within(dialog).getByRole("searchbox")).toBeInTheDocument();
  });

  it("opens the account menu from the avatar button and selects an item", async () => {
    const handleClick = jest.fn();
    const user = userEvent.setup();
    render(
      <AppHeader
        logo="NovaUI"
        user={{
          name: "Ada Lovelace",
          menuItems: [{ label: "Log out", onClick: handleClick }],
        }}
      />,
    );
    await user.click(
      screen.getByRole("button", { name: "Ada Lovelace account menu" }),
    );
    const menu = screen.getByRole("menu");
    await user.click(within(menu).getByRole("menuitem", { name: "Log out" }));

    expect(handleClick).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("merges a consumer-supplied className onto the header", () => {
    const { container } = render(
      <AppHeader logo="NovaUI" className="custom" />,
    );
    expect(container.firstChild).toHaveClass("custom");
  });
});
