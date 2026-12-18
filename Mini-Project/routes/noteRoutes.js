
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    createNote,
    getNotes,
    getNoteById,
    updateNote,
    deleteNote
} = require("../controllers/noteController");

// All routes below require authentication
router.use(protect);

// CREATE NOTE
router.post("/", createNote);

// GET ALL NOTES
router.get("/", getNotes);

// GET SINGLE NOTE
router.get("/:id", getNoteById);

// UPDATE NOTE
router.put("/:id", updateNote);

// DELETE NOTE
router.delete("/:id", deleteNote);

module.exports = router;
