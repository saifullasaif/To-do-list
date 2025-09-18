// Get elements
const addTaskBtn = document.getElementById('addTaskBtn');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

// Add task
addTaskBtn.addEventListener('click', () => {
  const taskText = taskInput.value.trim();
  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  // Create list item
  const li = document.createElement('li');
  li.className = "list-group-item d-flex justify-content-between align-items-center";

  // Task text
  const span = document.createElement('span');
  span.textContent = taskText;

  // Buttons container
  const btnGroup = document.createElement('div');

  // Complete button
  const toggleBtn = document.createElement('button');
  toggleBtn.textContent = "✔";
  toggleBtn.className = "btn btn-success btn-sm me-2";
  toggleBtn.onclick = () => {
    span.classList.toggle('completed');
  };

  // Delete button
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = "🗑";
  deleteBtn.className = "btn btn-danger btn-sm";
  deleteBtn.onclick = () => {
    li.remove();
  };

  // Append buttons
  btnGroup.appendChild(toggleBtn);
  btnGroup.appendChild(deleteBtn);

  // Append to li
  li.appendChild(span);
  li.appendChild(btnGroup);

  // Add to task list
  taskList.appendChild(li);

  // Clear input
  taskInput.value = "";
});