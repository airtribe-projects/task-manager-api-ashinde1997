const fs = require('fs');
const path = require('path');
const TASKS_FILE_PATH = path.join(__dirname, '../task.json');

function readTasksFromFile() {
  const fileData = fs.readFileSync(TASKS_FILE_PATH, 'utf-8');
  return JSON.parse(fileData).tasks;
}

function writeTasksToFile(tasks) {
  const fileData = { tasks };
  fs.writeFileSync(TASKS_FILE_PATH, JSON.stringify(fileData, null, 2));
}

function getAllTasks() {
  return readTasksFromFile();
}

function getTaskById(id) {
  const tasks = readTasksFromFile();
  return tasks.find((task) => task.id === id);
}

function createTask({ title, description, completed }) {
  if (!title || typeof title !== 'string' || !description || typeof completed !== 'boolean') {
    return null;
  }
  const tasks = readTasksFromFile();
  const nextId = tasks.length > 0 ? Math.max(...tasks.map((task) => task.id)) + 1 : 1;
  const newTask = {
    id: nextId,
    title,
    description,
    completed,
  };
  tasks.push(newTask);
  writeTasksToFile(tasks);
  return newTask;
}

function updateTask(id, updates) {
  const tasks = readTasksFromFile();
  const taskIndex = tasks.findIndex((task) => task.id === id);
  if (taskIndex === -1) return null;
  if (!updates.title || typeof updates.title !== 'string' || !updates.description || typeof updates.completed !== 'boolean') {
    return 'invalid';
  }
  tasks[taskIndex] = { ...tasks[taskIndex], ...updates };
  writeTasksToFile(tasks);
  return tasks[taskIndex];
}

function patchTask(id, updates) {
  const tasks = readTasksFromFile();
  const taskIndex = tasks.findIndex((task) => task.id === id);
  if (taskIndex === -1) return null;
  tasks[taskIndex] = { ...tasks[taskIndex], ...updates };
  writeTasksToFile(tasks);
  return tasks[taskIndex];
}

function deleteTask(id) {
  const tasks = readTasksFromFile();
  const taskIndex = tasks.findIndex((task) => task.id === id);
  if (taskIndex === -1) return null;
  const deletedTask = tasks.splice(taskIndex, 1)[0];
  writeTasksToFile(tasks);
  return deletedTask;
}

module.exports = { getAllTasks, getTaskById, createTask, updateTask, patchTask, deleteTask };
