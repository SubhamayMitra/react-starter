import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import clsx from "clsx";

import { useCloseOnEscape, useRestoreFocus } from "../../hooks/useOverlay";

import styles from "./Modal.module.scss";

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
  closeOnOverlayClick?: boolean;
  closeOnEscape?: boolean;
  className?: string;
}

const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  children,
  title,
  closeOnOverlayClick = true,
  closeOnEscape = true,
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
      className={styles.overlay}
      onClick={() => closeOnOverlayClick && onClose()}
    >
      {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions -- stops an overlay click from bubbling and closing the panel it targets; not a user-facing interaction and doesn't need a keyboard equivalent */}
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        className={clsx(styles.panel, className)}
        onClick={(event) => event.stopPropagation()}
      >
        {title && <h2 className={styles.title}>{title}</h2>}
        {children}
      </div>
    </div>,
    document.body,
  );
};

export default Modal;
