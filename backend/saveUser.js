// src/backend/saveUser.js
import { doc, setDoc } from "firebase/firestore";
import { db } from "../firebase";

const saveUser = async (user) => {
  if (!user) return;

  await setDoc(doc(db, "users", user.uid), {
    name: user.displayName || "User",
    email: user.email,
    photo: user.photoURL,
    createdAt: new Date(),
  });
};

export default saveUser;
