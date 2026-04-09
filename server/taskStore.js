const fs = require("fs/promises");
const path = require("path");

const DATA_FILE = path.join(__dirname, "..", "data", "tasks.json");

const readTasks = async () => {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    if (error.code === "ENOENT") {
      return [];
    }
    throw error;
  }
};

const writeTasks = async (tasks) => {
  const payload = JSON.stringify(tasks, null, 2);
  await fs.writeFile(DATA_FILE, payload, "utf8");
};

const generateId = () => {
  return `${Date.now()}-${Math.random().toString(16).slice(2, 10)}`;
};

const getAllTasks = async () => {
  return readTasks();
};

const createTask = async (title) => {
  const tasks = await readTasks();
  const newTask = {
    id: generateId(),
    title,
    completed: false,
    createdAt: new Date().toISOString(),
  };

  const updatedTasks = [newTask, ...tasks];
  await writeTasks(updatedTasks);
  return newTask;
};

const updateTaskCompletion = async (id, completed) => {
  const tasks = await readTasks();
  const taskIndex = tasks.findIndex((task) => task.id === id);

  if (taskIndex === -1) {
    return null;
  }

  const updatedTask = {
    ...tasks[taskIndex],
    completed,
  };

  const updatedTasks = [...tasks];
  updatedTasks[taskIndex] = updatedTask;

  await writeTasks(updatedTasks);
  return updatedTask;
};

const deleteTask = async (id) => {
  const tasks = await readTasks();
  const exists = tasks.some((task) => task.id === id);

  if (!exists) {
    return false;
  }

  const updatedTasks = tasks.filter((task) => task.id !== id);
  await writeTasks(updatedTasks);
  return true;
};

module.exports = {
  getAllTasks,
  createTask,
  updateTaskCompletion,
  deleteTask,
};
