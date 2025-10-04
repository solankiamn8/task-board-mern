const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const { boardAdmin, boardMember } = require("../middleware/boardMiddleware");
const {
  createBoard,
  getBoard,
  deleteBoard,
  inviteMember
} = require("../controllers/boardController");

const router = express.Router();

router.post("/", protect, createBoard); // create board
router.get("/:boardId", protect, boardMember, getBoard); // get board info
router.delete("/:boardId", protect, boardAdmin, deleteBoard); // admin-only delete
router.post("/:boardId/invite", protect, boardAdmin, inviteMember); // admin-only invite

module.exports = router;
