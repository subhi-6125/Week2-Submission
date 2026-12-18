const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    createTodo,
    getTodos,
    getTodoById,
    updateTodo,
    deleteTodo
} = require("../controllers/todoController");

// Protect all Todo routes
router.use(protect);

// CREATE TODO
router.post("/", createTodo);

// GET ALL TODOS
router.get("/", getTodos);

// GET SINGLE TODO
router.get("/:id", getTodoById);

// UPDATE TODO
router.put("/:id", updateTodo);

// DELETE TODO
router.delete("/:id", deleteTodo);

module.exports = router;