import React from "react";
import { useSelector, useDispatch } from "react-redux";

import { RootState } from "@/store";
import { decrement, increment } from "@/features/Counter/counterSlice";
import Button from "@/components/atoms/Button";

import styles from "./Counter.module.scss";

const Counter: React.FC = () => {
  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div className={styles.counter}>
      <Button
        variant="secondary"
        className={styles.counterButton}
        onClick={() => dispatch(decrement())}
        aria-label="Decrement"
      >
        -
      </Button>
      <h2 className={styles.counterValue}>{count}</h2>
      <Button
        variant="secondary"
        className={styles.counterButton}
        onClick={() => dispatch(increment())}
        aria-label="Increment"
      >
        +
      </Button>
    </div>
  );
};

export default Counter;
