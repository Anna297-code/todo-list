import { Project } from "./project.js";

class ProjectList {
  #projects = [];

  addProject(name) {
    const projectA = new Project(name);
    this.#projects.push(projectA);
    return projectA;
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

  get defaultProject() {
    const firstProject = this.#projects[0];
    return firstProject;
  }
}

export { ProjectList };
