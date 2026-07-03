// =========================
// CLOCK & GREETING
// =========================

function updateClock() {
    const now = new Date();

    // Jam
    document.getElementById("clock").innerHTML =
        now.toLocaleTimeString("en-US", {
            hour12: false
        });

    // Tanggal
    document.getElementById("date").innerHTML =
        now.toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
        });

    // Greeting (Disinkronkan dengan HTML kamu)
    let hour = now.getHours();
    let timeGreeting = "";

    if (hour < 12) {
        timeGreeting = "☀️ Good Morning";
    } else if (hour < 17) {
        timeGreeting = "🌤 Good Afternoon";
    } else if (hour < 20) {
        timeGreeting = "🌇 Good Evening";
    } else {
        timeGreeting = "🌙 Good Night";
    }

    // Menggabungkan teks "Hello Guys!" dari HTML dengan waktu realtime
    document.getElementById("greeting").innerHTML = `Hello Guys! ${timeGreeting}`;
}

updateClock();
setInterval(updateClock, 1000);


// =========================
// POMODORO TIMER
// =========================

let totalSeconds = 25 * 60; // Tetap gunakan * untuk perkalian sistem coding
let timer;
let running = false;
const timerDisplay = document.getElementById("timer");

function showTimer() {
    let minutes = Math.floor(totalSeconds / 60);
    let seconds = totalSeconds % 60;
    timerDisplay.innerHTML =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
}

showTimer();

document.getElementById("startBtn").onclick = function () {
    if (running) return;
    running = true;
    timer = setInterval(function () {
        if (totalSeconds > 0) {
            totalSeconds--;
            showTimer();
        } else {
            clearInterval(timer);
            running = false;
            alert("🎉 Time's Up!");
        }
    }, 1000);
};

document.getElementById("stopBtn").onclick = function () {
    clearInterval(timer);
    running = false;
};

document.getElementById("resetBtn").onclick = function () {
    clearInterval(timer);
    running = false;
    totalSeconds = 25 * 60;
    showTimer();
};


// =========================
// TO DO LIST
// =========================

const taskInput = document.getElementById("taskInput");
const addTask = document.getElementById("addTask");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasks() {
    taskList.innerHTML = "";
    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.className = "task-item";
        li.innerHTML = `
            <div class="task-left">
                <input type="checkbox"
                    ${task.done ? "checked" : ""}
                    onchange="toggleTask(${index})">
                <span class="${task.done ? "completed" : ""}">
                    ${task.text}
                </span>
            </div>
            <div class="task-buttons">
                <button class="edit-btn" onclick="editTask(${index})">Edit</button>
                <button class="delete-btn" onclick="deleteTask(${index})">Delete</button>
            </div>
        `;
        taskList.appendChild(li);
    });
}

addTask.onclick = function () {
    const text = taskInput.value.trim();
    if (text === "") {
        alert("Masukkan tugas terlebih dahulu!");
        return;
    }
    if (tasks.some(task => task.text.toLowerCase() === text.toLowerCase())) {
        alert("Tugas sudah ada!");
        return;
    }
    tasks.push({
        text: text,
        done: false
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
    taskInput.value = "";
    renderTasks();
};

function deleteTask(index) {
    tasks.splice(index, 1);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
}

function toggleTask(index) {
    tasks[index].done = !tasks[index].done;
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
}

function editTask(index) {
    const li = taskList.children[index];
    const span = li.querySelector("span");
    const buttons = li.querySelector(".task-buttons");
    const input = document.createElement("input");

    input.type = "text";
    input.value = tasks[index].text;
    input.className = "edit-input";
    span.replaceWith(input);
    input.focus();

    buttons.innerHTML = `
        <button class="save-btn">Save</button>
        <button class="delete-btn" onclick="deleteTask(${index})">Delete</button>
    `;

    buttons.querySelector(".save-btn").onclick = function () {
        const value = input.value.trim();
        if (value === "") return;
        tasks[index].text = value;
        localStorage.setItem("tasks", JSON.stringify(tasks));
        renderTasks();
    };
}


// =========================
// QUOTE OF THE DAY (NEW & FRESH)
// =========================

const quotes = [
    "Do something today that your future self will thank you for.",
    "Focus on progress, not perfection.",
    "Your focus determines your reality.",
    "Every day is a fresh start.",
    "Great things never came from comfort zones.",
    "The secret of getting ahead is getting started.",
    "Don't count the days, make the days count.",
    "Action is the foundational key to all success."
];

// Mengambil quote secara acak saat halaman direfresh
const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
document.getElementById("quote").textContent = randomQuote;
