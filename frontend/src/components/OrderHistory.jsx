import { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";
import { db } from "../firebase";
import jsPDF from "jspdf";
import styles from "./OrderHistory.module.css";

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      const snapshot = await getDocs(collection(db, "orders"));
      const list = snapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        ...docSnap.data(),
      }));
      setOrders(list);
    };

    fetchOrders();
  }, []);

  const safe = (val) => Number(val) || 0;

  /* CANCEL */
  const cancelOrder = async (id) => {
    await deleteDoc(doc(db, "orders", id));
    setOrders((prev) => prev.filter((o) => o.id !== id));
  };

  /* STATUS */
  const updateStatus = async (order) => {
    let next = "Shipped";
    if (order.status === "Shipped") next = "Delivered";

    await updateDoc(doc(db, "orders", order.id), {
      status: next,
    });

    setOrders((prev) =>
      prev.map((o) => (o.id === order.id ? { ...o, status: next } : o)),
    );
  };

  /* PDF */
  const downloadInvoice = (order) => {
    const docPDF = new jsPDF();

    let y = 20;

    docPDF.setFontSize(18);
    docPDF.text("INVOICE", 80, y);

    y += 10;

    docPDF.setFontSize(12);
    docPDF.text(`Name: ${order.customerName}`, 20, y);
    y += 8;

    docPDF.text(`Date: ${order.orderDate}`, 20, y);
    y += 8;

    docPDF.text(`Payment: ${order.paymentMethod}`, 20, y);
    y += 10;

    let total = 0;

    order.items.forEach((item) => {
      const subtotal = safe(item.price) * safe(item.qty);
      total += subtotal;

      docPDF.text(`${item.title} x${item.qty} = ₹${subtotal}`, 20, y);
      y += 8;
    });

    y += 10;
    docPDF.text(`Total: ₹${total}`, 20, y);

    docPDF.save("Invoice.pdf");
  };

  return (
    <div className={styles.container}>
      <h2>🧾 Order History</h2>

      {orders.length === 0 ? (
        <p>No orders found</p>
      ) : (
        orders.map((order) => (
          <div key={order.id} className={styles.card}>
            {/* HEADER */}
            <div className={styles.header}>
              <strong>{order.customerName}</strong>
              <span>{order.orderDate}</span>
            </div>

            {/* PAYMENT */}
            <div className={styles.paymentBox}>
              <span className={styles.method}>
                {order.paymentMethod?.toUpperCase()}
              </span>

              <span
                className={
                  order.paymentStatus === "Paid" ? styles.paid : styles.pending
                }
              >
                {order.paymentStatus}
              </span>
            </div>

            {/* STATUS */}
            <div className={styles.status}>📦 {order.status || "Pending"}</div>

            {/* ITEMS */}
            <div className={styles.items}>
              {order.items.map((item) => (
                <div key={item.id + item.size} className={styles.item}>
                  <img src={item.image} alt="" />
                  <div>
                    <p>{item.title}</p>
                    <small>
                      Size: {item.size} | Qty: {item.qty}
                    </small>
                  </div>
                </div>
              ))}
            </div>

            {/* TOTAL */}
            <h4>Total ₹{safe(order.totalAmount)}</h4>

            {/* BUTTONS */}
            <div className={styles.actions}>
              <button onClick={() => updateStatus(order)}>Update</button>

              <button onClick={() => cancelOrder(order.id)}>Cancel</button>

              <button onClick={() => downloadInvoice(order)}>Invoice</button>

              <button onClick={() => setSelectedOrder(order)}>Details</button>
            </div>
          </div>
        ))
      )}

      {/* 🔥 DETAILS POPUP */}
      {selectedOrder && (
        <div className={styles.overlay}>
          <div className={styles.popup}>
            <h3>📦 Order Details</h3>

            {/* CUSTOMER */}
            <div className={styles.detailSection}>
              <p>
                <strong>Name:</strong> {selectedOrder.customerName}
              </p>
              <p>
                <strong>Date:</strong> {selectedOrder.orderDate}
              </p>
            </div>

            {/* PAYMENT */}
            <div className={styles.detailSection}>
              <p>
                <strong>Payment:</strong>{" "}
                {selectedOrder.paymentMethod?.toUpperCase()}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                {selectedOrder.paymentStatus === "Paid"
                  ? "✅ Paid"
                  : "🕐 Pending"}
              </p>
            </div>

            {/* ITEMS */}
            <div className={styles.itemsBox}>
              {selectedOrder.items.map((item) => {
                const subtotal = safe(item.price) * safe(item.qty);

                return (
                  <div key={item.id + item.size} className={styles.popupItem}>
                    <img src={item.image} alt="" />

                    <div>
                      <p className={styles.itemTitle}>{item.title}</p>
                      <p>Size: {item.size}</p>
                      <p>Qty: {item.qty}</p>
                      <p>Price: ₹{safe(item.price)}</p>
                      <p>Subtotal: ₹{subtotal}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* TOTAL FIX */}
            <div className={styles.totalBox}>
              Total Amount: ₹
              {selectedOrder.items.reduce(
                (sum, item) => sum + safe(item.price) * safe(item.qty),
                0,
              )}
            </div>

            <button onClick={() => setSelectedOrder(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderHistory;
