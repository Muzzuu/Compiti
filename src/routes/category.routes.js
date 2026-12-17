import { Router } from 'express';
import categoryController from '../controllers/category.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { validateCategory } from '../middlewares/validate.middleware.js';

const categoryRouter = Router();

categoryRouter.use(authMiddleware);

categoryRouter.get('/', categoryController.getAll);
categoryRouter.get('/:id', categoryController.getById);
categoryRouter.post('/', validateCategory, categoryController.create);
categoryRouter.put('/:id', validateCategory, categoryController.update);
categoryRouter.delete('/:id', categoryController.delete);

export default categoryRouter;