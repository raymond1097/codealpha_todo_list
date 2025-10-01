const todoList = JSON.parse(localStorage.getItem('todoList')) || [];

const renderTodoList = () => {
  let todoListHTML = ''

  todoList.forEach((todoObject, index) => {
    const {name, dueDate, completed} = todoObject
    const html = `
    <div>
      <input type="checkbox" class="js-complete-todo" data-index="${index}" ${completed ? "checked" : ""}>
      <span style="text-decoration: ${completed ? "line-through" : "none"}">
        ${name}
      </span>
    </div>
    <div>${dueDate}</div>
    <button class="delete-todo-button js-delete-todo-button" >Delete</button>
    <button class="edit-todo-button js-edit-todo-button" >Edit</button>
    `
    todoListHTML += html;
  })
    
  document.querySelector('.js-todo-list').innerHTML = todoListHTML

  //Delete
  document.querySelectorAll('.js-delete-todo-button').forEach((deleteButton, index) => {
    deleteButton.addEventListener('click', () => {
      todoList.splice(index, 1)
      renderTodoList()
    })
  })

  //Edit
  document.querySelectorAll('.js-edit-todo-button').forEach((editButton, index) => {
    editButton.addEventListener('click', () => {
      const inputElement = document.querySelector('.js-name-input');
      const dueDateInputElement = document.querySelector('.js-date-input');

      inputElement.value = todoList[index].name;
      dueDateInputElement.value = todoList[index].dueDate;

      // Remove old task, wait for user to re-add after editing
      todoList.splice(index, 1);
      renderTodoList();
    });
  });

  //Completion toggle
  document.querySelectorAll('.js-complete-todo').forEach((checkbox) => {
    checkbox.addEventListener('change', (e) => {
      const index = e.target.dataset.index
      todoList[index].completed = e.target.checked;
      renderTodoList() //Re-render with strike-through
    })
  })

  localStorage.setItem("todoList", JSON.stringify(todoList))
}
renderTodoList();

 document.querySelector('.js-add-todo-button').addEventListener('click', () => {
  addTodo();
 })

const addTodo = () => {
  const inputElement = document.querySelector('.js-name-input')
  const name = inputElement.value

  const dueDateInputElement = document.querySelector('.js-date-input')
  const dueDate = dueDateInputElement.value

  if (name && dueDate) {
    todoList.push({name, dueDate, completed: false})
  }

  if (!name || !dueDate) {
    alert("Please Enter a Task and Date")
    return;
  }

  inputElement.value = ''
  dueDateInputElement.value = ''

  renderTodoList()
}