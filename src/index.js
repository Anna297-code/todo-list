import "./styles.css";

import { ProjectList } from "./project-list.js";
import { startPage } from "./dom.js";

const projectList = new ProjectList();
// creates a new projectList called projectList

projectList.addProject("Inbox");
// add a project "Inbox" to projectList

const work = projectList.addProject("Work");
// add a project "Work" to projectList and assign it to work

projectList.defaultProject.addTodo(
  "Buy milk",
  "Semi-skimmed",
  "2026-12-10",
  "low",
  "not done",
  "",
);
// To the first project in projectList, "Inbox", add the todo "Buy milk"

work.addTodo(
  "Finish stage 3",
  "Todo List",
  "2026-12-12",
  "high",
  "not done",
  "",
);
// To the work project add the todo "Finish stage 3"

startPage(projectList);
// pass projectList into startPage
