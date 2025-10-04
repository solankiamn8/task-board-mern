const Board = require("../models/Board");

const boardMember = async (req, res, next) => {
  const boardId = req.params.boardId || req.body.boardId;
  const board = await Board.findById(boardId);

  if (!board) return res.status(404).json({ message: "Board not found" });

  const isMember = board.members.includes(req.user._id) || board.admin.equals(req.user._id);
  if (!isMember) return res.status(403).json({ message: "Not a member of this board" });

  req.board = board; // attach board for controller use
  next();
};

const boardAdmin = async (req, res, next) => {
  const boardId = req.params.boardId || req.body.boardId;
  const board = await Board.findById(boardId);

  if (!board) return res.status(404).json({ message: "Board not found" });

  if (!board.admin.equals(req.user._id))
    return res.status(403).json({ message: "Only admin can perform this action" });

  req.board = board;
  next();
};

module.exports = { boardMember, boardAdmin };
