<<<<<<< HEAD
const  toggleBtn =document.getElementById('themeToggle');
const html = document.documentElement
toggleBtn.addEventListener('click', function(){
if(html.getAttribute('data-theme') === 'dark'){
    html.setAttribute('data-theme', 'light');
} else {
    html.setAttribute('data-theme', 'dark');
}
});

const btnNewTask = document.getElementById('btnNewTask');
const modalOverlay = document.getElementById('modalOverlay');
const btnCancel = document.getElementById('btnCancel');

btnNewTask.addEventListener('click', function(){
    modalOverlay.classList.add('open');
});
btnCancel.addEventListener('click', function() {
    modalOverlay.classList.remove('open');
});
const btnSubmit = document.getElementById('btnSubmit');
const taskTitleInput = document.getElementById('taskTitle');
btnSubmit.addEventListener('click', function(){ 
    const title = taskTitleInput.value.trim();
    if (title === '') return;
    const card = document.createElement('div');
    card.classList.add('task-card');
    card.innerHTML = `
    <div class="card-title">${title}</div>
    <button data-action="delete">Delete</button>
`;

const todoList = document.getElementById('list-todo');
todoList.appendChild(card);
tasks.push({ title: title });
saveState();
taskTitleInput.value = '';
modalOverlay.classList.remove('open');

});
const boardWrapper = document.getElementById('boardWrapper');
boardWrapper.addEventListener('click', function(e) {
    const action = e.target.dataset.action;
    if (action === 'delete') {
    const card = e.target.closest('.task-card');
    card.remove();
}
});

const searchInput = document.getElementById('searchInput');

searchInput.addEventListener('input', function() {
    const query = searchInput.value.trim().toLowerCase();

    document.querySelectorAll('.task-card').forEach(function(card) {
        const title = card.querySelector('.card-title').textContent.toLowerCase();
        if (title.includes(query)) {
            card.classList.remove('hidden');
        } else {
            card.classList.add('hidden');
        }
    });
});

let tasks = [];

function saveState() {
    localStorage.setItem('taskflow_tasks', JSON.stringify(tasks));
}

function loadState() {
    const saved = localStorage.getItem('taskflow_tasks');
    if (saved) {
        tasks = JSON.parse(saved);
        tasks.forEach(function(task) {
            const card = document.createElement('div');
            card.classList.add('task-card');
            card.innerHTML = `
                <div class="card-title">${task.title}</div>
                <button data-action="delete">Delete</button>
            `;
            document.getElementById('list-todo').appendChild(card);
        });
    }
}

