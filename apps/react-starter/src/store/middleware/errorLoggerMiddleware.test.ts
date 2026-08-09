import {
  configureStore,
  createAsyncThunk,
  createSlice,
} from "@reduxjs/toolkit";

import { errorLoggerMiddleware } from "./errorLoggerMiddleware";

const failingThunk = createAsyncThunk("test/fail", async () => {
  throw new Error("boom");
});

const testSlice = createSlice({
  name: "test",
  initialState: {},
  reducers: {},
});

const buildStore = () =>
  configureStore({
    reducer: { test: testSlice.reducer },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(errorLoggerMiddleware),
  });

describe("errorLoggerMiddleware", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("logs rejected async thunk actions and still forwards them to reducers", async () => {
    const consoleSpy = jest
      .spyOn(console, "error")
      .mockImplementation(() => undefined);
    const store = buildStore();

    await store.dispatch(failingThunk());

    expect(consoleSpy).toHaveBeenCalledWith(
      expect.stringContaining("test/fail/rejected"),
      expect.objectContaining({ message: "boom" }),
    );
  });

  it("does not log non-rejected actions", () => {
    const consoleSpy = jest
      .spyOn(console, "error")
      .mockImplementation(() => undefined);
    const store = buildStore();

    store.dispatch({ type: "test/something" });

    expect(consoleSpy).not.toHaveBeenCalled();
  });
});
