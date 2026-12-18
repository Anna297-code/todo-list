class Todo {
  constructor(title, description, dueDate, priority, status, notes) {
    this.title = title;
    this.description = description;
    this.dueDate = dueDate;
    this.priority = priority;
    this.status = status;
    this.notes = notes;
    this.id = crypto.randomUUID();
  }

  markComplete() {
    this.status = "complete";
  }

  markNotDone() {
    this.status = "not done"
  }

  update(title, description, dueDate, priority, notes) {
    this.title = title;
    this.description = description;
    this.dueDate = dueDate;
    this.priority = priority;
    this.notes = notes;
  }

  static fromData(data){
    const newTodo = new Todo(data.title, data.description, data.dueDate, data.priority, data.status, data.notes)
    newTodo.id = data.id;
    return newTodo
  }
}



export { Todo };
