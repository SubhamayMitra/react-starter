import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import clsx from "clsx";

import { useCloseOnEscape, useRestoreFocus } from "../../hooks/useOverlay";

import styles from "./Drawer.module.scss";

export type DrawerSide = "left" | "right";

export interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
  side?: DrawerSide;
  closeOnOverlayClick?: boolean;
  closeOnEscape?: boolean;
  showCloseButton?: boolean;
  className?: string;
}

// A full-height panel that slides in from a viewport edge, sized to 75% of
// the viewport so the remaining 25% always stays tappable as a dismiss
// target — for mobile nav menus and similar edge-anchored content. For a
// centered dialog use Modal; for a small panel anchored to a trigger element
// use Popover.
const Drawer: React.FC<DrawerProps> = ({
  isOpen,
  onClose,
  children,
  title,
  side = "left",
  closeOnOverlayClick = true,
  closeOnEscape = true,
  showCloseButton = false,
  className,
}) => {
  const panelRef = useRef<HTMLDivElement>(null);

  useCloseOnEscape(isOpen, onClose, closeOnEscape);
  useRestoreFocus(isOpen, panelRef);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  return createPortal(
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- mouse-only backdrop-to-close convenience; keyboard users close via Escape (closeOnEscape)
    <div
      className={clsx(styles.overlay, styles[side])}
      onClick={() => closeOnOverlayClick && onClose()}
    >
      {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions -- stops an overlay click from bubbling and closing the panel it targets; not a user-facing interaction and doesn't need a keyboard equivalent */}
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        className={clsx(styles.panel, styles[side], className)}
        onClick={(event) => event.stopPropagation()}
      >
        {(title || showCloseButton) && (
          <div className={styles.panelHeader}>
            {title && <h2 className={styles.title}>{title}</h2>}
            {showCloseButton && (
              <button
                type="button"
                className={styles.closeButton}
                aria-label="Close"
                onClick={onClose}
              >
                <span className={styles.closeIcon} aria-hidden="true" />
              </button>
            )}
          </div>
        )}
        {children}
      </div>
    </div>,
    document.body,
  );
};

export default Drawer;
