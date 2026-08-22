import React from "react";
import clsx from "clsx";

import styles from "./Badge.module.scss";

export type BadgeVariant =
  "default" | "primary" | "secondary" | "success" | "danger" | "warning";
export type BadgeSize = "sm" | "base" | "lg";
export type BadgePlacement =
  "top-right" | "top-left" | "bottom-right" | "bottom-left";

type BadgeOwnProps = {
  variant?: BadgeVariant;
  size?: BadgeSize;
  // Renders as a plain dot with no content, e.g. an "unread" indicator.
  dot?: boolean;
  // Hides the badge without unmounting an anchored child.
  invisible?: boolean;
  // Caps numeric content at `${max}+`, e.g. a count of 128 renders as "99+".
  max?: number;
  // Corner the badge attaches to when it wraps a child (via `children`);
  // ignored when there is no child to anchor to.
  placement?: BadgePlacement;
  content?: React.ReactNode;
  children?: React.ReactNode;
};

export type BadgeProps = BadgeOwnProps &
  Omit<React.HTMLAttributes<HTMLSpanElement>, "children" | "content">;

const resolveContent = (
  content: React.ReactNode,
  max?: number,
): React.ReactNode =>
  typeof content === "number" && typeof max === "number" && content > max
    ? `${max}+`
    : content;

// With no `children`, Badge renders as a standalone label/tag (a status
// pill). With `children`, it wraps them and renders itself as a small
// indicator anchored to a corner — e.g. a notification count over an icon.
const Badge: React.FC<BadgeProps> = ({
  variant = "default",
  size = "base",
  dot = false,
  invisible = false,
  max,
  placement = "top-right",
  content,
  children,
  className,
  ...props
}) => {
  const hasAnchor = children !== undefined;
  const visible =
    !invisible && (dot || (content !== undefined && content !== null));

  if (!hasAnchor) {
    if (!visible) {
      return null;
    }
    return (
      <span
        className={clsx(
          styles.badge,
          variant !== "default" && styles[variant],
          size !== "base" && styles[size],
          dot && styles.dot,
          className,
        )}
        {...props}
      >
        {!dot && resolveContent(content, max)}
      </span>
    );
  }

  return (
    <span className={clsx(styles.wrapper, className)} {...props}>
      {children}
      {visible && (
        <span
          className={clsx(
            styles.badge,
            styles.overlay,
            styles[placement],
            variant !== "default" && styles[variant],
            size !== "base" && styles[size],
            dot && styles.dot,
          )}
        >
          {!dot && resolveContent(content, max)}
        </span>
      )}
    </span>
  );
};

export default Badge;
