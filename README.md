# tcit-react-node

Proyecto desafío con React, Node y Express. Es una aplicación de gestión de **posts**
(listar, crear y eliminar) con un backend REST en Express + PostgreSQL y un frontend
en Next.js + Redux Toolkit.

## Stack

| Capa      | Tecnologías                                                        |
| --------- | ------------------------------------------------------------------ |
| Frontend  | Next.js 16 · React 19 · Redux Toolkit · React-Redux · Tailwind CSS 4 |
| Backend   | Node.js · Express 5 · TypeScript · pg (PostgreSQL) · dotenv        |
| Base datos| PostgreSQL                                                          |

## Estructura del repositorio

Monorepo con dos carpetas independientes:

```
tcit-react-node/
├── back/     # API REST (Express + PostgreSQL)
│   ├── src/
│   │   ├── configs/       # Configuración (variables de entorno)
│   │   ├── controllers/   # Lógica de los endpoints
│   │   ├── database/      # Pool de conexión a PostgreSQL
│   │   ├── middlewares/   # Manejo global de errores
│   │   ├── models/        # Tipos de dominio
│   │   ├── routes/        # Definición de rutas
│   │   ├── app.ts         # Configuración de la app Express
│   │   └── index.ts       # Punto de entrada (arranque del servidor)
│   └── .env.example
└── front/    # Cliente (Next.js + Redux)
    ├── app/               # App Router de Next.js (layout, página, estilos)
    ├── features/          # Features por dominio (ej. posts)
    │   └── posts/
    │       ├── api/         # Llamadas al backend
    │       ├── components/  # Componentes de UI
    │       └── store/       # Slice de Redux
    └── shared/            # Código compartido (store global, hooks)
```

## Requisitos previos

- Node.js 20 o superior
- PostgreSQL en ejecución

## Backend (`back/`)

### 1. Variables de entorno

Copia el ejemplo y ajusta los valores:

```bash
cd back
cp .env.example .env
```

Variables disponibles:

| Variable       | Descripción                                  | Ejemplo                                              |
| -------------- | -------------------------------------------- | ---------------------------------------------------- |
| `DATABASE_URL` | Cadena de conexión a PostgreSQL              | `postgres://postgres:postgres@localhost:5432/postgres` |
| `PORT`         | Puerto del API (el front espera `4000`)      | `4000`                                               |

### 2. Base de datos

Solo necesitas tener PostgreSQL en ejecución y accesible desde `DATABASE_URL`. La tabla
`posts` se crea automáticamente al arrancar el servidor: [index.ts](back/src/index.ts)
ejecuta `initDb()` (definido en [db.ts](back/src/database/db.ts)) antes de levantar el API,
y si la conexión falla el proceso termina con error.

### 3. Instalación y arranque

```bash
cd back
npm install
npm run dev      # desarrollo con recarga en caliente (tsx watch)
npm start        # ejecución simple
npm run typecheck  # verificación de tipos (tsc --noEmit)
```

El servidor queda escuchando en el puerto definido en `PORT` (por defecto `4000`).

### Endpoints

Base: `/api/posts`

| Método   | Ruta              | Descripción                       | Respuestas                                  |
| -------- | ----------------- | --------------------------------- | ------------------------------------------- |
| `GET`    | `/api/posts`      | Lista los posts (por `id` desc)   | `200` con `Post[]`                          |
| `POST`   | `/api/posts`      | Crea un post                      | `201` con el post creado · `400` si faltan datos |
| `DELETE` | `/api/posts/:id`  | Elimina un post por `id`          | `200` con el post eliminado · `404` si no existe |

Cuerpo esperado en `POST /api/posts`:

```json
{ "name": "Título", "description": "Descripción del post" }
```

El modelo `Post` es `{ id: number; name: string; description: string }`.

## Frontend (`front/`)

### Instalación y arranque

```bash
cd front
npm install
npm run dev      # servidor de desarrollo en http://localhost:3000
npm run build    # build de producción
npm run start    # sirve el build de producción
npm run lint     # ESLint
```

Abre [http://localhost:3000](http://localhost:3000) para ver la aplicación.

### Comunicación con el backend

El frontend corre en el puerto `3000` y el backend en `4000`. Para evitar CORS, Next.js
reescribe las peticiones `/api/*` hacia el backend mediante `rewrites()` en
[next.config.ts](front/next.config.ts):

```
/api/:path*  ->  http://localhost:4000/api/:path*
```

Por eso el cliente llama a rutas relativas (`/api/posts`) y **no** hace falta configurar CORS.

### Arquitectura

- **Features por dominio**: cada feature (ej. `features/posts`) agrupa su `api`, `components`, `store` y `types`.
- **Redux Toolkit**: el estado de `posts` vive en `features/posts/store/postsSlice.ts`, con thunks asíncronos (`fetchPosts`, `addPost`, `removePost`). El store global se compone en [store.ts](front/shared/store/store.ts) y se inyecta vía `StoreProvider` en el layout raíz.
- **Filtro en cliente**: el filtrado por nombre se hace localmente sobre el estado de Redux (`setFilter`), sin volver a llamar al backend.

## Flujo de trabajo

1. Levanta PostgreSQL (la tabla `posts` se crea sola al arrancar el backend).
2. Arranca el backend: `cd back && npm run dev`.
3. Arranca el frontend: `cd front && npm run dev`.
4. Accede a `http://localhost:3000` y gestiona los posts.
