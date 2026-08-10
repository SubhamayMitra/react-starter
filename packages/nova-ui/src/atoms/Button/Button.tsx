import React from "react";
import clsx from "clsx";

import styles from "./Button.module.scss";

export type ButtonVariant = "primary" | "secondary" | "danger";
export type ButtonSize = "sm" | "base" | "lg";

type ButtonOwnProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  loading?: boolean;
};

type ButtonBaseProps = Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "children"
> &
  ButtonOwnProps;

// A button with no visible label (icon-only) has no accessible name of its
// own, so it must be given one explicitly via aria-label.
export type ButtonProps = ButtonBaseProps &
  (
    | { children: React.ReactNode; "aria-label"?: string }
    | { children?: undefined; "aria-label": string }
  );

const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  size = "base",
  startIcon,
  endIcon,
  loading = false,
  disabled,
  className,
  ...props
}) => {
  const iconOnly = !children;

  return (
    <button
      className={clsx(
        styles.button,
        variant !== "primary" && styles[variant],
        size !== "base" && styles[size],
        iconOnly && styles.iconOnly,
        loading && styles.loading,
        className,
      )}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading ? (
        <span className={styles.spinner} aria-hidden="true" />
      ) : (
        startIcon && (
          <span className={styles.icon} aria-hidden="true">
            {startIcon}
          </span>
        )
      )}
      {children && <span className={styles.label}>{children}</span>}
      {!loading && endIcon && (
        <span className={styles.icon} aria-hidden="true">
          {endIcon}
        </span>
      )}
    </button>
  );
};

export default Button;
