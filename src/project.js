let project = [] //edited

export default function createProject(projectName) {

    project.push(projectName) //edited
    return{
        projectName,
        todos: [],
        addTodo(todo){
            this.todos.push(todo);
        }
    }
}
