import { FaShoppingCart, FaUserCircle, FaCommentDots } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import styles from "./Navbar.module.css";

const Navbar = ({ user, openAuth, logout, cartCount }) => {
  const navigate = useNavigate();

  return (
    <nav className={styles.navbar}>
      {/* LOGO */}
      <div className={styles.logo} onClick={() => navigate("/")}>
        🛍️ MyStore
      </div>

      {/* RIGHT */}
      <div className={styles.right}>
        {/* FEEDBACK */}
        <button
          className={styles.feedbackBtn}
          onClick={() => navigate("/feedback")}
        >
          <FaCommentDots /> Feedback
        </button>

        {/* CART */}
        <div className={styles.cart} onClick={() => navigate("/cart")}>
          <FaShoppingCart />
          {cartCount > 0 && <span className={styles.badge}>{cartCount}</span>}
        </div>

        {/* AUTH */}
        {user ? (
          <div className={styles.profile}>
            <FaUserCircle />
            <span>{user.email}</span>
            <button onClick={logout}>Logout</button>
          </div>
        ) : (
          <button className={styles.signInBtn} onClick={openAuth}>
            Sign In
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
