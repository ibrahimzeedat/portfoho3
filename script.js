document.addEventListener("DOMContentLoaded", loadTasks);

document.getElementById("addBtn").addEventListener("click", () => {
  const taskInput = document.getElementById("taskInput");
  const task = taskInput.value.trim();

  if (task !== "") {
    fetch("add_task.php", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: "task=" + encodeURIComponent(task)
    }).then(() => {
      taskInput.value = "";
      loadTasks();
    });
  }
});

function loadTasks() {
  fetch("fetch_tasks.php")
    .then(response => response.json())
    .then(data => {
      const list = document.getElementById("taskList");
      list.innerHTML = "";

      data.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item.task;

        const delBtn = document.createElement("button");
        delBtn.textContent = "Delete";
        delBtn.className = "delete";
        delBtn.onclick = () => deleteTask(item.id);

        li.appendChild(delBtn);
        list.appendChild(li);
      });
    });
}

function deleteTask(id) {
  fetch("delete_task.php", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: "id=" + id
  }).then(() => loadTasks());
}
