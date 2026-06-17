const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const filterButtons = document.querySelectorAll(".filter-btn");
const taskCount = document.getElementById("taskCount");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateTaskCount() {
    taskCount.textContent = `${tasks.length} Tasks`;
}

function renderTasks() {
    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {
        if (currentFilter === "active") return !task.completed;
        if (currentFilter === "completed") return task.completed;
        return true;
    });

    filteredTasks.forEach(task => {

        const li = document.createElement("li");
        li.className = `task ${task.completed ? "completed" : ""}`;
        li.dataset.id = task.id;

        li.innerHTML = `
            <div class="task-left">
                <input type="checkbox"
                       class="toggle"
                       ${task.completed ? "checked" : ""}>
                <span class="task-text">${task.text}</span>
            </div>

            <div class="actions">
                <button class="edit-btn">Edit</button>
                <button class="delete-btn">Delete</button>
            </div>
        `;

        taskList.appendChild(li);
    });

    updateTaskCount();
}

function addTask() {

    const text = taskInput.value.trim();

    if (!text) return;

    const task = {
        id: Date.now(),
        text,
        completed: false
    };

    tasks.push(task);

    saveTasks();
    renderTasks();

    taskInput.value = "";
}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", e => {
    if (e.key === "Enter") {
        addTask();
    }
});

taskList.addEventListener("click", e => {

    const li = e.target.closest(".task");

    if (!li) return;

    const id = Number(li.dataset.id);

    if (e.target.classList.contains("delete-btn")) {

        tasks = tasks.filter(task => task.id !== id);

        saveTasks();
        renderTasks();
    }

    if (e.target.classList.contains("edit-btn")) {

        const task = tasks.find(task => task.id === id);

        const newText = prompt("Edit Task:", task.text);

        if (newText !== null && newText.trim() !== "") {
            task.text = newText.trim();

            saveTasks();
            renderTasks();
        }
    }
});

taskList.addEventListener("change", e => {

    if (!e.target.classList.contains("toggle")) return;

    const li = e.target.closest(".task");
    const id = Number(li.dataset.id);

    const task = tasks.find(task => task.id === id);

    task.completed = e.target.checked;

    saveTasks();
    renderTasks();
});

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        renderTasks();
    });
});

renderTasks();