import React, { useEffect, useId, useRef } from "react";
import clsx from "clsx";

import styles from "./CheckBox.module.scss";

export type CheckBoxProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "id" | "type"
> & {
  id?: string;
  label?: string;
  error?: string;
  indeterminate?: boolean;
};

const CheckBox: React.FC<CheckBoxProps> = ({
  id,
  label,
  error,
  indeterminate = false,
  className,
  ...props
}) => {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current!.indeterminate = indeterminate;
  }, [indeterminate]);

  return (
    <div className={styles.field}>
      <label className={styles.wrapper}>
        <input
          ref={inputRef}
          id={inputId}
          type="checkbox"
          className={clsx(styles.checkbox, error && styles.invalid, className)}
          aria-invalid={!!error || undefined}
          aria-describedby={error ? errorId : undefined}
          {...props}
        />
        {label && <span className={styles.label}>{label}</span>}
      </label>
      {error && (
        <p id={errorId} className={styles.errorText}>
          {error}
        </p>
      )}
    </div>
  );
};

export default CheckBox;
