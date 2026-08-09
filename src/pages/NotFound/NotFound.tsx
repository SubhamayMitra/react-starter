import React from "react";
import { Link } from "react-router-dom";

import "./NotFound.module.scss";

const NotFound: React.FC = () => (
  <div className="not-found">
    <h1>404</h1>
    <p>The page you are looking for does not exist.</p>
    <Link to="/">Go back home</Link>
  </div>
);

export default NotFound;
