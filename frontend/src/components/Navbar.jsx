// src/components/Navbar.jsx
import { useNavigate } from "react-router-dom";
import styles from "./Navbar.module.css";

const Navbar = ({ onCategoryChange, cartCount, user, logout }) => {
  const navigate = useNavigate();

  const handleCategory = (category) => {
    navigate("/");
    if (onCategoryChange) {
      onCategoryChange(category);
    }
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.logo} onClick={() => navigate("/")}>
        CLOTHING STORE
      </div>

      <ul className={styles.navLinks}>
        <li onClick={() => handleCategory("all")}>Home</li>
        <li onClick={() => handleCategory("jeans")}>Jeans</li>
        <li onClick={() => handleCategory("t-shirt")}>T-Shirt</li>
        <li onClick={() => handleCategory("shirt")}>Shirt</li>
        <li onClick={() => navigate("/feedback")}>Feedback</li>
        <li onClick={() => navigate("/orders")}>History</li>
      </ul>

      <div className={styles.right}>
        <button className={styles.cartBtn} onClick={() => navigate("/cart")}>
          🛒 {cartCount}
        </button>

        {user ? (
          <button className={styles.logoutBtn} onClick={logout}>
            Logout
          </button>
        ) : (
          <button
            className={styles.loginBtn}
            onClick={() => navigate("/login")}
          >
            Sign In
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
