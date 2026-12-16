import "./styles.css";
import { startPage } from "./dom.js";
import { loadProjects } from "./storage.js";


const projectList = loadProjects();
startPage(projectList);
