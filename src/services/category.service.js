import categoryRepository from '../repositories/category.repository.js';
import { ServerError } from '../utils/customError.js';

class CategoryService {
    async createCategory(userId, categoryData) {
        return await categoryRepository.create({
            ...categoryData,
            usuario_id: userId
        });
    }

    async getUserCategories(userId) {
        return await categoryRepository.findAllByUser(userId);
    }

    async getCategoryById(userId, categoryId) {
        const category = await categoryRepository.findById(categoryId);
        if (!category) {
            throw new ServerError(404, 'Categoría no encontrada');
        }
        if (category.usuario_id.toString() !== userId) {
            throw new ServerError(403, 'No tienes permiso para ver esta categoría');
        }
        return category;
    }

    async updateCategory(userId, categoryId, updateData) {
        const category = await categoryRepository.findById(categoryId);
        if (!category) {
            throw new ServerError(404, 'Categoría no encontrada');
        }
        if (category.usuario_id.toString() !== userId) {
            throw new ServerError(403, 'No tienes permiso para modificar esta categoría');
        }
        return await categoryRepository.updateById(categoryId, updateData);
    }

    async deleteCategory(userId, categoryId) {
        const category = await categoryRepository.findById(categoryId);
        if (!category) {
            throw new ServerError(404, 'Categoría no encontrada');
        }
        if (category.usuario_id.toString() !== userId) {
            throw new ServerError(403, 'No tienes permiso para eliminar esta categoría');
        }
        await categoryRepository.deleteById(categoryId);
        return true;
    }
}

export default new CategoryService();