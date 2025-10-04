const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const { boardMember } = require("../middleware/boardMiddleware");
const {
  createTask,
  updateTask,
  moveTask,
  deleteTask
} = require("../controllers/taskController");

const router = express.Router();

// All routes require board membership
router.post("/", protect, boardMember, createTask); // create task
router.patch("/:taskId", protect, boardMember, updateTask); // update task
router.patch("/:taskId/move", protect, boardMember, moveTask); // drag/drop
router.delete("/:taskId", protect, boardMember, deleteTask); // delete task

module.exports = router;
