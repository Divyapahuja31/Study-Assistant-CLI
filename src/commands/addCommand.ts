import { TaskService } from '../services/taskService.js';
import { Logger } from '../utils/logger.js';
import { Validator } from '../utils/validator.js';

export const addCommand = (task: string) => {
    const validatedTask = Validator.validateNotEmpty(task, 'Task');
    if (validatedTask) {
        const newTask = TaskService.add(validatedTask);
        Logger.success(`Task added: "${newTask.title}" (ID: ${newTask.id})`);
    }
};
