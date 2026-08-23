import React, { useId, useState } from "react";
import clsx from "clsx";

import styles from "./Slider.module.scss";

export type SliderProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "id" | "type" | "value" | "defaultValue" | "onChange" | "min" | "max" | "step"
> & {
  id?: string;
  label?: string;
  error?: string;
  helperText?: string;
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  onChange?: (value: number) => void;
  // Shows the current numeric value next to the label, formatted by
  // `formatValue` if provided (e.g. as a percentage or with a unit).
  showValue?: boolean;
  formatValue?: (value: number) => string;
};

// A native <input type="range"> (for its built-in keyboard, touch, and
// screen-reader support) restyled to match the design tokens, with the
// same label/error/helperText shape as Input.
const Slider: React.FC<SliderProps> = ({
  id,
  label,
  error,
  helperText,
  value,
  defaultValue = 0,
  min = 0,
  max = 100,
  step = 1,
  onChange,
  showValue = false,
  formatValue,
  className,
  disabled,
  "aria-describedby": ariaDescribedBy,
  ...props
}) => {
  const generatedId = useId();
  const sliderId = id ?? generatedId;
  const helperId = `${sliderId}-helper`;
  const errorId = `${sliderId}-error`;
  const describedBy =
    clsx(ariaDescribedBy, error && errorId, !error && helperText && helperId) ||
    undefined;

  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState(defaultValue);
  const currentValue = isControlled ? value : internalValue;
  const percent = max === min ? 0 : ((currentValue - min) / (max - min)) * 100;

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const next = Number(event.target.value);
    if (!isControlled) {
      setInternalValue(next);
    }
    onChange?.(next);
  };

  return (
    <div className={clsx(styles.field, className)}>
      {(label || showValue) && (
        <div className={styles.header}>
          {label && (
            <label className={styles.label} htmlFor={sliderId}>
              {label}
            </label>
          )}
          {showValue && (
            <span className={styles.value}>
              {formatValue ? formatValue(currentValue) : currentValue}
            </span>
          )}
        </div>
      )}
      <input
        id={sliderId}
        type="range"
        className={clsx(styles.slider, error && styles.invalid)}
        style={{ "--slider-percent": `${percent}%` } as React.CSSProperties}
        min={min}
        max={max}
        step={step}
        value={currentValue}
        onChange={handleChange}
        disabled={disabled}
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

export default Slider;
