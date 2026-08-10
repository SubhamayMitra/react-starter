import React, { useRef, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-webpack5";

import Button from "../../atoms/Button/Button";

import Popover from "./Popover";

const meta: Meta<typeof Popover> = {
  title: "Molecules/Popover",
  component: Popover,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A small panel anchored to a trigger element via `anchorRef`. " +
          "Closes on Escape or a click outside the panel and anchor — no " +
          "backdrop. For a centered, focused-task dialog that blocks the " +
          "rest of the page, use Modal instead.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Popover>;

export const Default: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);
    const anchorRef = useRef<HTMLSpanElement>(null);
    return (
      <>
        <span ref={anchorRef} style={{ display: "inline-block" }}>
          <Button onClick={() => setIsOpen((open) => !open)}>
            Toggle popover
          </Button>
        </span>
        <Popover
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          anchorRef={anchorRef}
        >
          <p>Popover content anchored to the button.</p>
        </Popover>
      </>
    );
  },
};

export const WithTitle: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);
    const anchorRef = useRef<HTMLSpanElement>(null);
    return (
      <>
        <span ref={anchorRef} style={{ display: "inline-block" }}>
          <Button onClick={() => setIsOpen((open) => !open)}>
            Toggle menu
          </Button>
        </span>
        <Popover
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          anchorRef={anchorRef}
          title="Options"
        >
          <p>Menu content goes here.</p>
        </Popover>
      </>
    );
  },
};

export const TopPlacement: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);
    const anchorRef = useRef<HTMLSpanElement>(null);
    return (
      <div style={{ paddingTop: "6rem" }}>
        <span ref={anchorRef} style={{ display: "inline-block" }}>
          <Button onClick={() => setIsOpen((open) => !open)}>
            Toggle popover
          </Button>
        </span>
        <Popover
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          anchorRef={anchorRef}
          placement="top"
        >
          <p>Anchored above the button.</p>
        </Popover>
      </div>
    );
  },
};
