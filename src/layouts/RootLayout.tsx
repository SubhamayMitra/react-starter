import React from "react";
import { Link, Outlet } from "react-router-dom";

import styles from "./RootLayout.module.scss";

const RootLayout: React.FC = () => {
  return (
    <div className={styles.appShell}>
      <header className={styles.appHeader}>
        <Link to="/" className={styles.appTitle}>
          React Starter
        </Link>
        <nav className={styles.appNav}>
          <Link to="/">Home</Link>
        </nav>
      </header>
      <main className={styles.appMain}>
        <Outlet />
      </main>
    </div>
  );
};

export default RootLayout;
