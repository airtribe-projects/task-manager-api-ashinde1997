const TaskModel = require("../models/taskModel");

function getAllTasks(req, res) {
  let tasksData = TaskModel.getAllTasks();
  res.json(tasksData);
}

function getTaskById(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ success: false, message: "Task id must be a number" });
  }
  const taskDetail = TaskModel.getTaskById(id);
  if (!taskDetail) {
    return res.status(404).json({ success: false, message: "Task not found" });
  }
  res.json(taskDetail);
}

function createTask(req, res) {
  const { title, description, completed } = req.body;
  if (!title || typeof title !== "string" || !description || typeof completed !== "boolean") {
    return res.status(400).json({ success: false, message: "Invalid task data" });
  }
  const taskDetail = TaskModel.createTask({ title, description, completed });
  if (!taskDetail) {
    return res.status(400).json({ success: false, message: "Invalid task data" });
  }
  res.status(201).json(taskDetail);
}

function updateTask(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ success: false, message: "Task id must be a number" });
  }
  const { title, description, completed } = req.body;
  const updatedTask = TaskModel.updateTask(id, { title, description, completed });
  if (updatedTask === null) {
    return res.status(404).json({ success: false, message: "Task not found" });
  }
  if (updatedTask === 'invalid') {
    return res.status(400).json({ success: false, message: "Invalid task data" });
  }
  res.json(updatedTask);
}

function patchTask(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ success: false, message: "Task id must be a number" });
  }
  const { title, description, completed } = req.body;
  const updatedTask = TaskModel.patchTask(id, { title, description, completed });
  if (!updatedTask) {
    return res.status(404).json({ success: false, message: "Task not found" });
  }
  res.json(updatedTask);
}

function deleteTask(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ success: false, message: "Task id must be a number" });
  }
  const deletedTask = TaskModel.deleteTask(id);
  if (!deletedTask) {
    return res.status(404).json({ success: false, message: "Task not found" });
  }
  res.json(deletedTask);
}

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  patchTask,
  deleteTask
};