document.addEventListener('DOMContentLoaded', function() {
    loadState();
=======
let tasks = [
  { id: 1, title: 'Set up project repository', desc: 'Initialize git and folder structure', priority: 'high', tag: 'Dev', col: 'done' },
  { id: 2, title: 'Design wireframes for dashboard', desc: 'Low-fi mockups for all screens', priority: 'high', tag: 'Design', col: 'done' },
  { id: 3, title: 'Implement DOM event delegation', desc: 'Use a single listener on parent nodes', priority: 'medium', tag: 'Dev', col: 'prog' },
  { id: 4, title: 'Write unit tests for task CRUD', desc: 'Cover add, move, and delete flows', priority: 'medium', tag: 'QA', col: 'prog' },
  { id: 5, title: 'Add drag-and-drop support', desc: 'Native HTML5 drag API', priority: 'high', tag: 'Dev', col: 'todo' },
  { id: 6, title: 'Responsive mobile layout', desc: 'Media queries for columns below 700px', priority: 'medium', tag: 'Dev', col: 'todo' },
  { id: 7, title: 'User research interviews', desc: '5 participants, 30 min each', priority: 'low', tag: 'Research', col: 'todo' },
  { id: 8, title: 'Analytics section', desc: 'Real-time stat cards and progress bar', priority: 'high', tag: 'Dev', col: 'done' }
];

let nextId = 9;
let dragId = null;
let isLight = false;

// ── THEME ──
function toggleTheme() {
  isLight = !isLight;
  document.body.classList.toggle('light', isLight);

  const btn = document.querySelector('.btn-theme');
  if (btn) {
    btn.textContent = isLight ? '🌙 Dark mode' : '☀ Light mode';
  }
}

// ── MODAL ──
function openModal() {
  const modal = document.getElementById('modal');
  const title = document.getElementById('f-title');

  if (modal) modal.classList.add('open');
  if (title) title.focus();
}

function closeModal() {
  const modal = document.getElementById('modal');
  if (modal) modal.classList.remove('open');
}

// ── ADD TASK ──
function addTask() {
  const titleInput = document.getElementById('f-title');
  const descInput = document.getElementById('f-desc');
  const priorityInput = document.getElementById('f-priority');
  const tagInput = document.getElementById('f-tag');
  const colInput = document.getElementById('f-col');

  if (!titleInput || !descInput || !priorityInput || !tagInput || !colInput) {
    return;
  }

  const title = titleInput.value.trim();

  if (!title) {
    titleInput.style.borderColor = 'red';
    titleInput.focus();
    return;
  }

  tasks.push({
    id: nextId++,
    title,
    desc: descInput.value.trim(),
    priority: priorityInput.value,
    tag: tagInput.value,
    col: colInput.value
  });

  titleInput.value = '';
  descInput.value = '';
  priorityInput.value = 'medium';
  tagInput.value = 'Dev';
  colInput.value = 'todo';
  titleInput.style.borderColor = '';

  closeModal();
  render();
}

// ── DELETE TASK ──
function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  render();
}

// ── RENDER ──
function render() {
  const searchInput = document.getElementById('searchInput');
  const filterPriority = document.getElementById('filterPriority');
  const filterTag = document.getElementById('filterTag');

  if (!searchInput || !filterPriority || !filterTag) return;

  const q = searchInput.value.toLowerCase();
  const fp = filterPriority.value;
  const ft = filterTag.value;

  const filtered = tasks.filter(task => {
    const matchesSearch =
      !q ||
      task.title.toLowerCase().includes(q) ||
      task.desc.toLowerCase().includes(q);

    const matchesPriority = !fp || task.priority === fp;
    const matchesTag = !ft || task.tag === ft;

    return matchesSearch && matchesPriority && matchesTag;
  });

  ['todo', 'prog', 'done'].forEach(col => {
    const column = document.getElementById('col-' + col);
    const counter = document.getElementById('cnt-' + col);

    if (!column || !counter) return;

    const columnTasks = filtered.filter(task => task.col === col);

    counter.textContent = columnTasks.length;

    if (columnTasks.length === 0) {
      column.innerHTML = '<div class="empty">Drop tasks here</div>';
      return;
    }

    column.innerHTML = columnTasks.map(task => `
      <div class="task"
           draggable="true"
           data-id="${task.id}"
           ondragstart="dragStart(event, ${task.id})"
           ondragend="dragEnd(event)">

        <span class="task-priority p-${task.priority}">
          ${task.priority}
        </span>

        <div class="task-title">${task.title}</div>

        ${task.desc ? `<div class="task-desc">${task.desc}</div>` : ''}

        <div class="task-meta">
          <span class="task-tag">${task.tag}</span>

          <div class="task-actions">
            <button
              class="btn-icon"
              onclick="deleteTask(${task.id})">
              ✕
            </button>
          </div>
        </div>
      </div>
    `).join('');
  });

  updateAnalytics();
}

// ── ANALYTICS ──
function updateAnalytics() {
  const total = tasks.length;
  const todo = tasks.filter(t => t.col === 'todo').length;
  const prog = tasks.filter(t => t.col === 'prog').length;
  const done = tasks.filter(t => t.col === 'done').length;

  const totalEl = document.getElementById('s-total');
  const todoEl = document.getElementById('s-todo');
  const progEl = document.getElementById('s-prog');
  const doneEl = document.getElementById('s-done');
  const progressFill = document.getElementById('progress-fill');

  if (totalEl) totalEl.textContent = total;
  if (todoEl) todoEl.textContent = todo;
  if (progEl) progEl.textContent = prog;
  if (doneEl) doneEl.textContent = done;

  if (progressFill) {
    progressFill.style.width =
      total > 0 ? `${Math.round((done / total) * 100)}%` : '0%';
  }
}

// ── DRAG & DROP ──
function dragStart(event, id) {
  dragId = id;

  setTimeout(() => {
    const task = document.querySelector(`[data-id="${id}"]`);
    if (task) task.classList.add('dragging');
  }, 0);
}

function dragEnd() {
  const dragging = document.querySelector('.dragging');

  if (dragging) {
    dragging.classList.remove('dragging');
  }

  dragId = null;
}

function dragOver(event, col) {
  event.preventDefault();

  const target = document.getElementById('col-' + col);
  if (target) {
    target.classList.add('drag-over');
  }
}

function dragLeave(event) {
  event.currentTarget.classList.remove('drag-over');
}

function drop(event, col) {
  event.preventDefault();

  const target = document.getElementById('col-' + col);
  if (target) {
    target.classList.remove('drag-over');
  }

  if (dragId === null) return;

  const task = tasks.find(t => t.id === dragId);

  if (task) {
    task.col = col;
  }

  render();
}

// ── START APP AFTER DOM LOAD ──
window.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('modal');

  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === this) {
        closeModal();
      }
    });
  }

  render();
>>>>>>> 6b12938 (added js)
});