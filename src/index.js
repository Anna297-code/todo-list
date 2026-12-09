import "./styles.css";

import { Project } from "./project.js";

const Project1 = new Project();

Project1.addTodo(
  "Buy milk",
  "Semi-skimmed",
  "2026-12-10",
  "low",
  "not done",
  "",
);
Project1.addTodo(
  "Finish stage 2",
  "Todo List",
  "2026-12-12",
  "high",
  "not done",
  "",
);

// ProjectName. get projects, get to do at first index, get its id
const first_todo_id = Project1.projects[0].id;
const second_todo_id = Project1.projects[1].id;

// Pass this into markComplete and delete

Project1.markComplete(first_todo_id);
Project1.delete(second_todo_id);

console.log(Project1.projects);
