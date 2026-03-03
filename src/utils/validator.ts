import { Logger } from './logger.js';

export class Validator {
    static validateTaskId(id: string): number | null {
        const taskId = parseInt(id, 10);
        if (isNaN(taskId) || taskId <= 0) {
            Logger.error(`Invalid task ID: ${id}. Please provide a valid positive integer.`);
            return null;
        }
        return taskId;
    }

    static validateCity(city: string): string | null {
        if (!city || city.trim() === '') {
            Logger.error('City name cannot be empty. Usage: study weather <city>');
            return null;
        }
        return city.trim();
    }

    static validateTimer(minutes: string): number | null {
        const timerMinutes = parseInt(minutes, 10);
        if (isNaN(timerMinutes) || timerMinutes <= 0) {
            Logger.error('Invalid timer duration. Please provide a valid positive integer in minutes.');
            return null;
        }
        return timerMinutes;
    }

    static validateNotEmpty(text: string, fieldName: string): string | null {
        if (!text || text.trim() === '') {
            Logger.error(`${fieldName} cannot be empty.`);
            return null;
        }
        return text.trim();
    }
}
