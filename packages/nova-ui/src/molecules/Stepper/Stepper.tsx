import React from "react";
import clsx from "clsx";

import Button from "../../atoms/Button/Button";
import Input from "../../atoms/Input/Input";

import styles from "./Stepper.module.scss";

export interface StepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
  disabled?: boolean;
  className?: string;
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const Stepper: React.FC<StepperProps> = ({
  value,
  onChange,
  min = -Infinity,
  max = Infinity,
  step = 1,
  label,
  disabled = false,
  className,
}) => {
  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.value === "") {
      return;
    }
    onChange(clamp(Number(event.target.value), min, max));
  };

  return (
    <div className={clsx(styles.stepper, className)}>
      {label && <span className={styles.label}>{label}</span>}
      <div className={styles.controls}>
        <Button
          type="button"
          variant="secondary"
          className={styles.button}
          onClick={() => onChange(clamp(value - step, min, max))}
          disabled={disabled || value <= min}
          aria-label="Decrement"
        >
          -
        </Button>
        <Input
          className={styles.input}
          type="number"
          inputMode="numeric"
          value={value}
          onChange={handleInputChange}
          min={min === -Infinity ? undefined : min}
          max={max === Infinity ? undefined : max}
          step={step}
          disabled={disabled}
          aria-label={label ?? "Value"}
        />
        <Button
          type="button"
          variant="secondary"
          className={styles.button}
          onClick={() => onChange(clamp(value + step, min, max))}
          disabled={disabled || value >= max}
          aria-label="Increment"
        >
          +
        </Button>
      </div>
    </div>
  );
};

export default Stepper;
