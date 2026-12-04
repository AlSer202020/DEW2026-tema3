const API_URL = 'https://jsonplaceholder.typicode.com/';

const inputUserId = document.getElementById('user-id');
const btnBuscarUser = document.getElementById('buscar-user');
const spanUserName = document.getElementById('user-name');

const inputPostId = document.getElementById('post-id');
const btnBuscarPost = document.getElementById('buscar-post');
const h3Title = document.getElementById('title');
const pBody = document.getElementById('body');

const listUsers = document.getElementById('user-list');
const listPosts = document.getElementById('post-list');

async function obtenerUsuario(id) {
  try {
    const url = API_URL + 'users/' + id;
    const respuesta = await fetch(url);

    // 1. Verificamos explícitamente si el estado HTTP fue exitoso (200-299)
    if (!respuesta.ok) {
      if (respuesta.status === 404) {
        throw new Error(`404: El usuario con ID ${id} no existe`);
      }
      if (respuesta.status === 500) {
        throw new Error("500: Error interno en el servidor remoto");
      }
      throw new Error(`Error HTTP inesperado: ${respuesta.status}`);
    }

    // 2. .json() también es asíncrono y devuelve una promesa, por lo que lleva await
    const usuario = await respuesta.json();
    return usuario;

  } catch (error) {
    // Captura tanto caídas de red como los errores lanzados en el if (!respuesta.ok)
    console.error("Fallo al obtener el usuario:", error.message);
    return {
        name: "Error al cargar el usuario: " + error.message
    }
  }
}

async function getPost(id) {
    try {
        const url = API_URL + "posts/" + id;
        const respuesta = await fetch(url);

        if (!respuesta.ok) {
            if (respuesta.status === 404) {
                throw new Error(`404: El artículo con ID ${id} no existe`);
            }
            if (respuesta.status === 500) {
                throw new Error("500: Error interno en el servidor remoto");
            }
            throw new Error(`Error HTTP inesperado: ${respuesta.status}`);
        } 

        const post = respuesta.json();
        return post;
    } catch (error) {
        console.error("Fallo al obtener el artículo: " + error.message);
        alert("Fallo al obtener el articulo");
    }
}

async function getUsers() {
  try {
    const url = API_URL + 'users';
    const respuesta = await fetch(url);

    // 1. Verificamos explícitamente si el estado HTTP fue exitoso (200-299)
    if (!respuesta.ok) {
      if (respuesta.status === 404) {
        throw new Error(`404: El usuario con ID ${id} no existe`);
      }
      if (respuesta.status === 500) {
        throw new Error("500: Error interno en el servidor remoto");
      }
      throw new Error(`Error HTTP inesperado: ${respuesta.status}`);
    }

    // 2. .json() también es asíncrono y devuelve una promesa, por lo que lleva await
    const usuarios = await respuesta.json();
    return usuarios;

  } catch (error) {
    // Captura tanto caídas de red como los errores lanzados en el if (!respuesta.ok)
    console.error("Fallo al obtener el usuario:", error.message);
    return {
        name: "Error al cargar el usuario: " + error.message
    }
  }
}

async function getUserPosts(idUser) {
  try {
    const url = API_URL + "users/" + idUser + "/posts";
    const respuesta = await fetch(url);

    if (!respuesta.ok) {
      if (respuesta.status === 404) {
        throw new Error(`404: El usuario con ID ${id} no existe`);
      }
      if (respuesta.status === 500) {
        throw new Error("500: Error interno en el servidor remoto");      
      }
    }
    const posts = await respuesta.json();
    return posts;

  } catch (error) {
    // Captura tanto caídas de red como los errores lanzados en el if (!respuesta.ok)
    console.error("Fallo al obtener el artículos:", error.message);
    return {
        name: "Error al cargar los artículos: " + error.message
    }
  }
}

btnBuscarUser.addEventListener('click', async () => {
    const idUser = inputUserId.value;
    console.log("Buscando por el id", idUser);
    spanUserName.textContent = "Cargando usuario...";
    const user = await obtenerUsuario(idUser);
    console.log(user);
    spanUserName.textContent = user.name;
})

btnBuscarPost.addEventListener('click', async () => {
    const post = await getPost(inputPostId.value);
    h3Title.textContent = post.title;
    pBody.textContent = post.body;
});

let users;

async function loadUsers() {
   users = await getUsers();
   users.forEach(user => {
        const li = document.createElement('li');
        li.textContent = user.name;
        li.dataset.id = user.id;
        listUsers.appendChild(li);
   });
}

function renderPost(post) {
  const article = document.createElement('article');
  const h2 = document.createElement('h2');
  const p = document.createElement('p');
  h2.textContent = post.title;
  p.textContent = post.body;
  article.append(h2, p);
  return article;
}

function showPosts(posts) {
  listPosts.innerHTML = "";
  posts.forEach(post => {
    listPosts.appendChild(renderPost(post));
  });
}

listUsers.addEventListener('click', async (e) => {
  if (e.target.tagName == "LI") {
    listPosts.innerHTML = "Cargando artículos....";
    const posts = await getUserPosts(e.target.dataset.id);
    showPosts(posts);
  }
})

loadUsers();
