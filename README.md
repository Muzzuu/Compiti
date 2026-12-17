# Compiti 

Compiti: una aplicación full-stack de gestión de tareas y categorías con autenticación de usuarios, verificación por correo electrónico y persistencia en MongoDB Atlas.

Construida con arquitectura en capas, validación de datos de entrada, manejo centralizado de errores y relaciones entre entidades en MongoDB.

-----------------------------------------------------------------------

# Tecnologías utilizadas

- **Node.js** y **Express**
- **MongoDB Atlas** y **Mongoose** 
- **JWT (JSON Web Token)** para autenticación Bearer
- **bcrypt** para encriptación de contraseñas
- **Nodemailer** para envío de correos de verificación
- **dotenv** para gestión de variables de entorno

-----------------------------------------------------------------------

# Variables de entorno (`.env`)

Creá un archivo `.env` en la raíz del proyecto con las siguientes variables:

```env
PORT=3000
MONGO_URI=mongodb+srv://<usuario>:<password>@<cluster>.mongodb.net/?retryWrites=true&w=majority
MONGO_DB_NAME=tp_final_tareas
JWT_SECRET_KEY=tu_clave_secreta_jwt
GMAIL_USER=tu_correo@gmail.com
GMAIL_PASS=tu_contraseña_de_aplicacion
URL_BACKEND=http://localhost:3000
URL_FRONTEND=http://localhost:5173
```

-----------------------------------------------------------------------

# Como correr el proyecto en local

1. Clonar el repositorio e instalar dependencias:
```bash
npm install
```

2. Iniciar el servidor en modo desarrollo:
```bash
npm run dev
```
-----------------------------------------------------------------------

# Endpoints

# Autenticacion (`/api/auth`)

 `POST`:  `/api/auth/register` -> Registra un nuevo usuario y envía correo de verificación (no requiere de token)
 `GET`:  `/api/auth/verify/:token` -> Verifica la cuenta del usuario mediante el token enviado por email(no requiere de token)
 `POST`: `/api/auth/login` -> Inicia sesión y devuelve el token JWT (no requiere de token)

# Categorias (`/api/categories`)

 `GET`: `/api/categories` ->  Lista todas las categorías del usuario autenticado (si requiere de token)
 `GET` : `/api/categories/:id` ->  Obtiene el detalle de una categoría por ID (si requiere de token)
 `POST` : `/api/categories` -> Crea una nueva categoría (si requiere de token)
 `PUT`: `/api/categories/:id` ->  Actualiza una categoría existente (si requiere de token)
 `DELETE` : `/api/categories/:id` ->  Elimina una categoría (si requiere de token)

# Tareas (`/api/tasks`)

 `GET` : `/api/tasks` -> Lista todas las tareas del usuario (con `populate` de categoría) (si requiere de token)
 `GET` : `/api/tasks/:id` -> Obtiene el detalle de una tarea por ID (si requiere de token)
 `POST` : `/api/tasks` -> Crea una nueva tarea (si requiere de token)
 `PUT` : `/api/tasks/:id` -> Actualiza una tarea existente (si requiere de token)
 `DELETE` : `/api/tasks/:id`-> Elimina una tarea (si requiere de token)

> Para las rutas protegidas, enviar en el header:
> `Authorization: Bearer <tu_token_jwt>`

-----------------------------------------------------------------------

## Ejemplos de datos mock para `POST`

# 1. Registro de usuario — `POST /api/auth/register`
```json
{
  "nombre": "Catalina Muzzupappa",
  "email": "catalina@example.com",
  "password": "password123"
}
```

#  2. Inicio de sesión — `POST /api/auth/login`
```json
{
  "email": "catalina@example.com",
  "password": "password123"
}
```

# 3. Crear categoría — `POST /api/categories`
```json
{
  "nombre": "Facultad UTN",
  "color": "#8B5CF6"
}
```

# 4. Crear tarea — `POST /api/tasks`

```json
{
  "titulo": "Entregar TP Final",
  "descripcion": "Subir repositorios a GitHub con README completo y deploys en Render y Vercel",
  "estado": "en_progreso",
  "prioridad": "alta",
  "categoria_id": "67a1b2c3d4e5f67890123456"
}
```

-----------------------------------------------------------------------

# Despliegue

- **API en producción (Render):** `https://TU-URL-DE-RENDER.onrender.com`
- **Frontend (Vercel):** `https://TU-URL-DE-VERCEL.vercel.app`

-----------------------------------------------------------------

# Usuario de prueba 
**Email**
- catalinamuzzupappa18@gmail.com

**Contraseña**
- 741852