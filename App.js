document.addEventListener("DOMContentLoaded" , () =>{
    const todoinput = document.getElementById('todo-input');
const addTaskBtn = document.getElementById("add-task-btn");
const todoList = document.getElementById("todo-list");

let Task = JSON.parse(localStorage.getItem("Task")) || [];

Task.forEach((task)=> renderTask(task));

addTaskBtn.addEventListener('click' , () => {
    const taskText = todoinput.value.trim();
    if(taskText === "") return;

    const newTask ={
        id: Date.now(),
        text: taskText,
        completed: false
    }

    Task.push(newTask);
    saveTask();
    renderTask(newTask);
    
    todoinput.value = "";
})
function renderTask(task){
    let li = document.createElement('li');
    li.setAttribute("data-id" , task.id);
    li.innerHTML = `
    <span>${task.text}</span>
    <button >delete</button>
    `;

    li.addEventListener("click", (e) => {
      if (e.target.tagName === "BUTTON") return;
      task.completed = !task.completed;
      li.classList.toggle("completed");
      saveTask();
    });

    li.querySelector("button").addEventListener("click", (e) => {
      e.stopPropagation(); //prevent toggle from firing
      Task = Task.filter((t) => t.id === task.id);
      li.remove();
      saveTask();
    });

    todoList.appendChild(li);
    

}
function saveTask(){
    localStorage.setItem('Task' , JSON.stringify(Task));
}


})