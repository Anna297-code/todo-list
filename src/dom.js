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
    todolist_element.appendChild(todo_element)

    if (todo.priority === "high") {
      todo_element.classList.add("priority-high");
    } else if (todo.priority === "medium") {
      todo_element.classList.add("priority-medium");
    } else {
      todo_element.classList.add("priority-low");
    }
    
    
  }
}

function renderProjects(projectList) {
  //Empty the #project-list element
  const project_list_element = document.getElementById("project-list");
  project_list_element.innerHTML = "";
  //Loop over projectList.projects
  for (const project of projectList.Projects) {
    console.log(project);
    
    //For each project, make an li with a button showing its name
    const list_element = document.createElement("li");
    const button = document.createElement("button");
    button.textContent = project.name;

    list_element.appendChild(button)
    project_list_element.appendChild(list_element)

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
}

export { startPage };
