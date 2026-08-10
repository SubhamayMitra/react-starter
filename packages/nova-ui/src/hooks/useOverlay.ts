import { useEffect, useRef } from "react";
import type React from "react";

const FOCUSABLE_SELECTOR =
  "[autofocus], button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])";

// Shared by Modal and Popover: closes on Escape, keyed off `enabled` so each
// caller can expose its own closeOnEscape prop.
export function useCloseOnEscape(
  isOpen: boolean,
  onClose: () => void,
  enabled: boolean,
): void {
  useEffect(() => {
    if (!isOpen || !enabled) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, enabled, onClose]);
}

// Shared by Modal and Popover: focuses the first focusable element in the
// panel (or the panel itself) on open, and restores focus to whatever was
// focused beforehand once it closes.
export function useRestoreFocus(
  isOpen: boolean,
  panelRef: React.RefObject<HTMLElement | null>,
): void {
  const previouslyFocused = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    previouslyFocused.current = document.activeElement as HTMLElement | null;
    const focusTarget =
      panelRef.current?.querySelector<HTMLElement>(FOCUSABLE_SELECTOR) ??
      panelRef.current;
    focusTarget?.focus();

    return () => {
      previouslyFocused.current?.focus();
    };
  }, [isOpen, panelRef]);
}
