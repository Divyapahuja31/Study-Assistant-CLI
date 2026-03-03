import { StudyTimer } from '../utils/timer.js';
import { Validator } from '../utils/validator.js';

export const timerCommand = (minutes: string) => {
    const duration = Validator.validateTimer(minutes);
    if (duration !== null) {
        const timer = new StudyTimer();
        timer.start(duration);
    }
};
