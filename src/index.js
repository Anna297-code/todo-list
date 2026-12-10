import "./styles.css";

import { ProjectList } from "./project-list.js";
import { startPage } from "./dom.js";

const projectList = new ProjectList();
console.log("The project list variable holds: " + projectList);
console.log(
  "The projects in the project list variable before adding any: " +
    projectList.Projects,
);

projectList.addProject("Inbox");
console.log(projectList.Projects);

const work = projectList.addProject("Work");
console.log(projectList.Projects);

projectList.defaultProject.addTodo(
  "Buy milk",
  "Semi-skimmed",
  "2026-12-10",
  "low",
  "not done",
  "",
);
work.addTodo(
  "Finish stage 3",
  "Todo List",
  "2026-12-12",
  "high",
  "not done",
  "",
);
console.log(projectList.Projects);

startPage(projectList);
