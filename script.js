window.onload = function () {
    loadTasks();
};

function addTask() {
    let input = document.getElementById("taskInput");
    let taskText = input.value;

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    let task = {
        text: taskText,
        completed: false
    };

    let tasks = getTasks();
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));

    input.value = "";

    loadTasks(); // reload UI properly
}

// Get tasks
function getTasks() {
    return JSON.parse(localStorage.getItem("tasks")) || [];
}

// Load tasks
function loadTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = ""; // clear old list

    let tasks = getTasks();

    tasks.forEach((task, index) => {
        displayTask(task, index);
    });

    updateStats(); // update stats AFTER loading
}

// Display task
function displayTask(task, index) {
    let li = document.createElement("li");

    let span = document.createElement("span");
    span.textContent = task.text;

    if (task.completed) {
        span.style.textDecoration = "line-through";
    }

    // Toggle complete
    span.onclick = function () {
        let tasks = getTasks();
        tasks[index].completed = !tasks[index].completed;
        localStorage.setItem("tasks", JSON.stringify(tasks));
        loadTasks();
    };

    // ✅ CREATE delete button properly
    let delBtn = document.createElement("button");
    delBtn.textContent = "X";

    delBtn.onclick = function () {
        let tasks = getTasks();
        tasks.splice(index, 1);
        localStorage.setItem("tasks", JSON.stringify(tasks));
        loadTasks();
    };

    li.appendChild(span);
    li.appendChild(delBtn);

    document.getElementById("taskList").appendChild(li);
}

// ✅ KEEP THIS OUTSIDE (VERY IMPORTANT)
function updateStats() {
    let tasks = getTasks();

    let total = tasks.length;
    let completed = tasks.filter(t => t.completed).length;
    let percent = total === 0 ? 0 : Math.round((completed / total) * 100);

    document.getElementById("totalTasks").textContent = total;
    document.getElementById("completedTasks").textContent = completed;
    document.getElementById("progress").textContent = percent + "%";
    document.getElementById("progressBar").style.width = percent + "%";
}