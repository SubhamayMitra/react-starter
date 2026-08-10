import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import clsx from "clsx";

import { useCloseOnEscape, useRestoreFocus } from "../../hooks/useOverlay";

import styles from "./Popover.module.scss";

export type PopoverPlacement = "top" | "bottom" | "left" | "right";

export interface PopoverProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  anchorRef: React.RefObject<HTMLElement | null>;
  title?: string;
  placement?: PopoverPlacement;
  closeOnOutsideClick?: boolean;
  closeOnEscape?: boolean;
  className?: string;
}

const POPOVER_GAP = 8;

const getPopoverStyle = (
  anchor: HTMLElement,
  placement: PopoverPlacement,
): React.CSSProperties => {
  const rect = anchor.getBoundingClientRect();

  switch (placement) {
    case "top":
      return {
        top: rect.top - POPOVER_GAP,
        left: rect.left + rect.width / 2,
        transform: "translate(-50%, -100%)",
      };
    case "left":
      return {
        top: rect.top + rect.height / 2,
        left: rect.left - POPOVER_GAP,
        transform: "translate(-100%, -50%)",
      };
    case "right":
      return {
        top: rect.top + rect.height / 2,
        left: rect.right + POPOVER_GAP,
        transform: "translateY(-50%)",
      };
    case "bottom":
    default:
      return {
        top: rect.bottom + POPOVER_GAP,
        left: rect.left + rect.width / 2,
        transform: "translateX(-50%)",
      };
  }
};

const Popover: React.FC<PopoverProps> = ({
  isOpen,
  onClose,
  children,
  anchorRef,
  title,
  placement = "bottom",
  closeOnOutsideClick = true,
  closeOnEscape = true,
  className,
}) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<React.CSSProperties>({});

  useCloseOnEscape(isOpen, onClose, closeOnEscape);
  useRestoreFocus(isOpen, panelRef);

  useEffect(() => {
    if (!isOpen || !closeOnOutsideClick) {
      return;
    }

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        panelRef.current?.contains(target) ||
        anchorRef.current?.contains(target)
      ) {
        return;
      }
      onClose();
    };

    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, [isOpen, closeOnOutsideClick, anchorRef, onClose]);

  useLayoutEffect(() => {
    if (!isOpen || !anchorRef.current) {
      return;
    }
    setStyle(getPopoverStyle(anchorRef.current, placement));
  }, [isOpen, anchorRef, placement]);

  if (!isOpen) {
    return null;
  }

  return createPortal(
    <div
      ref={panelRef}
      role="dialog"
      aria-label={title}
      tabIndex={-1}
      className={clsx(styles.panel, className)}
      style={style}
    >
      {title && <h2 className={styles.title}>{title}</h2>}
      {children}
    </div>,
    document.body,
  );
};

export default Popover;
