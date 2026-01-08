// ===== Storage (B版：localStorage) =====
const STORAGE_KEY = "todoA.items";

function saveToStorage(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function loadFromStorage() {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}
// ===== DOM =====
const todoInput = document.querySelector("#todoInput");
const addBtn = document.querySelector("#addBtn");
const todoList = document.querySelector("#todoList");
const filtersGroup = document.querySelector(".filters__group");

if (filtersGroup) {
  filtersGroup.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;

    currentFilter = btn.dataset.filter;
    updateFilterUI();
    render();
  });
}

// ===== State（資料狀態：A版先放記憶體，不做保存） =====
let todos = loadFromStorage(); // 每筆格式：{ id: string, text: string, completed: boolean }
let currentFilter = "all"; // all | active | completed

// ===== Utils =====
function createId() {
  // A版先用時間+亂數做唯一 id（B/C 版可替換成更嚴謹策略）
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function normalizeText(value) {
  // 去頭尾空白，避免「只輸入空白」也被新增
  return value.trim();
}

function getVisibleTodos(todos, filter) {
  switch (filter) {
    case "active":
      return todos.filter((t) => !t.completed);
    case "completed":
      return todos.filter((t) => t.completed);
    default:
      return todos;
  }
}

function updateFilterUI() {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.filter === currentFilter);
  });
}

// ===== Render（用 state 渲染畫面，避免手動到處改 DOM） =====
function render() {
  const visibleTodos = getVisibleTodos(todos, currentFilter);

  todoList.innerHTML = visibleTodos
    .map((todo) => {
      return `
        <li class="todo-item ${todo.completed ? "completed" : ""}" data-id="${todo.id}">
          <input class="toggle" type="checkbox" ${todo.completed ? "checked" : ""} />
          <span class="todo-text"></span>
          <button class="delete-btn" type="button">Delete</button>
        </li>
      `;
    })
    .join("");


  // 重要：文字要用 textContent 填，避免 XSS（先建立一個安全的填法）
  const items = todoList.querySelectorAll(".todo-item");
  items.forEach((item) => {
    const id = item.dataset.id;
    const todo = visibleTodos.find((t) => t.id === id);
    item.querySelector(".todo-text").textContent = todo.text;
  });
}
// ===== Actions（只改 state，不直接改畫面；改完統一 render） =====
function addTodo(rawText) {
  const text = normalizeText(rawText);
  if (!text) return;

  const newTodo = {
    id: createId(),
    text,
    completed: false,
  };

  todos = [...todos, newTodo];
  saveToStorage(todos);
  render();
}

function toggleTodo(id) {
  todos = todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t));
  saveToStorage(todos);
  render();
}

function deleteTodo(id) {
  todos = todos.filter((t) => t.id !== id);
  saveToStorage(todos);
  render();
}

// ===== Events =====
// A3：按鈕新增
addBtn.addEventListener("click", () => {
  addTodo(todoInput.value);
  todoInput.value = "";
  todoInput.focus();
});

// A3：Enter 新增
todoInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addTodo(todoInput.value);
    todoInput.value = "";
  }
});

// 事件委派：處理 checkbox / delete
todoList.addEventListener("click", (e) => {
  const item = e.target.closest(".todo-item");
  if (!item) return;

  const id = item.dataset.id;

  if (e.target.classList.contains("delete-btn")) {
    deleteTodo(id);
  }
});

todoList.addEventListener("change", (e) => {
  const item = e.target.closest(".todo-item");
  if (!item) return;

  const id = item.dataset.id;

  if (e.target.classList.contains("toggle")) {
    toggleTodo(id);
  }
});

// ===== Init =====
updateFilterUI();
render();
