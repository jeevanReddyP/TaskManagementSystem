const Task = require("../models/task.model");


const createTask = async (req, res) => {
  try {
    const existing = await Task.findOne({ title: req.body.title });
    if (existing) {
      return res.status(409).json({ message: "Title already exists" });
    }
    const task = new Task(req.body);
    await task.save();
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
const getTasks = async (req, res) => {
  try {
    const filter = {};
    if (req.query.priority) filter.priority = req.query.priority;
    if (req.query.isCompleted !== undefined)
      filter.isCompleted = req.query.isCompleted === "true";

    const tasks = await Task.find(filter);
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
const updateTask = async (req, res) => {
  try {
    const updates = req.body;

    if (updates.isCompleted === true) {
      updates.completionDate = new Date();
    }

    const updatedTask = await Task.findByIdAndUpdate(req.params.id, updates, {
      new: true
    });

    if (!updatedTask) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json(updatedTask);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
const deleteTasks = async (req, res) => {
  try {
    const { priority } = req.query;
    if (!priority) {
      return res
        .status(400)
        .json({ message: "Priority query param is required" });
    }
    const result = await Task.deleteMany({ priority });
    res.json({ message: `${result.deletedCount} tasks deleted.` });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  createTask,
  getTasks,
  updateTask,
  deleteTasks
};
