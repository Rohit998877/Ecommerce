import { useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";
import styles from "./Feedback.module.css";

const Feedback = () => {
  const initialForm = {
    name: "",
    email: "",
    rating: "5",
    message: "",
  };

  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      alert("Please fill all required fields");
      return;
    }

    setLoading(true);
    setSuccess(false);

    try {
      await addDoc(collection(db, "feedbacks"), {
        name: form.name,
        email: form.email,
        rating: Number(form.rating),
        message: form.message,
        createdAt: serverTimestamp(),
      });

      // ✅ CLEAN FORM AFTER SUBMIT
      setForm(initialForm);
      setSuccess(true);
    } catch (error) {
      console.error("Firestore Error:", error);
      alert("Failed to submit feedback");
    }

    setLoading(false);
  };

  return (
    <div className={styles.page}>
      <h2>💬 Feedback</h2>
      <p>Your feedback helps us improve</p>

      {success && (
        <div className={styles.success}>
          ✅ Feedback submitted successfully!
        </div>
      )}

      <form onSubmit={handleSubmit} className={styles.form}>
        <input
          name="name"
          placeholder="Your Name *"
          value={form.name}
          onChange={handleChange}
        />

        <input
          name="email"
          type="email"
          placeholder="Your Email *"
          value={form.email}
          onChange={handleChange}
        />

        <select name="rating" value={form.rating} onChange={handleChange}>
          <option value="5">⭐⭐⭐⭐⭐ Excellent</option>
          <option value="4">⭐⭐⭐⭐ Good</option>
          <option value="3">⭐⭐⭐ Average</option>
          <option value="2">⭐⭐ Poor</option>
          <option value="1">⭐ Very Bad</option>
        </select>

        <textarea
          name="message"
          rows="4"
          placeholder="Your feedback *"
          value={form.message}
          onChange={handleChange}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Submit Feedback"}
        </button>
      </form>
    </div>
  );
};

export default Feedback;
