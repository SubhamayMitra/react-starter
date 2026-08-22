import React from "react";
import clsx from "clsx";

import styles from "./Card.module.scss";

export type CardVariant = "elevated" | "outlined";
export type CardPadding = "none" | "sm" | "base" | "lg";

type CardOwnProps = {
  variant?: CardVariant;
  // Applies to the title/subtitle/children area only — media is always
  // edge-to-edge and actions keep their own fixed spacing.
  padding?: CardPadding;
  media?: React.ReactNode;
  title?: string;
  subtitle?: string;
  actions?: React.ReactNode;
};

// `title` is repurposed here as the card heading, so it's omitted from the
// native div attributes (which would otherwise mean a tooltip).
export type CardProps = CardOwnProps &
  Omit<React.HTMLAttributes<HTMLDivElement>, "title">;

const Card: React.FC<CardProps> = ({
  variant = "elevated",
  padding = "base",
  media,
  title,
  subtitle,
  actions,
  children,
  className,
  ...props
}) => {
  const hasHeader = !!title || !!subtitle;

  return (
    <div
      className={clsx(
        styles.card,
        variant !== "elevated" && styles[variant],
        className,
      )}
      {...props}
    >
      {media && <div className={styles.media}>{media}</div>}
      <div className={clsx(styles.body, padding !== "base" && styles[padding])}>
        {hasHeader && (
          <div className={styles.header}>
            {title && <p className={styles.title}>{title}</p>}
            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
          </div>
        )}
        {children && <div className={styles.content}>{children}</div>}
      </div>
      {actions && <div className={styles.actions}>{actions}</div>}
    </div>
  );
};

export default Card;
