function addTodo() {
  let input = document.getElementById("todoInput");
  let task = input.value;

  if (task === "") {
    alert("Please enter a task");
    return;
  }

  let li = document.createElement("li");
  li.innerHTML = `
    ${task}
    <button class="edit-btn" onclick="editTodo(this)">Edit</button>
    <button class="delete-btn" onclick="deleteTodo(this)">Delete</button>
  `;

  document.getElementById("todoList").appendChild(li);
  input.value = "";
}

function deleteTodo(button) {
  button.parentElement.remove();
}

function editTodo(button) {
  let li = button.parentElement;
  let currentText = li.firstChild.textContent.trim();
  let newText = prompt("Edit your task:", currentText);

  if (newText !== null && newText !== "") {
    li.firstChild.textContent = newText + " ";
  }
}