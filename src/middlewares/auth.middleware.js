import jwt from 'jsonwebtoken';
import ENVIRONMENT from '../config/environment.config.js';
import { ServerError } from '../utils/customError.js';

export const authMiddleware = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            throw new ServerError(401, 'Token de autenticación no proporcionado o formato inválido');
        }

        const token = authHeader.split(' ')[1];
        const decoded = jwt.verify(token, ENVIRONMENT.JWT_SECRET_KEY);

        // Guardamos los datos del usuario autenticado en req.user
        req.user = decoded;
        next();
    } catch (error) {
        if (error.name === 'TokenExpiredError') {
            return next(new ServerError(401, 'El token ha expirado, inicia sesión nuevamente'));
        }
        if (error.name === 'JsonWebTokenError') {
            return next(new ServerError(401, 'Token inválido'));
        }
        next(error);
    }
};