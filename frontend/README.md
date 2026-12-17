# compiti — Frontend

Interfaz web de **compiti**, una aplicación full-stack de gestión de tareas y categorías con autenticación de usuarios, verificación por correo electrónico y diseño responsivo (`320px` a `2000px`).

Desarrollada con **React** y **Vite**, conectada a la API REST desplegada en Render mediante variables de entorno, con manejo de sesión global a través de Context API (`AuthContext`) y una estética moderna en tonos pastel.

-----------------------------------------------------------------------

# Tecnologías utilizadas

- **React** y **Vite**
- **CSS3** responsivo (`320px` a `2000px`)
- **Context API** (`AuthContext`) para gestión de autenticación y sesión
- **Fetch API** para comunicación con el backend

-----------------------------------------------------------------------

# Variables de entorno (`.env`)

Creá un archivo `.env` en la raíz del proyecto con la URL de la API del backend:

```env
VITE_API_URL=http://localhost:3000/api
```

-----------------------------------------------------------------------

## Cómo correr el proyecto en local

1. Clonar el repositorio e instalar dependencias:
```bash
npm install
```

2. Iniciar el servidor en modo desarrollo:
```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`.

3. Generar la build de producción (opcional):
```bash
npm run build
```

-----------------------------------------------------------------------

## Funcionalidades principales

- Registro de usuarios con verificación por correo electrónico.
- Inicio y cierre de sesión con autenticación mediante **JWT**.
- Creación, visualización, edición y eliminación de **categorías**.
- Creación, visualización, edición y eliminación de **tareas** asociadas a categorías.
- Diseño completamente responsivo adaptado de `320px` a `2000px`.

-----------------------------------------------------------------------

## Despliegue y enlaces

- **Web en producción (Vercel):** `https://TU-URL-DE-VERCEL.vercel.app`
- **API Backend (Render):** `https://TU-URL-DE-RENDER.onrender.com`
- **Repositorio Backend (GitHub):** `https://github.com/Muzzuu/TU-REPO-BACKEND`