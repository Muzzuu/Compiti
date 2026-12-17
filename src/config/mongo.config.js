import mongoose from 'mongoose';
import ENVIRONMENT from './environment.config.js';

async function connectionMongoDB() {
    try {
        await mongoose.connect(`${ENVIRONMENT.MONGO_URI}/${ENVIRONMENT.MONGO_DB_NAME}`);
        console.log('Conexión exitosa a MongoDB');
    } catch (error) {
        console.error('Error al conectar a MongoDB:', error);
        process.exit(1);
    }
}

export default connectionMongoDB;