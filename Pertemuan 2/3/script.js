const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const list = document.getElementById("todo-list");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

// render awal
renderTodos();

addBtn.addEventListener("click", addTodo);
function addTodo() {
    if (input.value === "") return;

    const todo = {
        text: input.value,
        completed: false
    };

    todos.push(todo);
    localStorage.setItem("todos", JSON.stringify(todos));
    renderTodos();
    input.value = "";
}

function renderTodos() {
    list.innerHTML = "";

    todos.forEach((todo, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
        <span class="${todo.completed ? "completed" : ""}">${todo.text}</span>
        <button onclick="deleteTodo(${index})">Delete</button>`;
        
        list.appendChild(li);
    });
}

function deleteTodo(index) {
    todos.splice(index, 1);
    localStorage.setItem("todos", JSON.stringify(todos));
    renderTodos();
}