import React from "react";
import { useSelector, useDispatch } from "react-redux";

import "./Counter.module.scss";
import { RootState } from "@/store";
import { decrement, increment } from "@/features/Counter/counterSlice";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

const Button: React.FC<ButtonProps> = ({ children, ...props }) => (
  <button {...props}>{children}</button>
);

const Counter: React.FC = () => {
  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div className="counter">
      <Button className="counter__button" onClick={() => dispatch(decrement())}>
        -
      </Button>
      <h2 className="counter__value">{count}</h2>
      <Button className="counter__button" onClick={() => dispatch(increment())}>
        +
      </Button>
    </div>
  );
};

export default Counter;
