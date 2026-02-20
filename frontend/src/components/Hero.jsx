// src/components/Hero.jsx
import { useState } from "react";
import styles from "./Hero.module.css";

const Hero = ({ onSearch }) => {
  const [query, setQuery] = useState("");

  const handleSearch = () => {
    if (onSearch) {
      onSearch(query);
    }
  };

  return (
    <div className={styles.hero}>
      <h1>Discover Your Style</h1>
      <p>Find the best fashion products</p>

      <div className={styles.searchBox}>
        <input
          type="text"
          placeholder="Search products..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) =>
            e.key === "Enter" && handleSearch()
          }
        />
        <button onClick={handleSearch}>Search</button>
      </div>
    </div>
  );
};

export default Hero;