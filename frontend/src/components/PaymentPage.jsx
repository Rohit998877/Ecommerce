import { useLocation, useNavigate } from "react-router-dom";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase";
import { useState } from "react";
import styles from "./PaymentPage.module.css";

const PaymentPage = ({ clearCart }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const data = location.state;

  const [method, setMethod] = useState("");
  const [loading, setLoading] = useState(false);
  const [isPopup, setIsPopup] = useState(false);

  const [upi, setUpi] = useState("");
  const [card, setCard] = useState({
    number: "",
    name: "",
    expiry: "",
    cvv: "",
  });

  const safe = (val) => Number(val) || 0;

  if (!data) return <h2 style={{ textAlign: "center" }}>No order data</h2>;

  const total = data.cart.reduce(
    (sum, i) => sum + safe(i.price) * safe(i.qty),
    0,
  );

  const handlePayment = async () => {
    if (!method) return alert("Select payment method");

    if (method === "upi" && !upi) return alert("Enter UPI ID");

    if (
      (method === "debit" || method === "credit") &&
      (!card.number || !card.name || !card.expiry || !card.cvv)
    ) {
      return alert("Fill all card details");
    }

    try {
      setLoading(true);

      await new Promise((res) => setTimeout(res, 2000));

      const cleanItems = data.cart.map((item) => ({
        ...item,
        price: safe(item.price),
        qty: safe(item.qty),
      }));

      await addDoc(collection(db, "orders"), {
        ...data.form,
        items: cleanItems,
        totalAmount: total,
        paymentMethod: method,
        paymentStatus: method === "cod" ? "Pending" : "Paid",
        status: method === "cod" ? "Pending" : "Confirmed",
        orderDate: new Date().toLocaleString(),
      });

      clearCart && clearCart();
      setIsPopup(true);
    } catch (err) {
      alert("Payment Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className={styles.container}>
        <div className={styles.card}>
          <h2>💳 Secure Payment</h2>

          {/* PRODUCTS */}
          <div className={styles.productList}>
            {data.cart.map((item) => (
              <div key={item.id + item.size} className={styles.item}>
                <img src={item.image} alt="" />
                <div>
                  <p className={styles.title}>{item.title}</p>
                  <small>
                    Size: {item.size} × {item.qty}
                  </small>
                  <p>₹{safe(item.price)}</p>
                  <p className={styles.subtotal}>
                    Subtotal ₹{safe(item.price) * safe(item.qty)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <h3 className={styles.total}>Total ₹{total}</h3>

          {/* PAYMENT OPTIONS */}
          <div className={styles.options}>
            <div
              onClick={() => setMethod("cod")}
              className={`${styles.option} ${
                method === "cod" ? styles.active : ""
              }`}
            >
              <strong>🚚 Cash on Delivery</strong>
              <p>Pay after delivery</p>
            </div>

            <div
              onClick={() => setMethod("upi")}
              className={`${styles.option} ${
                method === "upi" ? styles.active : ""
              }`}
            >
              <strong>📱 UPI Payment</strong>
              <p>GPay / PhonePe / Paytm</p>
            </div>

            <div
              onClick={() => setMethod("debit")}
              className={`${styles.option} ${
                method === "debit" ? styles.active : ""
              }`}
            >
              <strong>💳 Debit Card</strong>
              <p>Visa / RuPay</p>
            </div>

            <div
              onClick={() => setMethod("credit")}
              className={`${styles.option} ${
                method === "credit" ? styles.active : ""
              }`}
            >
              <strong>💳 Credit Card</strong>
              <p>Secure payment</p>
            </div>
          </div>

          {/* COD INFO */}
          {method === "cod" && (
            <div className={styles.codBox}>
              📦 Pay ₹{total} at delivery (3-5 days)
            </div>
          )}

          {/* UPI */}
          {method === "upi" && (
            <div className={styles.upiBox}>
              <div className={styles.upiApps}>
                <div>📲 GPay</div>
                <div>📲 PhonePe</div>
                <div>📲 Paytm</div>
              </div>

              <input
                className={styles.input}
                placeholder="Enter UPI ID"
                value={upi}
                onChange={(e) => setUpi(e.target.value)}
              />
            </div>
          )}

          {/* CARD */}
          {(method === "debit" || method === "credit") && (
            <div className={styles.cardForm}>
              <input
                placeholder="Card Number"
                maxLength="16"
                onChange={(e) => setCard({ ...card, number: e.target.value })}
              />
              <input
                placeholder="Name on Card"
                onChange={(e) => setCard({ ...card, name: e.target.value })}
              />
              <input
                placeholder="MM/YY"
                onChange={(e) => setCard({ ...card, expiry: e.target.value })}
              />
              <input
                placeholder="CVV"
                type="password"
                maxLength="3"
                onChange={(e) => setCard({ ...card, cvv: e.target.value })}
              />
            </div>
          )}

          {/* BUTTON */}
          <button
            onClick={handlePayment}
            className={styles.payBtn}
            disabled={loading}
          >
            {loading
              ? "Processing..."
              : method === "cod"
                ? "Place Order"
                : `Pay ₹${total}`}
          </button>
        </div>
      </div>

      {/* POPUP */}
      {isPopup && (
        <div className={styles.overlay}>
          <div className={styles.popup}>
            <h2>🎉 Order Confirmed</h2>
            <p>Payment Successful</p>

            <button onClick={() => navigate("/orders")}>View Orders</button>

            <button onClick={() => navigate("/")}>Continue Shopping</button>
          </div>
        </div>
      )}
    </>
  );
};

export default PaymentPage;
