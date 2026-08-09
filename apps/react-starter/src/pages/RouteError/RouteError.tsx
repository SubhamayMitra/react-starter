import React from "react";
import { isRouteErrorResponse, Link, useRouteError } from "react-router-dom";

import styles from "./RouteError.module.scss";

const getErrorMessage = (error: unknown): string => {
  if (isRouteErrorResponse(error)) {
    return `${error.status} ${error.statusText}`;
  }
  if (error instanceof Error) {
    return error.message;
  }
  return "Something went wrong.";
};

const RouteError: React.FC = () => {
  const error = useRouteError();

  return (
    <div className={styles.routeError}>
      <h1>Oops!</h1>
      <p>{getErrorMessage(error)}</p>
      <Link to="/">Go back home</Link>
    </div>
  );
};

export default RouteError;
