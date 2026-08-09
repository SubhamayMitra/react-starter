import counterReducer, {
  increment,
  decrement,
  incrementByAmount,
} from "./counterSlice";

describe("counterSlice", () => {
  it("should return the initial state", () => {
    expect(counterReducer(undefined, { type: "unknown" })).toEqual({
      value: 0,
    });
  });

  it("should handle increment", () => {
    const initialState = { value: 0 };
    expect(counterReducer(initialState, increment())).toEqual({ value: 1 });
  });

  it("should handle decrement", () => {
    const initialState = { value: 2 };
    expect(counterReducer(initialState, decrement())).toEqual({ value: 1 });
  });

  it("should handle incrementByAmount with positive number", () => {
    const initialState = { value: 5 };
    expect(counterReducer(initialState, incrementByAmount(3))).toEqual({
      value: 8,
    });
  });

  it("should handle incrementByAmount with negative number", () => {
    const initialState = { value: 5 };
    expect(counterReducer(initialState, incrementByAmount(-2))).toEqual({
      value: 3,
    });
  });

  it("should handle multiple actions in sequence", () => {
    let state = { value: 0 };
    state = counterReducer(state, increment());
    state = counterReducer(state, incrementByAmount(4));
    state = counterReducer(state, decrement());
    expect(state).toEqual({ value: 4 });
  });
});
