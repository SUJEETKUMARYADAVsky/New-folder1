const express = require("express");
const path = require("path");
const {
  getAllTasks,
  createTask,
  updateTaskCompletion,
  deleteTask,
} = require("./taskStore");

const app = express();
const PORT = process.env.PORT || 3000;

const sendSuccess = (res, statusCode, data) => {
  return res.status(statusCode).json({
    success: true,
    data,
    error: null,
  });
};

const sendError = (res, statusCode, message) => {
  return res.status(statusCode).json({
    success: false,
    data: null,
    error: { message },
  });
};

app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "public")));

app.get("/health", (req, res) => {
  return sendSuccess(res, 200, { message: "Server is running" });
});

app.get("/tasks", async (req, res) => {
  try {
    const tasks = await getAllTasks();
    return sendSuccess(res, 200, tasks);
  } catch (error) {
    return sendError(res, 500, "Failed to fetch tasks");
  }
});

app.post("/tasks", async (req, res) => {
  try {
    const { title } = req.body;

    if (typeof title !== "string" || title.trim().length === 0) {
      return sendError(res, 400, "Title is required");
    }

    const newTask = await createTask(title.trim());
    return sendSuccess(res, 201, newTask);
  } catch (error) {
    return sendError(res, 500, "Failed to create task");
  }
});

app.patch("/tasks/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { completed } = req.body;

    if (typeof completed !== "boolean") {
      return sendError(res, 400, "completed must be a boolean");
    }

    const updatedTask = await updateTaskCompletion(id, completed);

    if (!updatedTask) {
      return sendError(res, 404, "Task not found");
    }

    return sendSuccess(res, 200, updatedTask);
  } catch (error) {
    return sendError(res, 500, "Failed to update task");
  }
});

app.delete("/tasks/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const removed = await deleteTask(id);

    if (!removed) {
      return sendError(res, 404, "Task not found");
    }

    return sendSuccess(res, 200, { id });
  } catch (error) {
    return sendError(res, 500, "Failed to delete task");
  }
});

app.use((req, res, next) => {
  if (req.path.startsWith("/tasks") || req.path === "/health") {
    return sendError(res, 404, "Endpoint not found");
  }

  return next();
});

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Task Manager server running on http://localhost:${PORT}`);
});
