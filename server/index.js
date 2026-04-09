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

app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "public")));

app.get("/health", (req, res) => {
  res.json({ success: true, message: "Server is running" });
});

app.get("/tasks", async (req, res) => {
  try {
    const tasks = await getAllTasks();
    res.json({ success: true, data: tasks });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Failed to fetch tasks",
    });
  }
});

app.post("/tasks", async (req, res) => {
  try {
    const { title } = req.body;

    if (typeof title !== "string" || title.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: "Title is required",
      });
    }

    const newTask = await createTask(title.trim());
    return res.status(201).json({
      success: true,
      data: newTask,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: "Failed to create task",
    });
  }
});

app.patch("/tasks/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { completed } = req.body;

    if (typeof completed !== "boolean") {
      return res.status(400).json({
        success: false,
        error: "completed must be a boolean",
      });
    }

    const updatedTask = await updateTaskCompletion(id, completed);

    if (!updatedTask) {
      return res.status(404).json({
        success: false,
        error: "Task not found",
      });
    }

    return res.json({
      success: true,
      data: updatedTask,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: "Failed to update task",
    });
  }
});

app.delete("/tasks/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const removed = await deleteTask(id);

    if (!removed) {
      return res.status(404).json({
        success: false,
        error: "Task not found",
      });
    }

    return res.json({
      success: true,
      data: { id },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: "Failed to delete task",
    });
  }
});

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Task Manager server running on http://localhost:${PORT}`);
});
