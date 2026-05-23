# Biblioteca Digital

Aplicacion full stack para gestionar libros desde un panel administrativo con login. El proyecto incluye frontend en React, backend en Express y persistencia con SQLite mediante Sequelize.

## Tecnologias

- React
- Vite
- Bootstrap
- CSS
- Node.js
- Express
- Sequelize
- SQLite
- JSON Web Token

## Funcionalidades

- Login con credenciales de administrador.
- Persistencia de sesion en `localStorage`.
- Listado de libros.
- Busqueda por titulo o ID.
- Alta de libros.
- Edicion de libros.
- Eliminacion de libros.
- Modales para crear y editar registros.
- Backend con API REST.

## Credenciales de prueba

```txt
Email: admin@biblioteca.com
Contrasena: 123456
```

## Estructura

```txt
Libros/
  backend/
    index.js
    package.json
  frontend/
    src/
      components/
      App.jsx
      App.css
    package.json
```

## Como ejecutar

Instalar y ejecutar el backend:

```bash
cd backend
npm install
npm run dev
```

El backend corre en:

```txt
http://localhost:3000
```

Instalar y ejecutar el frontend:

```bash
cd frontend
npm install
npm run dev
```

El frontend corre en:

```txt
http://localhost:5173
```

## Endpoints principales

```txt
POST   /api/login
GET    /api/modelos
GET    /api/modelos/:id
POST   /api/modelos
PUT    /api/modelos/:id
DELETE /api/modelos/:id
```

## Nota

El backend recrea la base de datos al iniciar y carga datos iniciales de ejemplo. Es una configuracion pensada para practica y demostracion.
