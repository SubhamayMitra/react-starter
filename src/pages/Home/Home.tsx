import React from "react";

import { Button, Counter } from "@/components";

import styles from "./Home.module.scss";

const Home: React.FC = () => {
  const handleClick = () => {
    alert("Button clicked!");
  };

  return (
    <div className={styles.homeContainer}>
      <h1 className={styles.homeTitle}>Welcome to the Home Page</h1>
      <h2 className={styles.homeSubtitle}>This is a simple subtitle</h2>
      <div className={styles.homeContent}>
        <p>This is some content for the home page.</p>
      </div>
      <Button onClick={handleClick}>Click Me</Button>
      <Counter />
    </div>
  );
};

export default Home;
