import { QuoteService } from '../services/quoteService.js';

export const quoteCommand = async () => {
    const quoteService = new QuoteService();
    await quoteService.getRandomQuote();
};
