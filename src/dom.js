import { format, parseISO, isValid } from "date-fns";
import { saveProjects } from "./storage.js";

let openProjectId = null;
let currentList = null;
let todoBeingEdited = null;
let justTicked = null;

const todo_list_element = document.getElementById("todo-list");

function makeDetails(todo) {
  // make the details, summary and ul (the lines you have now)
  const detailsElement = document.createElement("details");
  const summaryElement = document.createElement("summary");
  const todo_title = document.createElement("span");
  todo_title.classList.add("todo-title");
  todo_title.textContent = todo.title;
  const todo_date = document.createElement("span");
  todo_date.classList.add("todo-date");

  const parsedDate = parseISO(todo.dueDate); // parsedDate is the date's timestamp

  if (todo === justTicked) {
    detailsElement.classList.add("just-done");
  }

  if (isValid(parsedDate)) {
    const formattedDate = format(parsedDate, "d MMM yyyy");
    todo_date.textContent = formattedDate;
  } else {
    todo_date.textContent = "No date";
  }

  summaryElement.appendChild(todo_title);
  summaryElement.appendChild(todo_date);

  const hiddenDetails = document.createElement("ul");

  const listElement1 = document.createElement("li");
  listElement1.textContent = todo.description;
  const listElement2 = document.createElement("li");
  listElement2.textContent = todo.priority;
  const listElement3 = document.createElement("li");
  listElement3.textContent = todo.notes;

  hiddenDetails.appendChild(listElement1);
  hiddenDetails.appendChild(listElement2);
  hiddenDetails.appendChild(listElement3);
  detailsElement.appendChild(hiddenDetails);

  detailsElement.appendChild(summaryElement);
  // add the priority class and, if complete, the "complete" class

  if (todo.status === "complete") {
    detailsElement.classList.add("complete");
  }

  // return the details
  return detailsElement;
}

function makeCheckbox(todo) {
  // make the checkbox, ticked if todo.status is complete
  const checkBox = document.createElement("input");
  checkBox.type = "checkbox";

  if (todo.status === "complete") {
    checkBox.checked = true;
  } else {
    checkBox.checked = false;
  }

  // click → todo.markComplete(), then redraw(currentList)
  checkBox.addEventListener("click", function () {
    if (todo.status === "complete") {
      todo.markNotDone();
    } else {
      todo.markComplete();
      justTicked = todo;
    }

    redraw(currentList);
    justTicked = null;
  });
  // return the checkbox
  return checkBox;
}

function makeEditButton(todo) {
  const editButton = document.createElement("button");
  editButton.textContent = "Edit";

  const form = document.getElementById("to-do-form");
  const inputTitle = document.getElementById("new-to-do-title");
  const inputDescription = document.getElementById("new-to-do-description");
  const inputDueDate = document.getElementById("new-to-do-date");
  const inputPriority = document.getElementById("new-to-do-priority");
  const inputNotes = document.getElementById("new-to-do-notes");
  const projectField = document.getElementById("project-field");
  const editButtonHeading = document.getElementById("to-do-form-heading");

  editButton.addEventListener("click", function () {
    todoBeingEdited = todo;
    inputTitle.value = todo.title;
    inputDescription.value = todo.description;
    inputDueDate.value = todo.dueDate;
    inputPriority.value = todo.priority;
    inputNotes.value = todo.notes;

    form.classList.remove("hidden");
    projectField.classList.add("hidden");
    editButtonHeading.textContent = "Edit to-do";
  });

  return editButton;
}

function makeDeleteButton(todo, project) {
  // make the button
  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";

  // click → project.delete(todo.id), then redraw(currentList)
  deleteButton.addEventListener("click", function () {
    project.delete(todo.id);
    redraw(currentList);
  });
  // return the button
  return deleteButton;
}

function makeTodoItem(todo, project) {
  // make the li
  const todo_element = document.createElement("li");
  if (todo.priority === "high") {
    todo_element.classList.add("priority-high");
  } else if (todo.priority === "medium") {
    todo_element.classList.add("priority-medium");
  } else {
    todo_element.classList.add("priority-low");
  }
  // append makeCheckbox(todo), makeDetails(todo) and makeDeleteButton(todo, project)
  const checkBox1 = makeCheckbox(todo);
  const makeDetails1 = makeDetails(todo);
  const editButton1 = makeEditButton(todo);
  const makeDeleteButton1 = makeDeleteButton(todo, project);

  todo_element.appendChild(checkBox1);
  todo_element.appendChild(makeDetails1);
  todo_element.appendChild(editButton1);
  todo_element.appendChild(makeDeleteButton1);

  // return the li
  return todo_element;
}

