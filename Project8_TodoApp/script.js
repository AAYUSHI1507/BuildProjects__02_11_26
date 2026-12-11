const todoForm = document.getElementById('TodoTaskForm');
const STORAGE_KEY = 'taskList';
let taskList = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
let AllTasksSection = document.getElementById('AllTasks');

todoForm.addEventListener('submit', AddTasks);

function AddTasks(eve) {
    eve.preventDefault();
    const formData = new FormData(eve.target);
    const data = Object.fromEntries(formData.entries());
    console.log(data);

    updateTaskList(data.taskInput);
    console.log(data.taskInput);


}

function updateTaskList(taskInput) {
    taskList.push({
        id: Date.now(),
        taskInput
    })

    saveMyTasksInLocalStorage();
}

function showTaskLists() {
    let ptask = document.createElement('p');
    ptask.innerHTML = ` <input type="checkbox" name="taskChk" id="taskChk" value="erw">
                <label for="taskChk">fgd</label>
`;

    AllTasksSection.appendChild(ptask);
}

function saveMyTasksInLocalStorage() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarklist));

}