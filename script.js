const list = document.getElementById('todo-list')
const itemCountSpan = document.getElementById('item-count')
const uncheckedCountSpan = document.getElementById('unchecked-count')

let todos = [
  { id: 1, text: 'Вивчити HTML', checked: true },
  { id: 2, text: 'Вивчити CSS', checked: true },
  { id: 3, text: 'Вивчити JavaScript', checked: false }
]

function newTodo() {
  const todoText = prompt('Введіть нову справу')

  if (!todoText || todoText.trim() === '') {
    return
  }

  const newTask = {
    id: Date.now(),
    text: todoText,
    checked: false
  }

  todos.push(newTask)

  render(todos)
  updateCounter()
}

function renderTodo(todo) {
  return `
    <li class="list-group-item">
      <input 
        type="checkbox" 
        class="form-check-input me-2"
        id="${todo.id}"
        ${todo.checked ? 'checked' : ''}
        onchange="checkTodo(${todo.id})"
      />

      <label for="${todo.id}">
        <span class="${todo.checked ? 'text-success text-decoration-line-through' : ''}">
          ${todo.text}
        </span>
      </label>

      <button 
        class="btn btn-danger btn-sm float-end"
        onclick="deleteTodo(${todo.id})"
      >
        delete
      </button>
    </li>
  `
}

function render(todos) {
  const html = todos.map(renderTodo).join('')

  list.innerHTML = html
}

function updateCounter() {
  itemCountSpan.innerText = todos.length

  const uncheckedTodos = todos.filter(todo => !todo.checked)

  uncheckedCountSpan.innerText = uncheckedTodos.length
}

function deleteTodo(id) {
  todos = todos.filter(todo => todo.id !== id)

  render(todos)
  updateCounter()
}

function checkTodo(id) {
  todos = todos.map(todo => {
    if (todo.id === id) {
      return {
        ...todo,
        checked: !todo.checked
      }
    }

    return todo
  })

  render(todos)
  updateCounter()
}

render(todos)
updateCounter()