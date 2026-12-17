
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");

// ADMIN DASHBOARD
router.get("/dashboard", protect, adminOnly, (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome Admin! You have full access.",
        user: req.user
    });
});

module.exports = router;
