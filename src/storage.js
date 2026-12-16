import { Project } from "./project.js";
import { ProjectList } from "./project-list.js";

function saveProjects(projectList) {
  const arrayOfProjects = [];
  const listOfProjects = projectList.Projects;

  // have to do this as stringifying projectList.Projects doesn't bring its todos
  for (const project of listOfProjects) {
    const newObject = {
      name: project.name,
      id: project.id,
      todos: project.todos,
    };
    arrayOfProjects.push(newObject);
  }

  const textProjects = JSON.stringify(arrayOfProjects);

  localStorage.setItem("todo-list", textProjects);
}

function loadProjects() {
  const text = localStorage.getItem("todo-list");
  if (text === null) {
    const projectList = new ProjectList();
    projectList.addProject("Inbox");
    return projectList;
  } else {
    const reloadedData = JSON.parse(text);

    const newProjectList = new ProjectList();

    for (const plainObject of reloadedData) {
      const rebuiltProject = Project.fromData(plainObject);
      newProjectList.addExistingProject(rebuiltProject);
    }

    return newProjectList;
  }
}

export { saveProjects, loadProjects };
