const todoForm = document.getElementById('TodoTaskForm');
const STORAGE_KEY = 'taskList';
let taskList = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
let AllTasksSection = document.getElementById('AllTasks');
let checkBoxInput = document.querySelector('.input[Type="checkbox"]');
console.log(checkBoxInput);


todoForm.addEventListener('submit', AddTasks);

function AddTasks(eve) {
    eve.preventDefault();
    const formData = new FormData(eve.target);
    const data = Object.fromEntries(formData.entries());
    console.log(data);

    updateTaskList(data.taskInput);
    console.log(data.taskInput);

    updateTaskList(data.taskInput);

    showTaskLists();


}

function updateTaskList(taskInput) {
    taskList.push({
        id: Date.now(),
        taskInput
    })

    saveMyTasksInLocalStorage();
}

function showTaskLists() {
    let ptask;

    taskList.forEach(element => {
        ptask = document.createElement('p');
        ptask.innerHTML = ` <input type="checkbox" name="taskChk" data-id="${element.id}" value="">
                <label for="taskChk">${element.taskInput}</label>
`;

    });

    AllTasksSection.appendChild(ptask);
}


function saveMyTasksInLocalStorage() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(taskList));

}
showTaskLists();