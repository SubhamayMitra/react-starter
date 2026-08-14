import type { Meta, StoryObj } from "@storybook/react-webpack5";
import { fn } from "storybook/test";

import AppHeader from "./AppHeader";
import type { AppHeaderNavItem } from "./AppHeader";

const navItems: AppHeaderNavItem[] = [
  { label: "Product", href: "#product", active: true },
  { label: "Pricing", href: "#pricing" },
  { label: "Docs", href: "#docs" },
  { label: "Blog", href: "#blog" },
];

const meta: Meta<typeof AppHeader> = {
  title: "Organisms/AppHeader",
  component: AppHeader,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  args: {
    logo: "NovaUI",
    navItems,
  },
};

export default meta;
type Story = StoryObj<typeof AppHeader>;

// Resize the preview (or the browser) to see the header reflow: a hamburger
// menu on narrow viewports, an inline search box from "md", and the full
// nav row + CTA from "lg" — one component covering the mobile, responsive
// web app, and marketing-site cases.
export const Default: Story = {
  args: {
    cta: { label: "Sign up", onClick: fn() },
    search: { placeholder: "Search…", onChange: fn(), onSubmit: fn() },
    user: {
      name: "Ada Lovelace",
      menuItems: [
        { label: "Profile", onClick: fn() },
        { label: "Settings", onClick: fn() },
        { label: "Log out", onClick: fn() },
      ],
    },
  },
};

export const MarketingSite: Story = {
  args: {
    cta: { label: "Get started", onClick: fn() },
  },
};

export const ResponsiveApp: Story = {
  args: {
    search: { placeholder: "Search…", onChange: fn(), onSubmit: fn() },
    user: {
      name: "Grace Hopper",
      menuItems: [
        { label: "Profile", onClick: fn() },
        { label: "Log out", onClick: fn() },
      ],
    },
  },
};

export const LogoOnly: Story = {
  args: {
    navItems: [],
  },
};
