const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const vendorRoutes = require("./routes/vendorRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Connected");
  })
  .catch((err) => {
    console.log("❌ MongoDB Error:", err);
  });

// Home Route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "VendorBridge Backend Running 🚀",
  });
});

// Health Check Route
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    status: "Server Running",
    database: "Connected",
  });
});

// Auth Routes
app.use("/api/auth", authRoutes);

// Vendor Routes
app.use("/api/vendors", vendorRoutes);

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});