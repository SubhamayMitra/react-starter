import React from "react";

import Button from "../../atoms/Button/Button";

import styles from "./Counter.module.scss";

export interface CounterProps {
  value: number;
  onIncrement: () => void;
  onDecrement: () => void;
}

const Counter: React.FC<CounterProps> = ({
  value,
  onIncrement,
  onDecrement,
}) => (
  <div className={styles.counter}>
    <Button
      variant="secondary"
      className={styles.counterButton}
      onClick={onDecrement}
      aria-label="Decrement"
    >
      -
    </Button>
    <h2 className={styles.counterValue}>{value}</h2>
    <Button
      variant="secondary"
      className={styles.counterButton}
      onClick={onIncrement}
      aria-label="Increment"
    >
      +
    </Button>
  </div>
);

export default Counter;
