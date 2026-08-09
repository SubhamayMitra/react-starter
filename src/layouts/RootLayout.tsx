import React from "react";
import { Link, Outlet } from "react-router-dom";

import "./RootLayout.module.scss";

const RootLayout: React.FC = () => {
  return (
    <div className="app-shell">
      <header className="app-header">
        <Link to="/" className="app-title">
          React Starter
        </Link>
        <nav className="app-nav">
          <Link to="/">Home</Link>
        </nav>
      </header>
      <main className="app-main">
        <Outlet />
      </main>
    </div>
  );
};

export default RootLayout;
