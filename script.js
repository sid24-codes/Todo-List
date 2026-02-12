const input = document.getElementById("todoInput");
const btn = document.getElementById("btn1");

function addTodo() {
    console.log("hello");

    const taskText = input.value.trim();
    console.log(taskText);

    if (taskText === "") return;

    const li = document.createElement("li");
    li.textContent = taskText;

    li.addEventListener("click", function() {
        li.classList.toggle("completed");
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");

    deleteBtn.addEventListener("click", function(e) {
        e.stopPropagation();
        li.remove();
    });

    li.appendChild(deleteBtn);

    document.getElementById("todoList").appendChild(li);

    input.value = "";
}
