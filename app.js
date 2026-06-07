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
});