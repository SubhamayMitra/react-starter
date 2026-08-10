import React, { useId } from "react";
import clsx from "clsx";

import styles from "./Input.module.scss";

export type InputProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "id"
> & {
  id?: string;
  label?: string;
  error?: string;
  helperText?: string;
};

const Input: React.FC<InputProps> = ({
  id,
  label,
  error,
  helperText,
  className,
  "aria-describedby": ariaDescribedBy,
  ...props
}) => {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const helperId = `${inputId}-helper`;
  const errorId = `${inputId}-error`;
  const describedBy =
    clsx(ariaDescribedBy, error && errorId, !error && helperText && helperId) ||
    undefined;

  return (
    <div className={styles.field}>
      {label && (
        <label className={styles.label} htmlFor={inputId}>
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={clsx(styles.input, error && styles.invalid, className)}
        aria-invalid={!!error || undefined}
        aria-describedby={describedBy}
        {...props}
      />
      {error ? (
        <p id={errorId} className={styles.errorText}>
          {error}
        </p>
      ) : (
        helperText && (
          <p id={helperId} className={styles.helperText}>
            {helperText}
          </p>
        )
      )}
    </div>
  );
};

export default Input;
