import express from 'express';
import cors from 'cors';
import ENVIRONMENT from './config/environment.config.js';
import connectionMongoDB from './config/mongo.config.js';
import authRouter from './routes/auth.routes.js';
import taskRouter from './routes/task.routes.js';
import { errorHandler } from './middlewares/error.middleware.js';
import categoryRouter from './routes/category.routes.js';

const app = express();

// Middlewares globales obligatorios
app.use(cors({
    origin: ENVIRONMENT.URL_FRONTEND,
    credentials: true
}));
app.use(express.json());

// Ruta de prueba
app.get('/api/health', (req, res) => {
    res.status(200).json({ ok: true, message: 'Servidor funcionando correctamente' });
});

// Rutas principales
app.use('/api/auth', authRouter);
app.use('/api/tasks', taskRouter);
app.use('/api/categories', categoryRouter);

// Middleware centralizado de errores (siempre va al final)
app.use(errorHandler);

connectionMongoDB().then(() => {
    app.listen(ENVIRONMENT.PORT, () => {
        console.log(`Servidor corriendo en http://localhost:${ENVIRONMENT.PORT}`);
    });
});