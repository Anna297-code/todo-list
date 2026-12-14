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

  update(title, description, dueDate, priority, notes) {
    this.title = title;
    this.description = description;
    this.dueDate = dueDate;
    this.priority = priority;
    this.notes = notes;
  }
}

export { Todo };
