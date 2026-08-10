import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-webpack5";

import Button from "../../atoms/Button/Button";

import Modal from "./Modal";

const meta: Meta<typeof Modal> = {
  title: "Molecules/Modal",
  component: Modal,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A centered, backdrop-blocking dialog for focused tasks. Closes " +
          "on Escape or a backdrop click, focuses the first focusable " +
          "element inside on open, and restores focus to the trigger on " +
          "close. For a small panel anchored to a trigger element instead " +
          "of a full-screen backdrop, use Popover.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Modal>;

export const Default: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setIsOpen(true)}>Open modal</Button>
        <Modal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title="Confirm action"
        >
          <p>Are you sure you want to continue?</p>
          <Button onClick={() => setIsOpen(false)}>Close</Button>
        </Modal>
      </>
    );
  },
};

export const WithoutCloseOnOverlayClick: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setIsOpen(true)}>Open modal</Button>
        <Modal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title="Confirm action"
          closeOnOverlayClick={false}
        >
          <p>This modal only closes via Escape or the button below.</p>
          <Button onClick={() => setIsOpen(false)}>Close</Button>
        </Modal>
      </>
    );
  },
};
