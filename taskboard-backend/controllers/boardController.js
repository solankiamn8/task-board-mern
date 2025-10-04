const Board = require("../models/Board");
const ActivityLog = require("../models/ActivityLog");
const User = require("../models/User");

const createBoard = async (req, res) => {
  try {
    const { name } = req.body;
    const board = await Board.create({ name, admin: req.user._id, members: [req.user._id] });

    await ActivityLog.create({
      board: board._id,
      user: req.user._id,
      action: "Board created",
      description: `Board "${board.name}" created`
    });

    res.status(201).json(board);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getBoard = async (req, res) => {
  res.json(req.board); // boardMember middleware already attached board
};

const deleteBoard = async (req, res) => {
  try {
    await req.board.remove();
    await ActivityLog.create({
      board: req.board._id,
      user: req.user._id,
      action: "Board deleted",
      description: `Board "${req.board.name}" deleted`
    });
    res.json({ message: "Board deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const inviteMember = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    if (req.board.members.includes(user._id)) {
      return res.status(400).json({ message: "User already a member" });
    }

    req.board.members.push(user._id);
    await req.board.save();

    await ActivityLog.create({
      board: req.board._id,
      user: req.user._id,
      action: "User added to board",
      description: `User "${user.name}" added to board "${req.board.name}"`
    });

    // Real-time
    const io = req.app.get("io");
    io.to(req.board._id.toString()).emit("memberAdded", { userId: user._id, name: user.name });

    res.json({ message: "User invited to board" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { createBoard, getBoard, deleteBoard, inviteMember };
