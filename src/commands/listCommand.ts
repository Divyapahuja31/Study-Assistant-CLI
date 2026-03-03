import { TaskService } from '../services/taskService.js';
import { Logger } from '../utils/logger.js';

export const listCommand = () => {
    const tasks = TaskService.list();
    if (tasks.length === 0) {
        Logger.info('No tasks found. Try adding one with: study add "task content"');
        return;
    }
    Logger.header('Task List');
    tasks.forEach(task => {
        Logger.task(task.id, task.title, task.completed);
    });
};
