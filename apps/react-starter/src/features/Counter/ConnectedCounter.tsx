import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { Counter } from "nova-ui";

import { RootState } from "@/store";

import { decrement, increment } from "./counterSlice";

// Wires NovaUI's presentational Counter to this app's Redux store. NovaUI
// itself has no dependency on Redux — this connection lives here, in the app.
const ConnectedCounter: React.FC = () => {
  const value = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <Counter
      value={value}
      onIncrement={() => dispatch(increment())}
      onDecrement={() => dispatch(decrement())}
    />
  );
};

export default ConnectedCounter;
