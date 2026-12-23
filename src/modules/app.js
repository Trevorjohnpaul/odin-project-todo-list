
import createProject from "./project.js";
import createTodo from "./todo.js";
import { saveProjects, loadProjects } from "./storage.js";

const projects = [];

let currentProject = null;

function initializeApp() {
    const savedProjects = loadProjects();

    if (savedProjects.length > 0) {
        savedProjects.forEach((savedProject) => {
            const project = createProject(savedProject.name);

            savedProject.todos.forEach((savedTodo) => {
                const todo = createTodo(
                    savedTodo.title,
                    savedTodo.description,
                    savedTodo.dueDate,
                    savedTodo.priority
                );

                todo.completed = savedTodo.completed;

                project.addTodo(todo);
            });

            projects.push(project);
        });

        currentProject = projects[0];
    } else {
        const defaultProject = createProject("Default Project");

        projects.push(defaultProject);
        currentProject = defaultProject;

        saveAppData();
    }
}

function addProject(name) {
    const newProject = createProject(name);

    projects.push(newProject);
    currentProject = newProject;

    saveAppData();

    return newProject;
}

function getProjects() {
    return projects;
}

function getCurrentProject() {
    return currentProject;
}

function setCurrentProject(project) {
    if (projects.includes(project)) {
        currentProject = project;
    }
}

function saveAppData() {
    saveProjects(projects);
}

export {
    initializeApp,
    addProject,
    getProjects,
    getCurrentProject,
    setCurrentProject,
    saveAppData
};
