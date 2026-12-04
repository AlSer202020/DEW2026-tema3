const API_URL = "http://localhost:8000/";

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
async function createTask(task) {
  const url = API_URL + "tasks";
  const options = {
    method: "POST",
    Headers: {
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
}
