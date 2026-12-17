import taskService from '../services/task.service.js';

class TaskController {
    async create(req, res, next) {
        try {
            const task = await taskService.createTask(req.user.id, req.body);
            res.status(201).json({
                ok: true,
                message: 'Tarea creada exitosamente',
                data: task
            });
        } catch (error) {
            next(error);
        }
    }

    async getAll(req, res, next) {
        try {
            const tasks = await taskService.getUserTasks(req.user.id);
            res.status(200).json({
                ok: true,
                data: tasks
            });
        } catch (error) {
            next(error);
        }
    }

    async update(req, res, next) {
        try {
            const updatedTask = await taskService.updateTask(req.user.id, req.params.id, req.body);
            res.status(200).json({
                ok: true,
                message: 'Tarea actualizada exitosamente',
                data: updatedTask
            });
        } catch (error) {
            next(error);
        }
    }

    async delete(req, res, next) {
        try {
            await taskService.deleteTask(req.user.id, req.params.id);
            res.status(200).json({
                ok: true,
                message: 'Tarea eliminada exitosamente'
            });
        } catch (error) {
            next(error);
        }
    }

    async getById(req, res, next) {
        try {
            const task = await taskService.getTaskById(req.user.id, req.params.id);
            res.status(200).json({
                ok: true,
                data: task
            });
        } catch (error) {
            next(error);
        }
    }
}

export default new TaskController();