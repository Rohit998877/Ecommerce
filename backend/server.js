// backend/server.js
const express = require("express");
const Razorpay = require("razorpay");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const razorpay = new Razorpay({
  key_id: "rzp_test_S6W5M8ZalmYIzp",
  key_secret: "23ov89Xvk8PBAv7chl0wkT35",
});

app.post("/create-order", async (req, res) => {
  const { amount } = req.body;

  const order = await razorpay.orders.create({
    amount: amount * 100, // rupees → paise
    currency: "INR",
    receipt: "receipt_" + Date.now(),
  });

  res.json(order);
});

app.listen(5000, () =>
  console.log("Server running on port 5000")
);
