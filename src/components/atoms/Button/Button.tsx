import React from "react";
import clsx from "clsx";

import styles from "./Button.module.scss";

export type ButtonVariant = "primary" | "secondary" | "danger";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  children: React.ReactNode;
  variant?: ButtonVariant;
};

const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  className,
  ...props
}) => (
  <button
    className={clsx(
      styles.button,
      variant !== "primary" && styles[variant],
      className,
    )}
    {...props}
  >
    {children}
  </button>
);

export default Button;
