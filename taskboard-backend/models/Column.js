const mongoose = require("mongoose");

const columnSchema = new mongoose.Schema(
  {
    name: { type: String, required: true }, // "Todo", "In-Progress", "Done"
    board: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Board",
      required: true,
    },
    tasks: [{ type: mongoose.Schema.Types.ObjectId, ref: "Task" }],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Column", columnSchema);
