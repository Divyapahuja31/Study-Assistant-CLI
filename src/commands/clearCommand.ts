import { TaskService } from '../services/taskService.js';
import { Logger } from '../utils/logger.js';

export const clearCommand = () => {
    TaskService.clear();
    Logger.success('All tasks cleared successfully.');
};
