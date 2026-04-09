const taskForm = document.getElementById("taskForm");
const titleInput = document.getElementById("title");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");
const loading = document.getElementById("loading");
const taskError = document.getElementById("taskError");
const formError = document.getElementById("formError");
const emptyState = document.getElementById("emptyState");

const API_BASE_URL = window.location.origin;

let tasks = [];

const formatDate = (isoString) => {
  try {
    return new Date(isoString).toLocaleString();
  } catch {
    return isoString;
  }
};

const setTaskError = (message) => {
  if (!message) {
    taskError.textContent = "";
    taskError.classList.add("hidden");
    return;
  }

  taskError.textContent = message;
  taskError.classList.remove("hidden");
};

const setFormError = (message) => {
  if (!message) {
    formError.textContent = "";
    formError.classList.add("hidden");
    return;
  }

  formError.textContent = message;
  formError.classList.remove("hidden");
};

const setLoading = (isLoading) => {
  loading.classList.toggle("hidden", !isLoading);
};

const getApiUrl = (path) => {
  return `${API_BASE_URL}${path}`;
};

const getErrorMessage = (error, fallbackMessage) => {
  if (error && error.message === "Failed to fetch") {
    return "Cannot connect to backend. Ensure the server is running on http://localhost:3000.";
  }

  return error.message || fallbackMessage;
};

const readApiData = async (response, fallbackMessage) => {
  const body = await response.json();

  if (!response.ok || !body.success) {
    const apiMessage = body?.error?.message || fallbackMessage;
    throw new Error(apiMessage);
  }

  return body.data;
};

const renderTasks = () => {
  taskList.innerHTML = "";

  if (tasks.length === 0) {
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  tasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = "task-item";

    const left = document.createElement("div");
    left.className = "task-main";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", `Mark ${task.title} as completed`);
    checkbox.addEventListener("change", async () => {
      await toggleTask(task.id, checkbox.checked);
    });

    const textWrap = document.createElement("div");
    const title = document.createElement("p");
    title.className = `task-title ${task.completed ? "completed" : ""}`;
    title.textContent = task.title;

    const date = document.createElement("p");
    date.className = "task-date";
    date.textContent = `Created: ${formatDate(task.createdAt)}`;

    textWrap.appendChild(title);
    textWrap.appendChild(date);

    left.appendChild(checkbox);
    left.appendChild(textWrap);

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-btn";
    deleteButton.textContent = "Delete";
    deleteButton.type = "button";
    deleteButton.addEventListener("click", async () => {
      await removeTask(task.id);
    });

    item.appendChild(left);
    item.appendChild(deleteButton);
    taskList.appendChild(item);
  });
};

const fetchTasks = async () => {
  setLoading(true);
  setTaskError("");

  try {
    const response = await fetch(getApiUrl("/tasks"));
    const data = await readApiData(response, "Unable to load tasks");
    tasks = Array.isArray(data) ? data : [];
    renderTasks();
  } catch (error) {
    setTaskError(getErrorMessage(error, "Unable to load tasks"));
  } finally {
    setLoading(false);
  }
};

const createTask = async (title) => {
  const response = await fetch(getApiUrl("/tasks"), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title }),
  });

  return readApiData(response, "Unable to create task");
};

const toggleTask = async (id, completed) => {
  setTaskError("");

  try {
    const response = await fetch(getApiUrl(`/tasks/${id}`), {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ completed }),
    });

    const updatedTask = await readApiData(response, "Unable to update task");
    tasks = tasks.map((task) => (task.id === id ? updatedTask : task));
    renderTasks();
  } catch (error) {
    setTaskError(getErrorMessage(error, "Unable to update task"));
    await fetchTasks();
  }
};

const removeTask = async (id) => {
  setTaskError("");

  try {
    const response = await fetch(getApiUrl(`/tasks/${id}`), {
      method: "DELETE",
    });

    await readApiData(response, "Unable to delete task");

    tasks = tasks.filter((task) => task.id !== id);
    renderTasks();
  } catch (error) {
    setTaskError(getErrorMessage(error, "Unable to delete task"));
  }
};

taskForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  setFormError("");
  const title = titleInput.value.trim();

  if (!title) {
    setFormError("Please enter a task title.");
    return;
  }

  addButton.disabled = true;

  try {
    const newTask = await createTask(title);
    tasks = [newTask, ...tasks];
    renderTasks();
    taskForm.reset();
    titleInput.focus();
  } catch (error) {
    setFormError(getErrorMessage(error, "Unable to create task"));
  } finally {
    addButton.disabled = false;
  }
});

fetchTasks();
