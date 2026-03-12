// Sélection éléments
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const addTaskBtn = document.getElementById("addTaskBtn");
const deleteAllBtn = document.getElementById("deleteAllBtn");

const filterAll = document.getElementById("filterAll");
const filterActive = document.getElementById("filterActive");
const filterCompleted = document.getElementById("filterCompleted");

const taskCounter = document.getElementById("taskCounter");
const darkModeToggle = document.getElementById("darkModeToggle");
const body = document.body;

let tasks = [];

// Horloge
const clock = document.getElementById("clock");
function updateClock(){
  const now = new Date();
  clock.textContent = "🕒 " + now.toLocaleTimeString();
}
setInterval(updateClock,1000);
updateClock();

// Charger les tâches
function loadTasks(){
  const saved = localStorage.getItem("tasks");
  if(saved){
    tasks = JSON.parse(saved);
    tasks.forEach(task => createTaskElement(task));
    updateCounter();
  }
}

// Sauvegarder
function saveTasks(){
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Créer élément de tâche
function createTaskElement(task){
  const li = document.createElement("li");
  li.dataset.completed = task.completed;
  li.setAttribute("draggable", true);

  const span = document.createElement("span");
  span.textContent = task.text;
  if(task.completed) span.classList.add("completed");

  span.addEventListener("click", ()=>{
    span.classList.toggle("completed");
    task.completed = !task.completed;
    li.dataset.completed = task.completed;
    saveTasks();
    updateCounter();
  });

  // Modifier
  const editBtn = document.createElement("button");
  editBtn.textContent="Modifier";
  editBtn.classList.add("edit-btn");
  editBtn.addEventListener("click", ()=>{
    const newText = prompt("Modifier la tâche", task.text);
    if(newText){
      task.text = newText;
      span.textContent = newText;
      saveTasks();
    }
  });

  // Supprimer
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent="X";
  deleteBtn.classList.add("delete-btn");
  deleteBtn.addEventListener("click", ()=>{
    li.remove();
    tasks = tasks.filter(t=> t!==task);
    saveTasks();
    updateCounter();
  });

  li.appendChild(span);
  li.appendChild(editBtn);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);
}

// Ajouter tâche
function addTask(){
  const text = taskInput.value.trim();
  if(text === ""){
    alert("Entrer une tâche");
    return;
  }
  const task = {text, completed:false};
  tasks.push(task);
  createTaskElement(task);
  saveTasks();
  taskInput.value="";
  updateCounter();
}
addTaskBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", e=>{
  if(e.key==="Enter") addTask();
});

// Supprimer toutes
deleteAllBtn.addEventListener("click", ()=>{
  if(confirm("Supprimer toutes les tâches ?")){
    tasks = [];
    taskList.innerHTML="";
    saveTasks();
    updateCounter();
  }
});

// Compteur
function updateCounter(){
  taskCounter.textContent = tasks.length + " tâche(s)";
}

// Filtres
filterAll.addEventListener("click", ()=> {
  document.querySelectorAll("#taskList li").forEach(li => li.style.display="flex");
});
filterActive.addEventListener("click", ()=> {
  document.querySelectorAll("#taskList li").forEach(li => {
    li.style.display = li.dataset.completed==="true" ? "none" : "flex";
  });
});
filterCompleted.addEventListener("click", ()=> {
  document.querySelectorAll("#taskList li").forEach(li => {
    li.style.display = li.dataset.completed==="true" ? "flex" : "none";
  });
});

// Dark Mode
darkModeToggle.addEventListener("click", ()=>{
  body.classList.toggle("dark-mode");
});

// Drag & Drop
let draggedItem = null;
document.addEventListener("dragstart", e=>{
  if(e.target.tagName==="LI") draggedItem = e.target;
});
document.addEventListener("dragover", e=> e.preventDefault());
document.addEventListener("drop", e=>{
  if(e.target.tagName==="LI") taskList.insertBefore(draggedItem, e.target);
});

loadTasks();