import { Router } from 'express';
import authController from '../controllers/auth.controller.js';
import { validateRegister, validateLogin } from '../middlewares/validate.middleware.js';

const authRouter = Router();

authRouter.post('/register', validateRegister, authController.register);
authRouter.get('/verify/:token', authController.verifyEmail);
authRouter.post('/login', validateLogin, authController.login);

export default authRouter;