// models/ActivityLog.js
const mongoose = require("mongoose");

const activityLogSchema = new mongoose.Schema({
  board: { type: mongoose.Schema.Types.ObjectId, ref: "Board", required: true },
  task: { type: mongoose.Schema.Types.ObjectId, ref: "Task" }, // optional
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  action: { type: String, required: true }, // e.g., "Task moved"
  description: { type: String }, // e.g., "Task X moved from Todo to In Progress"
}, { timestamps: true });

module.exports = mongoose.model("ActivityLog", activityLogSchema);
