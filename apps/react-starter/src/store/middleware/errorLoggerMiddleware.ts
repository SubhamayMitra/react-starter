import { isRejected, Middleware } from "@reduxjs/toolkit";

export const errorLoggerMiddleware: Middleware = () => (next) => (action) => {
  if (isRejected(action)) {
    // eslint-disable-next-line no-console -- intentional centralized error log
    console.error(`[Redux] ${action.type}`, action.error ?? action.payload);
  }
  return next(action);
};
