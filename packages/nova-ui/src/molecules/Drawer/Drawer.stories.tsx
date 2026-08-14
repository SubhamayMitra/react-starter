import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-webpack5";

import Button from "../../atoms/Button/Button";

import Drawer from "./Drawer";

const meta: Meta<typeof Drawer> = {
  title: "Molecules/Drawer",
  component: Drawer,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A full-height panel that slides in from a viewport edge, sized " +
          "to 75% of the viewport so the remaining 25% always stays " +
          "tappable as a dismiss target — for mobile nav menus and similar " +
          "edge-anchored content. Closes on Escape or a backdrop click, " +
          "focuses the first focusable element inside on open, and " +
          "restores focus to the trigger on close. An explicit close " +
          "button can be opted into via showCloseButton. For a centered " +
          "dialog use Modal; for a small panel anchored to a trigger " +
          "element use Popover.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Drawer>;

export const Default: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setIsOpen(true)}>Open drawer</Button>
        <Drawer isOpen={isOpen} onClose={() => setIsOpen(false)} title="Menu">
          <p>Drawer content goes here.</p>
          <Button onClick={() => setIsOpen(false)}>Close</Button>
        </Drawer>
      </>
    );
  },
};

export const FromRight: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setIsOpen(true)}>Open drawer</Button>
        <Drawer
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title="Filters"
          side="right"
        >
          <p>Drawer content goes here.</p>
          <Button onClick={() => setIsOpen(false)}>Close</Button>
        </Drawer>
      </>
    );
  },
};

export const WithCloseButton: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setIsOpen(true)}>Open drawer</Button>
        <Drawer
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title="Menu"
          showCloseButton
        >
          <p>Drawer content goes here.</p>
        </Drawer>
      </>
    );
  },
};
