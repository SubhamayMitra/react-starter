import React from "react";
import clsx from "clsx";

import styles from "./Fab.module.scss";

// Mirrors MUI's Fab API: `variant` is the shape (circular vs. the
// pill-shaped extended form), `size` and `color` mirror MUI's own option
// sets one-for-one, aside from "danger" standing in for MUI's "error" to
// match this library's existing semantic-color naming (see Button).
export type FabVariant = "circular" | "extended";
export type FabSize = "small" | "medium" | "large";
export type FabColor =
  | "default"
  | "inherit"
  | "primary"
  | "secondary"
  | "success"
  | "danger"
  | "warning";

type FabOwnProps = {
  variant?: FabVariant;
  size?: FabSize;
  color?: FabColor;
  icon?: React.ReactNode;
};

type FabBaseProps = Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "children" | "color"
> &
  FabOwnProps;

// A circular FAB with no visible label has no accessible name of its own,
// so it must be given one explicitly via aria-label.
export type FabProps = FabBaseProps &
  (
    | { children: React.ReactNode; "aria-label"?: string }
    | { children?: undefined; "aria-label": string }
  );

const Fab: React.FC<FabProps> = ({
  children,
  variant = "circular",
  size = "large",
  color = "default",
  icon,
  disabled,
  className,
  type = "button",
  ...props
}) => {
  const extended = variant === "extended";

  return (
    <button
      type={type}
      className={clsx(
        styles.fab,
        extended && styles.extended,
        size !== "large" && styles[size],
        styles[color],
        className,
      )}
      disabled={disabled}
      {...props}
    >
      {icon && (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      )}
      {extended && children && <span className={styles.label}>{children}</span>}
    </button>
  );
};

export default Fab;
