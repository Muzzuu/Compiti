import Category from '../models/category.model.js';

class CategoryRepository {
    async create(categoryData) {
        const newCategory = new Category(categoryData);
        return await newCategory.save();
    }

    async findAllByUser(userId) {
        return await Category.find({ usuario_id: userId }).sort({ createdAt: -1 });
    }

    async findById(categoryId) {
        return await Category.findById(categoryId);
    }

    async updateById(categoryId, updateData) {
        return await Category.findByIdAndUpdate(categoryId, updateData, { new: true, runValidators: true });
    }

    async deleteById(categoryId) {
        return await Category.findByIdAndDelete(categoryId);
    }
}

export default new CategoryRepository();