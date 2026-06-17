let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {

    const title = document.getElementById("taskTitle").value;
    const description = document.getElementById("taskDescription").value;
    const date = document.getElementById("taskDate").value;
    const time = document.getElementById("taskTime").value;
    const priority = document.getElementById("taskPriority").value;

    if (!title.trim()) {
        alert("Enter task title");
        return;
    }

    const task = {
        id: Date.now(),
        title,
        description,
        date,
        time,
        priority,
        completed: false,
        completedDate: null
    };

    tasks.push(task);

    saveTasks();
    clearForm();
    displayTasks();
}

function clearForm() {

    document.getElementById("taskTitle").value = "";
    document.getElementById("taskDescription").value = "";
    document.getElementById("taskDate").value = "";
    document.getElementById("taskTime").value = "";
    document.getElementById("taskPriority").value = "High";
}

function displayTasks() {

    const list = document.getElementById("taskList");

    const search =
        document.getElementById("search").value.toLowerCase();

    list.innerHTML = "";

    const completed =
        tasks.filter(task => task.completed).length;

    document.getElementById("progress").innerHTML =
        `Completed ${completed} / ${tasks.length}`;

    const filtered = tasks.filter(task => {

        const matchesSearch =
            task.title.toLowerCase().includes(search) ||
            task.description.toLowerCase().includes(search);

        if (currentFilter === "pending")
            return !task.completed && matchesSearch;

        if (currentFilter === "completed")
            return task.completed && matchesSearch;

        return matchesSearch;
    });

    filtered.forEach(task => {

        const div = document.createElement("div");

        div.className =
            `task priority-${task.priority.toLowerCase()}`;

        if (task.completed)
            div.classList.add("completed");

        div.innerHTML = `
            <h3>${task.completed ? "✔" : "⏳"} ${task.title}</h3>

            <p><b>Description:</b> ${task.description || "No Description"}</p>

            <p><b>Deadline Date:</b> ${task.date || "-"}</p>

            <p><b>Deadline Time:</b> ${task.time || "-"}</p>

            <p><b>Priority:</b> ${task.priority}</p>

            ${
                task.completed
                ? `<p><b>Completed On:</b> ${task.completedDate}</p>`
                : ""
            }

            <button class="complete-btn"
                onclick="toggleComplete(${task.id})">
                ${task.completed ? "Undo" : "Complete"}
            </button>

            <button class="edit-btn"
                onclick="editTask(${task.id})">
                Edit
            </button>

            <button class="delete-btn"
                onclick="deleteTask(${task.id})">
                Delete
            </button>
        `;

        list.appendChild(div);
    });
}

function toggleComplete(id) {

    tasks.forEach(task => {

        if (task.id === id) {

            task.completed = !task.completed;

            if (task.completed) {
                task.completedDate =
                    new Date().toLocaleString();
            } else {
                task.completedDate = null;
            }
        }
    });

    saveTasks();
    displayTasks();
}

function editTask(id) {

    const task = tasks.find(t => t.id === id);

    document.getElementById("taskTitle").value = task.title;
    document.getElementById("taskDescription").value = task.description;
    document.getElementById("taskDate").value = task.date;
    document.getElementById("taskTime").value = task.time;
    document.getElementById("taskPriority").value = task.priority;

    deleteTask(id, false);

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function deleteTask(id, askConfirmation = true) {

    if (!askConfirmation || confirm("Delete task?")) {

        tasks = tasks.filter(task => task.id !== id);

        saveTasks();
        displayTasks();
    }
}

function filterTasks(type) {

    currentFilter = type;

    displayTasks();
}

displayTasks();