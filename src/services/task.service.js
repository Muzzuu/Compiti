import taskRepository from '../repositories/task.repository.js';
import { ServerError } from '../utils/customError.js';

class TaskService {
    async createTask(userId, taskData) {
        return await taskRepository.create({
            ...taskData,
            usuario_id: userId
        });
    }

    async getUserTasks(userId) {
        return await taskRepository.findAllByUser(userId);
    }

    async updateTask(userId, taskId, updateData) {
        const task = await taskRepository.findById(taskId);
        if (!task) {
            throw new ServerError(404, 'Tarea no encontrada');
        }
        if (task.usuario_id.toString() !== userId) {
            throw new ServerError(403, 'No tienes permiso para modificar esta tarea');
        }

        return await taskRepository.updateById(taskId, updateData);
    }

    async deleteTask(userId, taskId) {
        const task = await taskRepository.findById(taskId);
        if (!task) {
            throw new ServerError(404, 'Tarea no encontrada');
        }
        if (task.usuario_id.toString() !== userId) {
            throw new ServerError(403, 'No tienes permiso para eliminar esta tarea');
        }

        await taskRepository.deleteById(taskId);
        return true;
    }

    async getTaskById(userId, taskId) {
        const task = await taskRepository.findById(taskId);
        if (!task) {
            throw new ServerError(404, 'Tarea no encontrada');
        }
        if (task.usuario_id.toString() !== userId) {
            throw new ServerError(403, 'No tienes permiso para ver esta tarea');
        }
        return task;
    }
}

export default new TaskService();