function renderTodos(project) {
  // set the heading, empty the list
  const project_name_element = document.getElementById("project-name");
  project_name_element.textContent = project.name;
  todo_list_element.innerHTML = "";

  if (project.todos.length === 0) {
    const noToDosElement = document.createElement("li");
    noToDosElement.classList.add("empty-message");
    noToDosElement.textContent = "Nothing to do, go and put the kettle on :)";
    todo_list_element.appendChild(noToDosElement);
  }

  // for each todo: append makeTodoItem(todo, project) to the list
  for (const todo of project.todos) {
    const makeTodoItem1 = makeTodoItem(todo, project);
    todo_list_element.appendChild(makeTodoItem1);
  }
}

function renderProjects(projectList) {
  const project_list_element = document.getElementById("project-list");
  //Empty the #project-list element
  project_list_element.innerHTML = "";
  //Loop over projectList.projects
  for (const project of projectList.Projects) {
    //For each project, make an li with a button showing its name
    const list_element = document.createElement("li");
    const button = document.createElement("button");
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    button.textContent = project.name;

    if (project !== projectList.defaultProject) {
      list_element.appendChild(deleteButton);
    }

    deleteButton.addEventListener("click", function () {
      if (project.id === openProjectId) {
        openProjectId = projectList.defaultProject.id;
      }
      projectList.delete(project.id);
      redraw(currentList);
    });

    list_element.appendChild(button);
    project_list_element.appendChild(list_element);

    //When a button is clicked set openProjectId to that project's id
    // Then call renderTodos(project)
    button.addEventListener("click", function () {
      openProjectId = project.id;

      renderTodos(project);
    });
  }
}

function projectsToggle() {
  const toggle = document.getElementById("projects-toggle");
  const panel = document.getElementById("projects-panel");
  toggle.addEventListener("click", function () {
    panel.classList.toggle("hidden");
  });
}

function startPage(projectList) {
  const today = document.getElementById("today");
  today.textContent = format(new Date(), "EEEE d MMMM yyyy");
  openProjectId = projectList.defaultProject.id;
  currentList = projectList;
  renderProjects(projectList);
  renderTodos(projectList.defaultProject);
  newProjectForm(projectList);
  newToDoForm(projectList);
  projectsToggle();
}
// start page sets openProjectId = todo "Inbox" id value
// call renderProjects and pass in the projectList

function redraw(projectList) {
  renderProjects(projectList);
  const openProject = projectList.getProject(openProjectId);
  renderTodos(openProject);
  saveProjects(projectList);
}

function newProjectForm(projectList) {
  const newProjectButton = document.getElementById("new-project-button");
  const form = document.getElementById("project-form");
  const input = document.getElementById("new-project-name");
  const cancelButton = document.getElementById("cancel-project-button");

  newProjectButton.addEventListener("click", function () {
    form.classList.remove("hidden");
  });

  cancelButton.addEventListener("click", function () {
    form.reset();
    form.classList.add("hidden");
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    projectList.addProject(input.value);
    redraw(projectList);
    form.reset();
    form.classList.add("hidden");
  });
}

function newToDoForm(projectList) {
  const projectField = document.getElementById("project-field");
  const newToDoButton = document.getElementById("new-to-do-button");
  const form = document.getElementById("to-do-form");
  const inputTitle = document.getElementById("new-to-do-title");
  const inputDescription = document.getElementById("new-to-do-description");
  const inputDueDate = document.getElementById("new-to-do-date");
  const inputPriority = document.getElementById("new-to-do-priority");
  const inputProjectSelect = document.getElementById("new-to-do-project");
  const inputNotes = document.getElementById("new-to-do-notes");
  const cancelButton = document.getElementById("cancel-to-do-button");
  const editButtonHeading = document.getElementById("to-do-form-heading");

  newToDoButton.addEventListener("click", function () {
    todoBeingEdited = null;
    form.classList.remove("hidden");
    inputProjectSelect.innerHTML = "";
    editButtonHeading.textContent = "New to-do";
    projectField.classList.remove("hidden");

    for (const project of projectList.Projects) {
      const optionElement = document.createElement("option");
      optionElement.textContent = project.name;
      optionElement.value = project.id;
      inputProjectSelect.appendChild(optionElement);
    }

    inputProjectSelect.value = openProjectId;
  });

  cancelButton.addEventListener("click", function () {
    todoBeingEdited = null;
    form.reset();
    form.classList.add("hidden");
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (todoBeingEdited !== null) {
      todoBeingEdited.update(
        inputTitle.value,
        inputDescription.value,
        inputDueDate.value,
        inputPriority.value,
        inputNotes.value,
      );
      todoBeingEdited = null;
      redraw(currentList);
      form.classList.add("hidden");
      form.reset();
    } else {
      const foundProject = projectList.getProject(inputProjectSelect.value);

      foundProject.addTodo(
        inputTitle.value,
        inputDescription.value,
        inputDueDate.value,
        inputPriority.value,
        "not done",
        inputNotes.value,
      );

      todoBeingEdited = null;
      redraw(currentList);
      form.classList.add("hidden");
      form.reset();
    }
  });
}

export { startPage };
