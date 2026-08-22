import React from "react";
import clsx from "clsx";

import styles from "./Alert.module.scss";

export type AlertVariant = "info" | "success" | "warning" | "danger";

export interface AlertProps {
  variant?: AlertVariant;
  title?: string;
  children: React.ReactNode;
  // `false` suppresses the leading icon entirely; omitted, it falls back to
  // the variant's default glyph; a node overrides it with a custom one.
  icon?: React.ReactNode | false;
  onClose?: () => void;
  closeLabel?: string;
  className?: string;
}

const defaultIcons: Record<AlertVariant, React.ReactNode> = {
  info: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5" strokeLinecap="round" />
      <path d="M12 7.5h.01" strokeLinecap="round" />
    </svg>
  ),
  success: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <circle cx="12" cy="12" r="9" />
      <path
        d="M8 12.5l2.5 2.5L16 9.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  warning: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <path
        d="M12 3.5l9.5 16.5H2.5L12 3.5z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M12 10v4" strokeLinecap="round" />
      <path d="M12 16.5h.01" strokeLinecap="round" />
    </svg>
  ),
  danger: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 9.5l5 5M14.5 9.5l-5 5" strokeLinecap="round" />
    </svg>
  ),
};

const Alert: React.FC<AlertProps> = ({
  variant = "info",
  title,
  children,
  icon,
  onClose,
  closeLabel = "Dismiss",
  className,
}) => {
  const resolvedIcon = icon === false ? null : (icon ?? defaultIcons[variant]);

  return (
    <div
      role="alert"
      className={clsx(styles.alert, styles[variant], className)}
    >
      {resolvedIcon && (
        <span className={styles.icon} aria-hidden="true">
          {resolvedIcon}
        </span>
      )}
      <div className={styles.content}>
        {title && <p className={styles.title}>{title}</p>}
        <div className={styles.message}>{children}</div>
      </div>
      {onClose && (
        <button
          type="button"
          className={styles.closeButton}
          aria-label={closeLabel}
          onClick={onClose}
        >
          <span className={styles.closeIcon} aria-hidden="true" />
        </button>
      )}
    </div>
  );
};

export default Alert;
