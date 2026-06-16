# API RESTful de Tareas

## Descripción

Esta aplicación es una API RESTful desarrollada con Node.js y Express.js que permite gestionar tareas mediante operaciones CRUD.

Cada tarea contiene:

* id
* titulo
* descripcion
* completada

Los datos se almacenan temporalmente en un arreglo JavaScript ubicado en el archivo data.js.

---

## Instalación

1. Clonar el repositorio

```bash
git clone URL_DEL_REPOSITORIO
```

2. Entrar al proyecto

```bash
cd todo-api
```

3. Instalar dependencias

```bash
npm install
```

4. Ejecutar servidor

```bash
node index.js
```

---

## Endpoints

### Obtener todas las tareas

GET /api/tareas

### Obtener tarea por ID

GET /api/tareas/:id

### Crear tarea

POST /api/tareas

### Actualizar tarea

PUT /api/tareas/:id

### Eliminar tarea

DELETE /api/tareas/:id

---

## Evidencias

Incluir capturas de pantalla de:

* GET
* POST
* PUT
* DELETE

realizadas desde Postman.

---

## Tecnologías utilizadas

* Node.js
* Express.js
* JSON
* Postman

---

## Autor

Rolando Reyes
