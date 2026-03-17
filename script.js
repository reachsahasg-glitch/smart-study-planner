const subjects = [
  "Physics",
  "Chemistry",
  "Mathematics",
  "Economics",
  "General Paper",
];
const defaultTasks = [
  "Revise",
  "Do practice questions for",
  "Review notes for",
];
const messages = ["you got this!", "small progress is still progress!"];

// Show popup message
function showMessage(text) {
  const messageBox = document.getElementById("messageBox");
  const randomMessage = messages[Math.floor(Math.random() * messages.length)];
  messageBox.textContent = text + ". " + randomMessage;
  setTimeout(() => {
    messageBox.textContent = "";
  }, 3000);
}

// Add a row to the table
function addRow(subject, task, material = "-") {
  const tbody = document.getElementById("taskTableBody");
  const row = document.createElement("tr");

  // Subject column
  const subjectCell = document.createElement("td");
  subjectCell.textContent = subject;

  // Task column
  const taskCell = document.createElement("td");
  taskCell.textContent = task;
  taskCell.addEventListener("click", function () {
    taskCell.style.textDecoration = "line-through";
    taskCell.style.opacity = "0.6";
    showMessage("Task completed!");
  });
  taskCell.addEventListener("dblclick", function () {
    row.remove();
    showMessage("Task removed");
    saveTasks();
  });

  // Priority column
  const priorityCell = document.createElement("td");
  const priorityBtn = document.createElement("button");
  priorityBtn.className = "priorityBtn";
  priorityBtn.textContent = "🔴";
  priorityBtn.dataset.level = "red";

  priorityBtn.addEventListener("click", function () {
    if (priorityBtn.dataset.level === "red") {
      priorityBtn.dataset.level = "orange";
      priorityBtn.textContent = "🟠";
    } else if (priorityBtn.dataset.level === "orange") {
      priorityBtn.dataset.level = "green";
      priorityBtn.textContent = "🟢";
    } else {
      priorityBtn.dataset.level = "red";
      priorityBtn.textContent = "🔴";
    }
  });

  priorityCell.appendChild(priorityBtn);

  // Materials column (clickable/editable)
  const materialCell = document.createElement("td");
  materialCell.textContent = "-";
  materialCell.style.cursor = "pointer";

  materialCell.addEventListener("click", function (e) {
    // if user clicked the link itself, do nothing
    if (e.target.tagName === "A") {
      return;
    }

    const newMaterial = prompt(
      "Paste the resource URL.\nLeave empty to remove it.",
    );

    if (newMaterial === null) {
      return;
    }

    if (newMaterial.trim() === "") {
      materialCell.textContent = "-";
    } else {
      materialCell.innerHTML = `<a href="${newMaterial}" target="_blank">📎 Open Resource</a>`;
    }

    saveTasks();
  });

  // Append all cells
  row.appendChild(subjectCell);
  row.appendChild(taskCell);
  row.appendChild(priorityCell);
  row.appendChild(materialCell);

  tbody.appendChild(row);

  saveTasks();
}

// Add a custom task
function addCustomTask() {
  const input = document.getElementById("taskInput");
  const subjectSelect = document.getElementById("taskSubject");
  const taskText = input.value.trim();
  const subject = subjectSelect.value;

  if (taskText === "" || !subject) {
    showMessage("Please select a subject and enter a task!");
    return;
  }

  addRow(subject, taskText);

  // Clear input
  input.value = "";
  subjectSelect.value = "";

  showMessage("Task added!");
}

// Generate default tasks
function generateDefaultTasks() {
  subjects.forEach((subject) => {
    defaultTasks.forEach((taskPrefix) => {
      addRow(subject, taskPrefix + " " + subject);
    });
  });
}

// Save/load tasks to localStorage
function saveTasks() {
  const rows = document.querySelectorAll("#taskTableBody tr");
  const tasks = [];
  rows.forEach((row) => {
    const [subjectCell, taskCell, priorityCell, materialCell] = row.children;
    tasks.push({
      subject: subjectCell.textContent,
      task: taskCell.textContent,
      priority: priorityCell.firstChild.dataset.level,
      material: materialCell.textContent,
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
  savedTasks.forEach((t) => {
    addRow(t.subject, t.task, t.material);
    const tbody = document.getElementById("taskTableBody");
    const row = tbody.lastChild;
    const priorityBtn = row.children[2].firstChild;
    priorityBtn.dataset.level = t.priority;
    priorityBtn.textContent =
      t.priority === "red" ? "🔴" : t.priority === "orange" ? "🟠" : "🟢";
  });
}

// Initialize
window.onload = function () {
  loadTasks();
  if (document.getElementById("taskTableBody").children.length === 0) {
    generateDefaultTasks();
  }
};
