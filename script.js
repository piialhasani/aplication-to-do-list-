const timeElement = document.getElementById("time");
function updateTime() {
  const now = new Date();
  timeElement.textContent = now.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
setInterval(updateTime, 1000);
updateTime();

let tasks = [];

document.getElementById("addTaskBtn").addEventListener("click", addTask);
document.getElementById("deleteAllBtn").addEventListener("click", deleteAll);

function addTask() {
  const taskText = document.getElementById("taskInput").value.trim();
  const priority = document.getElementById("priority").value;
  if (taskText === "") return alert("Tugas tidak boleh kosong!");

  const today = new Date();
  const task = {
    text: taskText,
    priority: priority,
    date: today,
    done: false,
  };
  tasks.push(task);
  document.getElementById("taskInput").value = "";
  renderTasks();
}

function toggleDone(index) {
  tasks[index].done = !tasks[index].done;
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

function deleteAll() {
  if (confirm("Hapus semua tugas?")) {
    tasks = [];
    renderTasks();
  }
}

function renderTasks() {
  const taskContainer = document.getElementById("tasks");
  const doneContainer = document.getElementById("done");
  taskContainer.innerHTML = "";
  doneContainer.innerHTML = "";

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  tasks.forEach((task, index) => {
    const taskDiv = document.createElement("div");
    taskDiv.className = "task-item";

    const textSpan = document.createElement("span");
    textSpan.textContent = `[${task.priority.toUpperCase()}] ${task.text}`;
    textSpan.classList.add(`priority-${task.priority}`);
    if (task.done) textSpan.classList.add("done");

    // overdue check
    const taskDate = new Date(task.date);
    taskDate.setHours(0, 0, 0, 0);
    if (taskDate < today && !task.done) {
      taskDiv.classList.add("overdue");
    }

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.onclick = () => toggleDone(index);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.onclick = () => deleteTask(index);

    taskDiv.appendChild(checkbox);
    taskDiv.appendChild(textSpan);
    taskDiv.appendChild(deleteBtn);

    if (task.done) {
      doneContainer.appendChild(taskDiv);
    } else {
      taskContainer.appendChild(taskDiv);
    }
  });
}
