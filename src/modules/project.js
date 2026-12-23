function createProject(name){
    const todos =[];

    function addTodo(todo){
        todos.push(todo);
    }
    function removeTodo(todo){
        const index=todos.indexOf(todo);

        if (index !== -1){
            todos.splice(index,1);
        }
    }

    function getTodos(){
        return todos;
    }

    return{
        name,
        addTodo,
        removeTodo,
        getTodos
    };
}

export default createProject;