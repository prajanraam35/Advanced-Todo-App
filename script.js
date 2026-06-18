const taskInput = document.getElementById("taskInput");
const addTask = document.getElementById("addTask");
const taskList = document.getElementById("taskList");
const filters = document.querySelectorAll(".filter");
const themeToggle = document.getElementById("themeToggle");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function saveTasks(){
localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(){

taskList.innerHTML = "";

let filtered = tasks.filter(task => {

if(currentFilter === "active")
return !task.completed;

if(currentFilter === "completed")
return task.completed;

return true;

});

filtered.forEach((task,index)=>{

const li = document.createElement("li");

li.className = `task ${task.completed ? "completed" : ""}`;

li.innerHTML = `
<span>${task.text}</span>

<div>

<button onclick="toggleTask(${index})">
✔
</button>

<button onclick="deleteTask(${index})">
🗑
</button>

</div>
`;

taskList.appendChild(li);

});

}

function addNewTask(){

const text = taskInput.value.trim();

if(text==="") return;

tasks.push({
text:text,
completed:false
});

taskInput.value="";

saveTasks();
renderTasks();

}

function toggleTask(index){

tasks[index].completed =
!tasks[index].completed;

saveTasks();
renderTasks();

}

function deleteTask(index){

tasks.splice(index,1);

saveTasks();
renderTasks();

}

addTask.addEventListener(
"click",
addNewTask
);

taskInput.addEventListener(
"keypress",
e=>{
if(e.key==="Enter")
addNewTask();
}
);

filters.forEach(btn=>{

btn.addEventListener("click",()=>{

document.querySelector(".active")
.classList.remove("active");

btn.classList.add("active");

currentFilter = btn.dataset.filter;

renderTasks();

});

});

themeToggle.addEventListener("click",()=>{

document.body.classList.toggle("dark");

themeToggle.textContent =
document.body.classList.contains("dark")
? "☀"
: "🌙";

});

const cursor =
document.querySelector(".cursor");

document.addEventListener(
"mousemove",
e=>{

cursor.style.left =
e.clientX + "px";

cursor.style.top =
e.clientY + "px";

}
);

renderTasks();