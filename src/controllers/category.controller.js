import categoryService from '../services/category.service.js';

class CategoryController {
    async create(req, res, next) {
        try {
            const category = await categoryService.createCategory(req.user.id, req.body);
            res.status(201).json({
                ok: true,
                message: 'Categoría creada exitosamente',
                data: category
            });
        } catch (error) {
            next(error);
        }
    }

    async getAll(req, res, next) {
        try {
            const categories = await categoryService.getUserCategories(req.user.id);
            res.status(200).json({
                ok: true,
                data: categories
            });
        } catch (error) {
            next(error);
        }
    }

    async getById(req, res, next) {
        try {
            const category = await categoryService.getCategoryById(req.user.id, req.params.id);
            res.status(200).json({
                ok: true,
                data: category
            });
        } catch (error) {
            next(error);
        }
    }

    async update(req, res, next) {
        try {
            const updated = await categoryService.updateCategory(req.user.id, req.params.id, req.body);
            res.status(200).json({
                ok: true,
                message: 'Categoría actualizada exitosamente',
                data: updated
            });
        } catch (error) {
            next(error);
        }
    }

    async delete(req, res, next) {
        try {
            await categoryService.deleteCategory(req.user.id, req.params.id);
            res.status(200).json({
                ok: true,
                message: 'Categoría eliminada exitosamente'
            });
        } catch (error) {
            next(error);
        }
    }
}

export default new CategoryController();