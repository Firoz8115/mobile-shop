const mongoose = require("mongoose");
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const productRoutes = require("./routes/productRoutes");

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB Connect
mongoose
  .connect("mongodb://127.0.0.1:27017/test")
  .then(() => console.log("DB is connected successfully"))
  .catch((err) => console.log("DB connection error:", err.message));

// Home Route
app.get("/", (req, res) => {
  res.send("Mobile E-commerce Backend is Running!");
});

// Test POST Route
app.post("/test", (req, res) => {
  console.log("TEST BODY:", req.body);

  res.status(200).json({
    received: req.body,
  });
});

// Product Routes
app.use("/api/products", productRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});