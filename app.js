const STORAGE_KEY = "taskflow_tasks_v1";

const form = document.getElementById("form");
const input = document.getElementById("text");
const list = document.getElementById("list");
const count = document.getElementById("count");
const summaryText = document.getElementById("summaryText");
const totalLabel = document.getElementById("totalLabel");
const emptyState = document.getElementById("emptyState");
const clearCompletedButton = document.getElementById("clearCompleted");
const formHint = document.getElementById("formHint");
const progressRing = document.querySelector(".progress-ring");
const progressPercent = document.getElementById("progressPercent");

let tasks = loadTasks();
let currentFilter = "all";

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved)
      ? saved.filter(task =>
          task && (typeof task.id === "number" || typeof task.id === "string") &&
          typeof task.text === "string" && typeof task.done === "boolean")
      : [];
  } catch (error) {
    // Invalid or damaged storage should never stop the app from opening.
    return [];
  }
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    formHint.textContent = "Changes saved on this device.";
  } catch (error) {
    formHint.textContent = "Could not save data. Check your browser storage settings.";
  }
}

function createTaskElement(task) {
  const item = document.createElement("li");
  item.className = `task-item${task.done ? " completed" : ""}`;
  item.dataset.id = String(task.id);

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "task-check";
  checkbox.checked = task.done;
  checkbox.setAttribute("aria-label", `Mark ${task.text} as ${task.done ? "active" : "completed"}`);
  checkbox.dataset.action = "toggle";

  const label = document.createElement("span");
  label.className = "task-text";
  // textContent prevents user-entered text from being interpreted as HTML.
  label.textContent = task.text;

  const actions = document.createElement("div");
  actions.className = "task-actions";

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "task-action";
  deleteButton.textContent = "Delete";
  deleteButton.dataset.action = "delete";
  deleteButton.setAttribute("aria-label", `Delete ${task.text}`);

  actions.append(deleteButton);
  item.append(checkbox, label, actions);
  return item;
}

function render() {
  list.replaceChildren();

  const visibleTasks = tasks.filter(task => {
    if (currentFilter === "active") return !task.done;
    if (currentFilter === "done") return task.done;
    return true;
  });

  visibleTasks.forEach(task => list.append(createTaskElement(task)));

  const remaining = tasks.filter(task => !task.done).length;
  const completed = tasks.length - remaining;
  const percentage = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;

  count.textContent = remaining;
  summaryText.textContent = remaining === 0
    ? (tasks.length ? "Everything is complete. Great work!" : "You're all caught up.")
    : `${remaining} task${remaining === 1 ? "" : "s"} left to focus on.`;
  totalLabel.textContent = `${tasks.length} task${tasks.length === 1 ? "" : "s"} in total`;
  progressPercent.textContent = `${percentage}%`;
  progressRing.style.setProperty("--progress", `${percentage * 3.6}deg`);

  emptyState.classList.toggle("visible", visibleTasks.length === 0);
  clearCompletedButton.disabled = completed === 0;
  clearCompletedButton.style.opacity = completed === 0 ? ".45" : "1";
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const text = input.value.trim();

  if (!text) {
    formHint.textContent = "Please enter a task before adding it.";
    input.focus();
    return;
  }

  tasks.push({
    id: (typeof crypto !== "undefined" && crypto.randomUUID)
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    text,
    done: false
  });

  input.value = "";
  currentFilter = "all";
  updateFilterButtons();
  saveTasks();
  render();
  input.focus();
});

list.addEventListener("click", event => {
  const control = event.target.closest("[data-action]");
  if (!control) return;

  const item = control.closest(".task-item");
  if (!item) return;

  const id = item.dataset.id;
  const task = tasks.find(entry => String(entry.id) === id);
  if (!task) return;

  if (control.dataset.action === "delete") {
    tasks = tasks.filter(entry => String(entry.id) !== id);
  } else if (control.dataset.action === "toggle") {
    task.done = control.checked;
  }

  saveTasks();
  render();
});

document.querySelector(".filters").addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  currentFilter = button.dataset.filter;
  updateFilterButtons();
  render();
});

function updateFilterButtons() {
  document.querySelectorAll(".filter-button").forEach(button => {
    const selected = button.dataset.filter === currentFilter;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
}

clearCompletedButton.addEventListener("click", () => {
  tasks = tasks.filter(task => !task.done);
  saveTasks();
  render();
});

document.getElementById("todayLabel").textContent =
  new Intl.DateTimeFormat(undefined, { weekday: "short", month: "short", day: "numeric" }).format(new Date());

updateFilterButtons();
render();
