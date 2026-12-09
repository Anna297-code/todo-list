import "./styles.css";

import { ProjectList } from "./project-list.js";

const projectList = new ProjectList();
projectList.addProject("Inbox");
const work = projectList.addProject("Work");

projectList.defaultProject.addTodo("Buy milk", "Semi-skimmed", "2026-12-10", "low", "not done", "");
work.addTodo("Finish stage 3", "Todo List", "2026-12-12", "high", "not done", "");

console.log(projectList.projects);
console.log(projectList.defaultProject.todos);
console.log(projectList.getProject(work.id).todos);



