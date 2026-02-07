// src/backend/saveOrder.js
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase";
import { auth } from "../firebase";

const saveOrder = async (cart, totalAmount) => {
  const user = auth.currentUser;
  if (!user) return;

  await addDoc(collection(db, "orders"), {
    userId: user.uid,
    email: user.email,
    items: cart,
    totalAmount,
    status: "placed",
    createdAt: new Date(),
  });
};

export default saveOrder;
