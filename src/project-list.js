import { Project } from "./project.js";

class ProjectList {
  #projects = [];

  addProject(name) {
    const projectA = new Project(name);
    this.#projects.push(projectA);
    return projectA;
  }

  addExistingProject(project) {
    this.#projects.push(project
    );
  }

  get Projects() {
    return [...this.#projects];
  }

  getProject(id) {
    for (const project of this.#projects) {
      if (project.id === id) {
        return project;
      }
    }
  }

   delete(id) {
    const index = this.#projects.findIndex(function (project) {
      return project.id === id;
    });

    if (index !== -1) {
      this.#projects.splice(index, 1);
    }
  }

  get defaultProject() {
    const firstProject = this.#projects[0];
    return firstProject;
  }
}

export { ProjectList };
