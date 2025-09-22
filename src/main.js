import createTodo from "./todo.js";
import createProject from "./project.js"

let projects = [];

const project1 = createProject("morning")
projects.push(project1);

const todo1 = createTodo("title", "djdfjlk", "kdfoik", "knfmweomo")

project1.addTodo(todo1);

// console.log(projects);


console.log(project1.todos[0]); // prints the full todo object
console.log(JSON.stringify(projects, null, 2)); // prints everything nicely


