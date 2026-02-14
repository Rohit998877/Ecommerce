import { useState } from "react";
import styles from "./CheckoutPage.module.css";

const CheckoutPage = ({ cart, onFinish }) => {
  const [step, setStep] = useState(1);

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className={styles.page}>
      {/* ===== STEPS BAR ===== */}
      <div className={styles.steps}>
        <span className={step >= 1 ? styles.active : ""}>Cart</span>
        <span className={step >= 2 ? styles.active : ""}>Address</span>
        <span className={step >= 3 ? styles.active : ""}>Payment</span>
        <span className={step === 4 ? styles.active : ""}>Done</span>
      </div>

      {/* ===== ADDRESS ===== */}
      {step === 1 && (
        <div className={styles.card}>
          <h2>Delivery Address</h2>

          <input placeholder="Full Name" />
          <input placeholder="Mobile Number" />
          <textarea placeholder="Full Address" />

          <button onClick={() => setStep(2)}>
            Continue to Payment
          </button>
        </div>
      )}

      {/* ===== PAYMENT ===== */}
      {step === 2 && (
        <div className={styles.card}>
          <h2>Payment</h2>

          <div className={styles.paymentOption}>
            <input type="radio" checked readOnly />
            <label>Cash on Delivery</label>
          </div>

          <p className={styles.total}>
            Total Amount: ₹{total}
          </p>

          <button onClick={() => setStep(3)}>
            Pay & Place Order
          </button>
        </div>
      )}

      {/* ===== DONE ===== */}
      {step === 3 && (
        <div className={styles.success}>
          <h2>🎉 Order Placed Successfully</h2>
          <p>Your order has been placed.</p>

          <button
            className={styles.doneBtn}
            onClick={onFinish}
          >
            Continue Shopping
          </button>
        </div>
      )}
    </div>
  );
};

export default CheckoutPage;
