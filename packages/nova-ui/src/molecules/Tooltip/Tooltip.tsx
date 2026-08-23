import React, {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import clsx from "clsx";

import { useCloseOnEscape } from "../../hooks/useOverlay";

import styles from "./Tooltip.module.scss";

export type TooltipPlacement = "top" | "bottom" | "left" | "right";

export interface TooltipProps {
  content: React.ReactNode;
  // A single element to attach the tooltip to — wrap plain text or an
  // otherwise non-element child in a <span> before passing it in.
  children: React.ReactElement<{ "aria-describedby"?: string | undefined }>;
  placement?: TooltipPlacement;
  disabled?: boolean;
  // Delay in ms before showing, so a quick mouse pass-over doesn't flash it.
  delay?: number;
  id?: string;
  className?: string;
}

const TOOLTIP_GAP = 8;

const getTooltipStyle = (
  anchor: HTMLElement,
  placement: TooltipPlacement,
): React.CSSProperties => {
  const rect = anchor.getBoundingClientRect();

  switch (placement) {
    case "top":
      return {
        top: rect.top - TOOLTIP_GAP,
        left: rect.left + rect.width / 2,
        transform: "translate(-50%, -100%)",
      };
    case "left":
      return {
        top: rect.top + rect.height / 2,
        left: rect.left - TOOLTIP_GAP,
        transform: "translate(-100%, -50%)",
      };
    case "right":
      return {
        top: rect.top + rect.height / 2,
        left: rect.right + TOOLTIP_GAP,
        transform: "translateY(-50%)",
      };
    case "bottom":
    default:
      return {
        top: rect.bottom + TOOLTIP_GAP,
        left: rect.left + rect.width / 2,
        transform: "translateX(-50%)",
      };
  }
};

// A short, non-interactive hint shown on hover or keyboard focus of its
// trigger child. Positions itself relative to the trigger (mirrors
// Popover's placement math) and links to it via aria-describedby rather
// than ever taking focus itself, per the WAI-ARIA tooltip pattern.
const Tooltip: React.FC<TooltipProps> = ({
  content,
  children,
  placement = "top",
  disabled = false,
  delay = 300,
  id,
  className,
}) => {
  const generatedId = useId();
  const tooltipId = id ?? generatedId;
  const hasContent =
    content !== undefined && content !== null && content !== "";

  const [isVisible, setIsVisible] = useState(false);
  const [style, setStyle] = useState<React.CSSProperties>({});
  const triggerRef = useRef<HTMLSpanElement>(null);
  const showTimeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );

  const hide = useCallback(() => {
    clearTimeout(showTimeoutRef.current);
    setIsVisible(false);
  }, []);

  const show = useCallback(() => {
    if (disabled || !hasContent) {
      return;
    }
    clearTimeout(showTimeoutRef.current);
    showTimeoutRef.current = setTimeout(() => setIsVisible(true), delay);
  }, [disabled, hasContent, delay]);

  useEffect(() => () => clearTimeout(showTimeoutRef.current), []);

  useCloseOnEscape(isVisible, hide, true);

  useLayoutEffect(() => {
    if (!isVisible || !triggerRef.current) {
      return;
    }
    setStyle(getTooltipStyle(triggerRef.current, placement));
  }, [isVisible, placement]);

  const showTooltip = isVisible && !disabled && hasContent;

  return (
    <>
      <span
        ref={triggerRef}
        className={styles.trigger}
        onMouseEnter={show}
        onMouseLeave={hide}
        onFocus={show}
        onBlur={hide}
      >
        {React.cloneElement(children, {
          "aria-describedby": showTooltip
            ? tooltipId
            : children.props["aria-describedby"],
        })}
      </span>
      {showTooltip &&
        createPortal(
          <div
            id={tooltipId}
            role="tooltip"
            className={clsx(styles.tooltip, styles[placement], className)}
            style={style}
          >
            {content}
          </div>,
          document.body,
        )}
    </>
  );
};

export default Tooltip;
