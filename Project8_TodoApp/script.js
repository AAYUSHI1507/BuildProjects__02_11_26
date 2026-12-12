const todoForm = document.getElementById('TodoTaskForm');
const taskInput = document.getElementById('taskInput');
const taskListContainer = document.getElementById('listOfTasks');
const STORAGE_KEY = 'taskList';
const sections = {
    AllTasks: document.getElementById('AllTasks'),
    ActiveTasks: document.getElementById('ActiveTasks'),
    completedTasks: document.getElementById('completedTasks')
};

let taskList = [];
try {
    const savedTasks = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    taskList = Array.isArray(savedTasks)
        ? savedTasks.map(task => ({ ...task, completed: Boolean(task.completed) }))
        : [];
} catch {
    taskList = [];
}

todoForm.addEventListener('submit', addTask);
taskListContainer.addEventListener('change', updateTaskStatus);
taskListContainer.addEventListener('click', deleteTask);
document.getElementById('ClearCompleted').addEventListener('click', clearCompleted);
window.addEventListener('hashchange', showSelectedSection);

function addTask(event) {
    event.preventDefault();
    const description = taskInput.value.trim();
    if (!description) return;

    taskList.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        taskInput: description,
        completed: false
    });
    taskInput.value = '';
    saveAndRender();
    taskInput.focus();
}

function updateTaskStatus(event) {
    if (event.target.type !== 'checkbox') return;

    const task = taskList.find(item => String(item.id) === event.target.dataset.id);
    if (!task) return;

    task.completed = event.target.checked;
    saveAndRender();
}

function deleteTask(event) {
    const deleteButton = event.target.closest('.task-delete');
    if (!deleteButton) return;

    taskList = taskList.filter(task => String(task.id) !== deleteButton.dataset.id);
    saveAndRender();
}

function clearCompleted(event) {
    event.preventDefault();
    taskList = taskList.filter(task => !task.completed);
    saveAndRender();
}

function saveAndRender() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(taskList));
    renderTasks();
}

function renderTasks() {
    Object.values(sections).forEach(section => {
        section.replaceChildren();
    });

    taskList.forEach(task => {
        const row = createTaskRow(task, 'AllTasks');
        sections.AllTasks.append(row);

        if (task.completed) {
            sections.completedTasks.append(createTaskRow(task, 'completedTasks'));
        } else {
            sections.ActiveTasks.append(createTaskRow(task, 'ActiveTasks'));
        }
    });

    const activeCount = taskList.filter(task => !task.completed).length;
    document.getElementById('noOfItemsLeft').textContent = `${activeCount} item${activeCount === 1 ? '' : 's'} left`;
    showSelectedSection();
}

function createTaskRow(task, sectionId) {
    const row = document.createElement('div');
    row.className = `task-item${task.completed ? ' completed' : ''}`;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.id = `${sectionId}-task-${task.id}`;
    checkbox.dataset.id = task.id;
    checkbox.checked = task.completed;

    const label = document.createElement('label');
    label.htmlFor = checkbox.id;
    label.textContent = task.taskInput;

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.className = 'task-delete';
    deleteButton.dataset.id = task.id;
    deleteButton.title = 'Delete task';
    deleteButton.setAttribute('aria-label', 'Delete task');

    const deleteIcon = document.createElement('i');
    deleteIcon.className = 'fa-solid fa-trash';
    deleteIcon.setAttribute('aria-hidden', 'true');
    deleteButton.append(deleteIcon);

    row.append(checkbox, label, deleteButton);
    return row;
}

function showSelectedSection() {
    const selectedSection = window.location.hash.slice(1);
    const sectionId = Object.hasOwn(sections, selectedSection) ? selectedSection : 'AllTasks';

    Object.entries(sections).forEach(([id, section]) => {
        section.hidden = id !== sectionId;
    });
}

renderTasks();