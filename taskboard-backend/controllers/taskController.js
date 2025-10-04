const Task = require("../models/Task");
const Column = require("../models/Column");
const ActivityLog = require("../models/ActivityLog");

const createTask = async (req, res) => {
  try {
    const { title, description, assignedTo, columnId } = req.body;

    const task = await Task.create({
      title,
      description,
      assignedTo,
      column: columnId,
      board: req.board._id
    });

    // Push task into column
    const column = await Column.findById(columnId);
    column.tasks.push(task._id);
    await column.save();

    // Activity log
    await ActivityLog.create({
      board: req.board._id,
      task: task._id,
      user: req.user._id,
      action: "Task created",
      description: `Task "${task.title}" created in column "${column.name}"`
    });

    // Real-time update via Socket.IO
    const io = req.app.get("io");
    io.to(req.board._id.toString()).emit("taskCreated", task);

    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const updateTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.taskId);
    if (!task) return res.status(404).json({ message: "Task not found" });

    const { title, description, assignedTo, dueDate } = req.body;

    if (title) task.title = title;
    if (description) task.description = description;
    if (assignedTo) task.assignedTo = assignedTo;
    if (dueDate) task.dueDate = dueDate;

    await task.save();

    // Log
    await ActivityLog.create({
      board: task.board,
      task: task._id,
      user: req.user._id,
      action: "Task updated",
      description: `Task "${task.title}" updated`
    });

    // Real-time
    const io = req.app.get("io");
    io.to(task.board.toString()).emit("taskUpdated", task);

    res.json(task);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const moveTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.taskId);
    if (!task) return res.status(404).json({ message: "Task not found" });

    const { destColumnId } = req.body;

    const sourceColumn = await Column.findById(task.column);
    const destColumn = await Column.findById(destColumnId);

    // Validate both columns belong to same board
    if (!sourceColumn.board.equals(req.board._id) || !destColumn.board.equals(req.board._id)) {
      return res.status(400).json({ message: "Columns must belong to the same board" });
    }

    // Move task
    sourceColumn.tasks.pull(task._id);
    destColumn.tasks.push(task._id);
    await sourceColumn.save();
    await destColumn.save();

    task.column = destColumnId;
    await task.save();

    // Activity log
    await ActivityLog.create({
      board: req.board._id,
      task: task._id,
      user: req.user._id,
      action: "Task moved",
      description: `Task "${task.title}" moved from "${sourceColumn.name}" to "${destColumn.name}"`
    });

    // Real-time update
    const io = req.app.get("io");
    io.to(req.board._id.toString()).emit("taskMoved", task);

    res.json(task);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.taskId);
    if (!task) return res.status(404).json({ message: "Task not found" });

    const column = await Column.findById(task.column);
    column.tasks.pull(task._id);
    await column.save();

    await task.remove();

    await ActivityLog.create({
      board: req.board._id,
      task: task._id,
      user: req.user._id,
      action: "Task deleted",
      description: `Task "${task.title}" deleted`
    });

    const io = req.app.get("io");
    io.to(req.board._id.toString()).emit("taskDeleted", task._id);

    res.json({ message: "Task deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { createTask, updateTask, moveTask, deleteTask };
