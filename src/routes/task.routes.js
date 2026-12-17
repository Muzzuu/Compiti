import { Router } from 'express';
import taskController from '../controllers/task.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { validateTask } from '../middlewares/validate.middleware.js';

const taskRouter = Router();

taskRouter.use(authMiddleware);

taskRouter.get('/', taskController.getAll);
taskRouter.get('/:id', taskController.getById);
taskRouter.post('/', validateTask, taskController.create);
taskRouter.put('/:id', taskController.update);
taskRouter.delete('/:id', taskController.delete);

export default taskRouter;