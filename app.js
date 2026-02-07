const API = "http://localhost:5000/api/tasks";

const taskList = document.getElementById("taskList");
const form = document.getElementById("taskForm");

const title = document.getElementById("title");
const description = document.getElementById("description");
const status = document.getElementById("status");

const fetchTasks = async () => {
  const res = await fetch(API);
  const tasks = await res.json();
  taskList.innerHTML = "";

  tasks.forEach(task => {
    const li = document.createElement("li");
    li.innerHTML = `
      <b>${task.title}</b> (${task.status})
      <button onclick="deleteTask('${task._id}')">❌</button>
    `;
    taskList.appendChild(li);
  });
};

form.addEventListener("submit", async e => {
  e.preventDefault();

  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: title.value,
      description: description.value,
      status: status.value
    })
  });

  form.reset();
  fetchTasks();
});

const deleteTask = async id => {
  await fetch(`${API}/${id}`, { method: "DELETE" });
  fetchTasks();
};

fetchTasks();
