import authService from '../services/auth.service.js';
import ENVIRONMENT from '../config/environment.config.js';

class AuthController {
    async register(req, res, next) {
        try {
            const user = await authService.register(req.body);
            res.status(201).json({
                ok: true,
                message: 'Usuario registrado. Revisa tu correo electrónico para verificar la cuenta.',
                data: user
            });
        } catch (error) {
            next(error);
        }
    }

    async verifyEmail(req, res, next) {
        try {
            const { token } = req.params;
            await authService.verifyEmail(token);
            // Redirige al frontend avisando que la verificación fue exitosa
            res.redirect(`${ENVIRONMENT.URL_FRONTEND}/login?verified=true`);
        } catch (error) {
            next(error);
        }
    }

    async login(req, res, next) {
        try {
            const result = await authService.login(req.body);
            res.status(200).json({
                ok: true,
                message: 'Inicio de sesión exitoso',
                data: result
            });
        } catch (error) {
            next(error);
        }
    }
}

export default new AuthController();