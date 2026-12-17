import Task from '../models/task.model.js';

class TaskRepository {
    async create(taskData) {
        const newTask = new Task(taskData);
        const saved = await newTask.save();
        return await saved.populate('categoria_id', 'nombre color');
    }

    async findAllByUser(userId) {
        return await Task.find({ usuario_id: userId })
            .populate('categoria_id', 'nombre color')
            .sort({ createdAt: -1 });
    }

    async findById(taskId) {
        return await Task.findById(taskId).populate('categoria_id', 'nombre color descripcion');
    }

    async updateById(taskId, updateData) {
        return await Task.findByIdAndUpdate(taskId, updateData, { new: true, runValidators: true })
            .populate('categoria_id', 'nombre color');
    }

    async deleteById(taskId) {
        return await Task.findByIdAndDelete(taskId);
    }
}

export default new TaskRepository();