import { TaskService } from '../services/taskService.js';
import { Logger } from '../utils/logger.js';
import { Validator } from '../utils/validator.js';

export const doneCommand = (taskId: string) => {
    const id = Validator.validateTaskId(taskId);
    if (id !== null) {
        const success = TaskService.markDone(id);
        if (success) {
            Logger.success(`Task ID: ${id} marked as done!`);
        } else {
            Logger.error(`Task with ID: ${id} not found.`);
        }
    }
};
