
function saveProjects(projects) {
    const projectData = projects.map((project) => {
        return {
            name: project.name,
            todos: project.getTodos()
        };
    });

    localStorage.setItem("todoProjects", JSON.stringify(projectData));
}

function loadProjects() {
    const savedData = localStorage.getItem("todoProjects");

    if (!savedData) {
        return [];
    }

    try {
        return JSON.parse(savedData);
    } catch (error) {
        console.error("Could not load saved projects:", error);
        return [];
    }
}

export { saveProjects, loadProjects };
