import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import userRepository from '../repositories/user.repository.js';
import transporter from '../config/mailer.config.js';
import ENVIRONMENT from '../config/environment.config.js';
import { ServerError } from '../utils/customError.js';
import { url } from 'inspector';

class AuthService {
    async register({ nombre, email, password }) {
        const existingUser = await userRepository.findByEmail(email);
        if (existingUser) {
            throw new ServerError(400, 'El correo electrónico ya está registrado');
        }

        

        const hashedPassword = await bcrypt.hash(password, 10);
        const verificationToken = crypto.randomBytes(32).toString('hex');

        console.log('LINK DE VERIFICACION:', verificationToken); 

        const newUser = await userRepository.create({
            nombre,
            email,
            password: hashedPassword,
            verificationToken
        });

        const verificationLink = `${ENVIRONMENT.URL_BACKEND}/api/auth/verify/${verificationToken}`;

  
       try {
            await transporter.sendMail({
                from: `"Compiti" <${ENVIRONMENT.GMAIL_USER}>`,
                to: email,
                subject: 'Verifica tu cuenta - Compiti',
                html: `
                    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
                        <h2 style="color: #2563eb;">¡Hola ${nombre}!</h2>
                        <p>Gracias por registrarte en nuestra aplicación. Para activar tu cuenta, hacé clic en el siguiente botón:</p>
                        <a href="${verificationLink}" style="display: inline-block; padding: 12px 24px; background-color: #2563eb; color: #ffffff; text-decoration: none; border-radius: 6px; font-weight: bold; margin: 16px 0;">
                            Verificar mi cuenta
                        </a>
                        <p style="font-size: 12px; color: #6b7280;">Si el botón no funciona, copiá y pegá este enlace en tu navegador:<br>${verificationLink}</p>
                    </div>
                `
            });
        } catch (error) {
            console.log("No se pudo enviar el correo en producción:", error.message);
            console.log(`Link de verificación para ${email}: ${verificationLink}`);
        }

        return {
            id: newUser._id,
            nombre: newUser.nombre,
            email: newUser.email
        };
    }

    async verifyEmail(token) {
        const user = await userRepository.findByVerificationToken(token);
        if (!user) {
            throw new ServerError(400, 'Token de verificación inválido o ya utilizado');
        }

        await userRepository.verifyUser(user._id);
        return true;
    }

    async login({ email, password }) {
        const user = await userRepository.findByEmail(email);
        if (!user) {
            throw new ServerError(401, 'Credenciales incorrectas');
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            throw new ServerError(401, 'Credenciales incorrectas');
        }

        if (!user.verificado) {
            throw new ServerError(403, 'Debes verificar tu correo electrónico antes de iniciar sesión');
        }

        const token = jwt.sign(
            { id: user._id, email: user.email, nombre: user.nombre },
            ENVIRONMENT.JWT_SECRET_KEY,
            { expiresIn: '24h' }
        );

        return {
            token,
            user: {
                id: user._id,
                nombre: user.nombre,
                email: user.email
            }
        };
    }
}

export default new AuthService();