import { useState } from "react";
import {
  GoogleAuthProvider,
  signInWithPopup,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "../firebase";
import styles from "./AuthModal.module.css";

const provider = new GoogleAuthProvider();

const AuthModal = ({ close }) => {
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const googleLogin = async () => {
    if (loading) return;
    setLoading(true);
    try {
      await signInWithPopup(auth, provider);
      close();
    } catch (e) {
      alert(e.message);
    }
    setLoading(false);
  };

  const handleSubmit = async () => {
    if (!email || !password) {
      alert("Fill all fields");
      return;
    }

    setLoading(true);
    try {
      isSignup
        ? await createUserWithEmailAndPassword(auth, email, password)
        : await signInWithEmailAndPassword(auth, email, password);
      close();
    } catch (e) {
      alert(e.message);
    }
    setLoading(false);
  };

  return (
    <div className={styles.overlay} onClick={close}>
      <div
        className={styles.modal}
        onClick={(e) => e.stopPropagation()}
      >
        <h2>{isSignup ? "Create Account" : "Welcome Back"}</h2>
        <p className={styles.sub}>
          {isSignup
            ? "Create your account to continue"
            : "Sign in to your account"}
        </p>

        {/* GOOGLE */}
        <button
          className={styles.googleBtn}
          onClick={googleLogin}
        >
          Continue with Google
        </button>

        <div className={styles.divider}>
          <span>OR</span>
        </div>

        <input
          className={styles.input}
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className={styles.input}
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className={styles.submitBtn}
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading
            ? "Please wait..."
            : isSignup
            ? "Sign Up"
            : "Sign In"}
        </button>

        <p
          className={styles.switch}
          onClick={() => setIsSignup(!isSignup)}
        >
          {isSignup
            ? "Already have an account? Sign In"
            : "New user? Create account"}
        </p>
      </div>
    </div>
  );
};

export default AuthModal;
