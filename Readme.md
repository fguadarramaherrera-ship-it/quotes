# Quotes API

> Una API para gestionar, buscar y crear citas motivadoras o frases célebres. Construido con **Node.js**, **Express** y **MongoDB**.
>

## Requisitos Previos
Antes de comenzar, asegúrate de tener instalados los siguientes componentes:
- [Node.js](https://nodejs.org/) (v18 o superior).
- [Docker](https://www.docker.com/) (para ejecución con contenedores).
- [MongoDB](https://www.mongodb.com/) (si no usas Docker).
- **Archivo de entorno (`.env`) configurado**.

### Variables del archivo `.env`
El archivo `.env` contiene configuraciones importantes. Asegúrate de incluir el siguiente contenido:
``` env
PORT=3000
MONGO_URI=mongodb://<usuario>:<contraseña>@localhost:27017/quotes
CORS_ORIGIN=*
```
- `PORT`: Puerto donde se ejecutará el servidor.
- `MONGO_URI`: URI de conexión a la base de datos MongoDB.
- `CORS_ORIGIN`: Orígenes permitidos para solicitudes (puedes personalizar "*").

## Configuración Inicial
### 1. Clonar el repositorio
``` bash
git clone https://github.com/fguadarramaherrera-ship-it/quotes.git

cd quotes
```
### 2. Instalar dependencias
``` bash
npm install
```
### 3. Iniciar la base de datos
Si usas Docker:
``` bash
docker compose -f docker-compose-dev.yml up --build
```
De lo contrario, asegúrate de que tu base de datos MongoDB se esté ejecutando y esté accesible según la configuración de `MONGO_URI`.
### 4. Inicializar los datos iniciales
Este comando inicializará la base de datos con datos predefinidos:
``` bash
docker compose -f docker-compose-dev.yml run --rm quotes npm run seed
```
### 5. Iniciar el servidor
``` bash
npm start
```
El servidor estará disponible en [http://localhost:3000](http://localhost:3000).
## Estructura del Proyecto
``` 
quotes
 ├── src
 │   ├── middlewares          # Middlewares de validación y manejo de errores
 │   ├── models               # Modelos Mongoose
 │   ├── routes               # Rutas de la API
 │   └── tests                # Pruebas automatizadas
 ├── .env                     # Variables de entorno
 ├── docker-compose.yml       # Configuración de Docker Compose
 ├── Dockerfile               # Configuración del contenedor de producción
 ├── package.json             # Dependencias y scripts del proyecto
 └── seed.js                  # Script para inicializar la base de datos
 ```

## Endpoints de la API

### Health Check

Verifica el estado de la API.

**GET** `/health`

_Response:_

```json
{
  "status": "ok",
  "ts": "2023-10-10T10:00:00.000Z"
}
```

### Gestión de Citas

#### Obtener citas

**GET** `/quotes`

- **Query Params** _(opcional):_
    - `author`: Filtrar citas por autor.
    - `tag`: Filtrar por etiquetas específicas.
    - `detail`: Buscar en el detalle de las citas.
    - `page` (default: `1`): Página actual.
    - `limit` (default: `10`): Cantidad de resultados por página (máx. `100`).

_Response (200):_

```json
{
  "total": 20,
  "page": 1,
  "limit": 10,
  "data": [
    { "_id": "1", "detail": "Ejemplo de cita", "author": "Autor", "tags": [] }
  ]
}
```

---

#### Crear cita

**POST** `/quotes`

- **Body:**
  ```json
  {
    "detail": "El conocimiento es poder",
    "author": "Francis Bacon",
    "tags": ["sabiduría", "motivación"]
  }
  ```

_Response (201):_

```json
{ "_id": "1", "detail": "El conocimiento es poder", "author": "Francis Bacon", "tags": ["sabiduría", "motivación"] }
```

---

#### Actualizar cita

**PATCH** `/quotes/:id`

- **Params:**
    - `id`: ID de la cita (string).
- **Body:** _(campos opcionales)_
  ```json
  {
    "detail": "Nueva cita actualizada",
    "tags": ["actualizado"]
  }
  ```

_Response (200):_

```json
{ "_id": "1", "detail": "Nueva cita actualizada", "author": "Francis Bacon", "tags": ["actualizado"] }
```

---

#### Eliminar cita

**DELETE** `/quotes/:id`

- **Params:**
    - `id`: ID de la cita (string).

_Response (200):_

```json
{ "message": "Cita eliminada correctamente" }
```

---

## Pruebas

El proyecto tiene configuradas pruebas con **Jest** y **Supertest**.

Para ejecutar las pruebas, utiliza el siguiente comando:

```bash
npm test
```
Sobre docker:
```bash
docker compose -f docker-compose-dev.yml run --rm quotes npm run test
```

**Ejemplos:** En el archivo `tests/quotes.test.js` se incluyen las pruebas para la creación y obtención de citas.

---

## Contenedores con Docker

### Producción

Para crear y ejecutar un contenedor de producción:

```bash
docker compose -f docker-compose.yml up --build  
```

### Desarrollo

Usa el archivo `docker-compose-dev.yml` para desarrollo con hot reload y volúmenes.

```bash
docker compose -f docker-compose-dev.yml up --build
```

---

## Scripts Disponibles

- `npm start`: Ejecuta el servidor en modo producción.
- `npm run dev`: Ejecuta el servidor en modo desarrollo con **nodemon**.
- `npm run seed`: Inicializa la base de datos con datos predefinidos.
- `npm test`: Ejecuta las pruebas con **Jest**.

---
