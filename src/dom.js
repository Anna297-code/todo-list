let openProjectId = null;

function renderTodos(project) {
  console.log(project);
  console.log(project.todos);

  const project_name_element = document.getElementById("project-name");
  project_name_element.textContent = project.name;

  const todolist_element = document.getElementById("todo-list");
  todolist_element.innerHTML = "";

  for (const todo of project.todos) {
    const todo_element = document.createElement("li");

    todo_element.textContent = todo.title + " " + todo.dueDate;
    todolist_element.appendChild(todo_element);

    if (todo.priority === "high") {
      todo_element.classList.add("priority-high");
    } else if (todo.priority === "medium") {
      todo_element.classList.add("priority-medium");
    } else {
      todo_element.classList.add("priority-low");
    }
  }
}

const project_list_element = document.getElementById("project-list");

function renderProjects(projectList) {
  //Empty the #project-list element
  project_list_element.innerHTML = "";
  //Loop over projectList.projects
  for (const project of projectList.Projects) {
    //For each project, make an li with a button showing its name
    const list_element = document.createElement("li");
    const button = document.createElement("button");
    button.textContent = project.name;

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

function startPage(projectList) {
  openProjectId = projectList.defaultProject.id;
  renderProjects(projectList);
  renderTodos(projectList.defaultProject);
  newProjectForm(projectList);
  newToDoForm(projectList);
}

function redraw(projectList) {
  renderProjects(projectList);
  const openProject = projectList.getProject(openProjectId);
  renderTodos(openProject);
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
  const newToDoButton = document.getElementById("new-to-do-button");
  const form = document.getElementById("to-do-form");
  const inputTitle = document.getElementById("new-to-do-title");
  const inputDescription = document.getElementById("new-to-do-description");
  const inputDueDate = document.getElementById("new-to-do-date");
  const inputPriority = document.getElementById("new-to-do-priority");
  const inputProjectSelect = document.getElementById("new-to-do-project");
  const cancelButton = document.getElementById("cancel-to-do-button");

  newToDoButton.addEventListener("click", function () {
    form.classList.remove("hidden");
    inputProjectSelect.innerHTML = "";

    for (const project of projectList.Projects) {
      const optionElement = document.createElement("option");
      optionElement.textContent = project.name;
      optionElement.value = project.id;
      inputProjectSelect.appendChild(optionElement);
    }

    inputProjectSelect.value = openProjectId;
  });

  cancelButton.addEventListener("click", function () {
    form.reset();
    form.classList.add("hidden");
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const foundProject = projectList.getProject(inputProjectSelect.value);
    foundProject.addTodo(
      inputTitle.value,
      inputDescription.value,
      inputDueDate.value,
      inputPriority.value,
      "not done",
      "",
    );
    redraw(projectList);
    form.classList.add("hidden");
    form.reset();
  });
}

export { startPage };
