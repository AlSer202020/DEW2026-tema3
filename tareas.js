const API_URL = "http://localhost:8000/";

const ulTaskList = document.getElementById("tasks-list");
const formCreateTask = document.getElementById("form-create-task");
const inputTitle = document.getElementById("title");
const selectPriority = document.getElementById("priority");
const ckbStartNode = document.getElementById("start-node");
const selectProject = document.getElementById("project");
let PROJECTS;

async function getTasks() {
  const url = API_URL + "tasks";
  try {
    const res = await fetch(url);

    if (!res.ok) {
      if (res.status === 404) {
        throw new Error(`404: No se encuentra el recurso tasks`);
      }
      if (res.status === 500) {
        throw new Error("500: Error interno en el servidor remoto");
      }
      throw new Error(`Error HTTP inesperado: ${res.status}`);
    }

    return await res.json();
  } catch (error) {
    console.error("Fallo al obtener la tarea: " + error.message);
    alert("Fallo al obtener el articulo");
  }
}
async function getProjects() {
  const url = API_URL + "projects";
  try {
    const res = await fetch(url);

    if (!res.ok) {
      if (res.status === 404) {
        throw new Error(`404: No se encuentra el recurso tasks`);
      }
      if (res.status === 500) {
        throw new Error("500: Error interno en el servidor remoto");
      }
      throw new Error(`Error HTTP inesperado: ${res.status}`);
    }

    return await res.json();
  } catch (error) {
    console.error("Fallo al obtener la tarea: " + error.message);
    alert("Fallo al obtener el articulo");
  }
}

async function createTask(task) {
  const url = API_URL + "tasks/";
  const options = {
    method: "POST",
    headers: {
      "Content-Type": "application/json", // Avisa al servidor de que el body es JSON
      Accept: "application/json", // Pide que la respuesta vuelva en JSON
    },
    body: JSON.stringify(task),
  };
  try {
    const res = await fetch(url, options);
    if (!res.ok) {
      throw new Error(`error HTTP ${res.status} ${res.statusText}`);
    }

    const newTask = await res.json();
    return newTask;
  } catch (error) {
    console.error("Fallo al obtener el artículo: " + error.message);
    alert("Fallo al crear tarea");
    return {
      name: "Error al crear la tarea" + error.message,
    };
  }
}

async function functioncreateExampleTask() {
  const exampleTask = {
    title: "Mi tarea desde el cliente",
    description:
      "Implement PyJWT token generation and Argon2 password hashing.",
    priority: "medium",
    estimated_hours: 8,
    project_id: 1,
    is_start_node: false,
    is_end_node: false,
    depends_on: [1, 2],
    assignees: ["ana.dev", "carlos.sec"],
  };

  const serverTask = await createTask(exampleTask);
  console.log(serverTask);
  showAllTasks();
}

function showTasks(tasks) {
  tasks.forEach((t) => {
    const li = document.createElement("li");
    li.textContent = t.title;
    ulTaskList.appendChild(li);
  });
}

async function showAllTasks() {
  ulTaskList.textContent = "Cargando...";
  const tasks = await getTasks();
  ulTaskList.textContent = "";
  showTasks(tasks);
}

formCreateTask.addEventListener("submit", async (e) => {
  e.preventDefault();
  const newTask = {
    title: inputTitle.value,
    description: "Descripción de algo...",
    priority: selectPriority.value,
    estimated_hours: 8,
    project_id: selectProject.value,
    is_start_node: false,
    is_end_node: false,
    depends_on: [],
    assignees: [],
  };
  const serverTask = await createTask(newTask);
  console.log(serverTask);
  showAllTasks();
});

async function getAllProjects() {
  PROJECTS = await getProjects();
  PROJECTS.forEach((p) => {
    const option = document.createElement("option");
    option.textContent = p.code + ":" + p.name;
    option.value = p.id;
    selectProject.appendChild(option);
  });
}

// ulTaskList.addEventListener("click" e=> {
//   const element = e.target
//   if (element.clssList.contains(".btnDelete"))

// })

getAllProjects();
showAllTasks();
