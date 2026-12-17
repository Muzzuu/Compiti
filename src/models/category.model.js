import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true,
        trim: true
    },
    color: {
        type: String,
        default: '#2563eb'
    },
    descripcion: {
        type: String,
        trim: true,
        default: ''
    },
    usuario_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
}, {
    timestamps: true
});

const Category = mongoose.model('Category', categorySchema);
export default Category;