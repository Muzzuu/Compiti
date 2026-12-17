import { ServerError } from '../utils/customError.js';

export const validateRegister = (req, res, next) => {
    const { nombre, email, password } = req.body;
    if (!nombre || typeof nombre !== 'string' || nombre.trim().length < 2) {
        return next(new ServerError(400, 'El nombre es obligatorio y debe tener al menos 2 caracteres'));
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
        return next(new ServerError(400, 'El formato del email no es válido'));
    }
    if (!password || password.length < 6) {
        return next(new ServerError(400, 'La contraseña debe tener al menos 6 caracteres'));
    }
    next();
};

export const validateLogin = (req, res, next) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return next(new ServerError(400, 'Debes completar email y contraseña'));
    }
    next();
};

export const validateTask = (req, res, next) => {
    const { titulo } = req.body;
    if (!titulo || typeof titulo !== 'string' || titulo.trim().length === 0) {
        return next(new ServerError(400, 'El título de la tarea es obligatorio'));
    }
    next();
};

export const validateCategory = (req, res, next) => {
    const { nombre } = req.body;
    if (!nombre || typeof nombre !== 'string' || nombre.trim().length < 2) {
        return next(new ServerError(400, 'El nombre de la categoría es obligatorio (mínimo 2 caracteres)'));
    }
    next();
};