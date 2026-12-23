
import createTodo from "./modules/todo.js";

import {
    initializeApp,
    addProject,
    getProjects,
    getCurrentProject,
    setCurrentProject,
    saveAppData
} from "./modules/app.js";

// Initialize application and load saved data
initializeApp();

// Select HTML elements
const projectList = document.querySelector("#project-list");
const projectTitle = document.querySelector("#project-title");
const todoList = document.querySelector("#todo-list");

const addProjectBtn = document.querySelector("#add-project-btn");
const addTodoBtn = document.querySelector("#add-todo-btn");

const todoDialog = document.querySelector("#todo-dialog");
const todoForm = document.querySelector("#todo-form");
const cancelTodoBtn = document.querySelector("#cancel-todo-btn");

const todoTitle = document.querySelector("#todo-title");
const todoDescription = document.querySelector("#todo-description");
const todoDate = document.querySelector("#todo-date");
const todoPriority = document.querySelector("#todo-priority");
const todoFormTitle = document.querySelector("#todo-form-title");

let editingTodo = null;

// Display projects
function renderProjects() {
    projectList.replaceChildren();

    getProjects().forEach((project) => {
        const listItem = document.createElement("li");
        const projectButton = document.createElement("button");

        projectButton.textContent = project.name;

        projectButton.addEventListener("click", () => {
            setCurrentProject(project);
            renderProjects();
            renderTodos();
        });

        if (project === getCurrentProject()) {
            projectButton.classList.add("active-project");
        }

        listItem.appendChild(projectButton);
        projectList.appendChild(listItem);
    });
}

// Display todos
function renderTodos() {
    const currentProject = getCurrentProject();

    projectTitle.textContent = currentProject.name;

    todoList.replaceChildren();

    currentProject.getTodos().forEach((todo) => {
        const todoItem = document.createElement("div");
        todoItem.classList.add("todo-item");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = todo.completed;

        checkbox.addEventListener("change", () => {
            todo.toggleComplete();
            saveAppData();
            renderTodos();
        });

        const title = document.createElement("span");
        title.textContent = todo.title;

        if (todo.completed) {
            title.classList.add("completed");
        }

        const detailsButton = document.createElement("button");
        detailsButton.textContent = "Details";

        detailsButton.addEventListener("click", () => {
            const details = document.createElement("p");

            details.textContent =
                `${todo.description} | Due: ${todo.dueDate}`;

            if (todoItem.querySelector(".todo-details")) {
                todoItem.querySelector(".todo-details").remove();
                detailsButton.textContent = "Details";
            } else {
                details.classList.add("todo-details");
                todoItem.appendChild(details);
                detailsButton.textContent = "Hide Details";
            }
        });

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";

        editButton.addEventListener("click", () => {
            openTodoForm(todo);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            currentProject.removeTodo(todo);
            saveAppData();
            renderTodos();
        });

        const priority = document.createElement("span");
        priority.classList.add("priority");
        priority.textContent = todo.priority;

        todoItem.append(
            checkbox,
            title,
            priority,
            detailsButton,
            editButton,
            deleteButton
        );

        todoList.appendChild(todoItem);
    });
}

// Open form for creating or editing
function openTodoForm(todo = null) {
    editingTodo = todo;

    todoForm.reset();

    if (todo) {
        todoFormTitle.textContent = "Edit Todo";

        todoTitle.value = todo.title;
        todoDescription.value = todo.description;
        todoDate.value = todo.dueDate;
        todoPriority.value = todo.priority;
    } else {
        todoFormTitle.textContent = "Add Todo";
    }

    todoDialog.showModal();
}

// Create a project
addProjectBtn.addEventListener("click", () => {
    const projectName = prompt("Enter project name:");

    if (projectName && projectName.trim()) {
        addProject(projectName.trim());
        renderProjects();
        renderTodos();
    }
});

// Open new todo form
addTodoBtn.addEventListener("click", () => {
    openTodoForm();
});

// Save todo
todoForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = todoTitle.value.trim();
    const description = todoDescription.value.trim();
    const dueDate = todoDate.value;
    const priority = todoPriority.value;

    if (!title || !dueDate) {
        return;
    }

    if (editingTodo) {
        editingTodo.update(
            title,
            description,
            dueDate,
            priority
        );
    } else {
        const newTodo = createTodo(
            title,
            description,
            dueDate,
            priority
        );

        getCurrentProject().addTodo(newTodo);
    }

    saveAppData();

    todoDialog.close();
    renderTodos();
});

// Cancel form
cancelTodoBtn.addEventListener("click", () => {
    todoDialog.close();
    editingTodo = null;
});

// Initial display
renderProjects();
renderTodos();
