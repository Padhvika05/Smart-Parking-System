const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

// Route files
const authRoutes = require("./routes/auth");
const parkingRoutes = require("./routes/parking");
const userRoutes = require("./routes/user");

// Create app
const app = express();

// ===============================
// MIDDLEWARE
// ===============================
app.use(cors());
app.use(bodyParser.json());

// ===============================
// ROUTES
// ===============================
app.use("/auth", authRoutes);       // login, register
app.use("/parking", parkingRoutes); // slots, summary, free slots
app.use("/user", userRoutes);       // user dashboard stats
const adminRoutes = require("./routes/admin");
app.use("/admin", adminRoutes);
// ===============================
// DEFAULT ROUTE (OPTIONAL)
// ===============================
app.get("/", (req, res) => {
    res.send("Smart Parking Backend is Running");
});

// ===============================
// START SERVER
// ===============================
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});