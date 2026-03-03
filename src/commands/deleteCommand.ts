import { TaskService } from '../services/taskService.js';
import { Logger } from '../utils/logger.js';
import { Validator } from '../utils/validator.js';

export const deleteCommand = (taskId: string) => {
    const id = Validator.validateTaskId(taskId);
    if (id !== null) {
        const success = TaskService.delete(id);
        if (success) {
            Logger.success(`Task ID: ${id} deleted successfully!`);
        } else {
            Logger.error(`Task with ID: ${id} not found.`);
        }
    }
};
