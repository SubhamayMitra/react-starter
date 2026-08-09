import { configureStore } from "@reduxjs/toolkit";

import counterReducer from "@/features/Counter/counterSlice";

import { errorLoggerMiddleware } from "./middleware/errorLoggerMiddleware";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(errorLoggerMiddleware),
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
