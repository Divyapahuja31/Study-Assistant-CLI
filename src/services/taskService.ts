import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { Logger } from '../utils/logger.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export interface Task {
    id: number;
    title: string;
    completed: boolean;
}

export class TaskService {
    private static filePath = path.join(__dirname, '../data/tasks.json');

    private static readTasks(): Task[] {
        try {
            if (!fs.existsSync(this.filePath)) {
                return [];
            }
            const data = fs.readFileSync(this.filePath, 'utf-8');
            return JSON.parse(data);
        } catch (error: any) {
            Logger.error(`Error reading tasks file: ${error.message}`);
            return [];
        }
    }

    private static writeTasks(tasks: Task[]): void {
        try {
            const dirPath = path.dirname(this.filePath);
            if (!fs.existsSync(dirPath)) {
                fs.mkdirSync(dirPath, { recursive: true });
            }
            const data = JSON.stringify(tasks, null, 2);
            fs.writeFileSync(this.filePath, data, 'utf-8');
        } catch (error: any) {
            Logger.error(`Error writing tasks file: ${error.message}`);
        }
    }

    static add(title: string): Task {
        const tasks = this.readTasks();
        const newTask: Task = {
            id: tasks.length > 0 ? (tasks[tasks.length - 1]?.id || 0) + 1 : 1,
            title,
            completed: false,
        };
        tasks.push(newTask);
        this.writeTasks(tasks);
        return newTask;
    }

    static list(): Task[] {
        return this.readTasks();
    }

    static markDone(id: number): boolean {
        const tasks = this.readTasks();
        const taskIndex = tasks.findIndex(t => t.id === id);
        if (taskIndex !== -1) {
            const task = tasks[taskIndex];
            if (task) {
                task.completed = true;
                this.writeTasks(tasks);
                return true;
            }
        }
        return false;
    }

    static delete(id: number): boolean {
        const tasks = this.readTasks();
        const newTasks = tasks.filter(t => t.id !== id);
        if (newTasks.length !== tasks.length) {
            this.writeTasks(newTasks);
            return true;
        }
        return false;
    }

    static clear(): void {
        this.writeTasks([]);
    }
}
