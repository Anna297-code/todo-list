import { Todo } from "./todo.js";

class Project {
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

  get projects() {
    return [...this.#todolist];
  }
}

export { Project };
