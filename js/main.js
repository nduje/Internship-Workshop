const body = document.querySelector("body");

const addTaskButton = document.querySelector(".add-task-button");
addTaskButton.addEventListener("click", () => handleAddTaskWindow());

const submitButton = document.querySelector(".submit-button");
submitButton.addEventListener("click", () => addTask());

const closeButton = document.querySelector(".close-button");
closeButton.addEventListener("click", () => handleAddTaskWindow());

function handleAddTaskWindow() {
    const addTaskForm = document.querySelector(".add-task-form");
    const toDoListContainer = document.querySelector(".to-do-list-container");

    addTaskForm.classList.toggle("hidden");
    toDoListContainer.classList.toggle("hidden");

    clearForm();
}

function clearForm() {
    const taskNameForm = document.querySelector(".task-name-form");
    const taskDescriptionForm = document.querySelector(".task-description-form");
    const taskDeadlineForm = document.querySelector(".calendar");
    const taskStatusForm = document.querySelector(".status-dropdown");

    taskNameForm.value = "";
    taskDescriptionForm.value = "";
    taskDeadlineForm.value = "";
    taskStatusForm.value = "";
}

function getCurrentDate() {
    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = now.getFullYear();

    return year + "-" + month + "-" + day;
}

function addTask() {
    const toDoListContainer = document.querySelector(".to-do-list");
    
    const taskContainer = document.createElement("div");
    taskContainer.className = "task";
    
    const taskPrimaryContainer = document.createElement("div");
    taskPrimaryContainer.className = "task-1";
    
    const taskSecondaryContainer = document.createElement("div");
    taskSecondaryContainer.className = "task-2";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    const taskName = document.createElement("h1");
    const taskDescription = document.createElement("p");
    const taskDeadline = document.createElement("h2");
    const taskStatus = document.createElement("h2");

    const taskNameForm = document.querySelector(".task-name-form");
    const taskDescriptionForm = document.querySelector(".task-description-form");
    const taskDeadlineForm = document.querySelector(".calendar");
    const taskStatusForm = document.querySelector(".status-dropdown");

    taskName.textContent = taskNameForm.value ? taskNameForm.value : "New Task";
    taskDescription.textContent = taskDescriptionForm.value;
    taskDeadline.textContent = taskDeadlineForm.value ? taskDeadlineForm.value : getCurrentDate();
    taskDeadline.className = "deadline"
    taskStatus.textContent = taskStatusForm.value ? taskStatusForm.value : "Not Started";
    taskStatus.className = "current-status"
    taskStatus.addEventListener("click", () => handleChangeStatus());

    taskPrimaryContainer.appendChild(checkbox);
    taskPrimaryContainer.appendChild(taskName);
    taskPrimaryContainer.appendChild(taskDeadline);
    taskPrimaryContainer.appendChild(taskStatus);
    taskSecondaryContainer.appendChild(taskDescription);

    taskContainer.appendChild(taskPrimaryContainer);
    taskContainer.appendChild(taskSecondaryContainer);

    toDoListContainer.appendChild(taskContainer);

    handleAddTaskWindow();
}

function handleChangeStatus() {
    const status = document.querySelector(".current-status");
    const statusValue = status.textContent;

    switch (statusValue) {
        case "Not Started":
            status.textContent = "In Progress";
            break;
        case "In Progress":
            status.textContent = "Done";
            break;
        case "Done":
            status.textContent = "Not Started";
            break;
    }
}