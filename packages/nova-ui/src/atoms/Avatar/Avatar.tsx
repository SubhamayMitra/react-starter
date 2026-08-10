import React, { useState } from "react";
import clsx from "clsx";

import styles from "./Avatar.module.scss";

export type AvatarSize = "sm" | "base" | "lg";

export type AvatarProps = React.HTMLAttributes<HTMLSpanElement> & {
  src?: string;
  alt?: string;
  name?: string;
  size?: AvatarSize;
};

const getInitials = (name: string): string => {
  const [first, ...rest] = name.trim().split(/\s+/).filter(Boolean);
  if (!first) return "";
  const last = rest[rest.length - 1];
  return (first.charAt(0) + (last ? last.charAt(0) : "")).toUpperCase();
};

const Avatar: React.FC<AvatarProps> = ({
  src,
  alt,
  name,
  size = "base",
  className,
  ...props
}) => {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = !!src && !imageFailed;
  const initials = name ? getInitials(name) : "";
  const label = alt ?? name ?? "avatar";

  return (
    <span className={clsx(styles.avatar, styles[size], className)} {...props}>
      {showImage ? (
        <img
          className={styles.image}
          src={src}
          alt={label}
          onError={() => setImageFailed(true)}
        />
      ) : (
        <span className={styles.fallback} role="img" aria-label={label}>
          {initials || (
            <svg
              className={styles.placeholder}
              viewBox="0 0 24 24"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0 2c-4.42 0-8 2.24-8 5v1a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-1c0-2.76-3.58-5-8-5Z" />
            </svg>
          )}
        </span>
      )}
    </span>
  );
};

export default Avatar;
