import { FactService } from '../services/factService.js';

export const factCommand = async () => {
    const factService = new FactService();
    await factService.getRandomFact();
};
