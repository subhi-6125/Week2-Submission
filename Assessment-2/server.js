
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
connectDB();

// Default Route
app.get("/", (req, res) => {
    res.send("Assessment-2 Authentication API is Running Successfully!");
});

// Authentication Routes
app.use("/api/auth", authRoutes);

// Server Port
const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
    console.log(`Assessment-2 Server running on port ${PORT}`);
});
