import type { Meta, StoryObj } from "@storybook/react-webpack5";
import { fn } from "storybook/test";

import Breadcrumb from "./Breadcrumb";

const meta: Meta<typeof Breadcrumb> = {
  title: "Molecules/Breadcrumb",
  component: Breadcrumb,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "A trail of ancestor pages leading to the current one. Every " +
          "item but the last renders as a link; the last renders as plain " +
          'text marked `aria-current="page"`. Pass `maxItems` to collapse ' +
          "a long trail behind an ellipsis, keeping the first item and the " +
          "tail visible.",
      },
    },
  },
  args: {
    items: [
      { label: "Home", href: "/", onClick: fn() },
      { label: "Settings", href: "/settings", onClick: fn() },
      { label: "Profile" },
    ],
  },
};

export default meta;
type Story = StoryObj<typeof Breadcrumb>;

export const Default: Story = {};

export const TwoLevels: Story = {
  args: {
    items: [{ label: "Home", href: "/" }, { label: "Settings" }],
  },
};

export const LongTrail: Story = {
  args: {
    items: [
      { label: "Home", href: "/" },
      { label: "Category", href: "/category" },
      { label: "Subcategory", href: "/category/sub" },
      { label: "Product", href: "/category/sub/product" },
      { label: "Details" },
    ],
  },
};

export const Collapsed: Story = {
  args: {
    items: [
      { label: "Home", href: "/" },
      { label: "Category", href: "/category" },
      { label: "Subcategory", href: "/category/sub" },
      { label: "Product", href: "/category/sub/product" },
      { label: "Details" },
    ],
    maxItems: 3,
  },
};
