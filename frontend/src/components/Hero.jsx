import { useState } from "react";
import styles from "./Hero.module.css";

const Hero = ({ onSearch }) => {
  const [query, setQuery] = useState("");

  return (
    <section className={styles.hero}>
      <h1>Find Your Perfect Outfit</h1>
      <p>Top brands • Best prices</p>

      <div className={styles.searchBox}>
        <input
          placeholder="Search..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onSearch(query)}
        />
        <button onClick={() => onSearch(query)}>Search</button>
      </div>
    </section>
  );
};

export default Hero;
