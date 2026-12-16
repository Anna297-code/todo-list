import { Todo } from "./todo.js";

class Project {
  constructor(name) {
    this.name = name;
    this.id = crypto.randomUUID();
  }
  #todolist = [];

  addTodo(title, description, dueDate, priority, status, notes) {
    const Todo1 = new Todo(
      title,
      description,
      dueDate,
      priority,
      status,
      notes,
    );
    this.#todolist.push(Todo1);
    return Todo1;
  }

  addExistingTodo(todo) {
    this.#todolist.push(todo);
  }

  markComplete(id) {
    for (const item of this.#todolist) {
      if (item.id === id) {
        item.markComplete();
      }
    }
  }

  delete(id) {
    const index = this.#todolist.findIndex(function (todo) {
      return todo.id === id;
    });

    if (index !== -1) {
      this.#todolist.splice(index, 1);
    }
  }

  get todos() {
    return [...this.#todolist];
  }

  static fromData(data) {
    const newProject = new Project(data.name);
    newProject.id = data.id;

    for (const todo of data.todos) {
      const reloadedTodo = Todo.fromData(todo);
      newProject.addExistingTodo(reloadedTodo);
    }

    return newProject;
  }
}

export { Project };
