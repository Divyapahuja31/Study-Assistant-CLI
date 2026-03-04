import { ApiClient } from '../classes/ApiClient.js';
import { Logger } from '../utils/logger.js';

interface QuoteResponse {
    content: string;
    author: string;
}

export class QuoteService extends ApiClient {
    constructor() {
        super('https://api.quotable.io');
    }

    async getRandomQuote(): Promise<void> {
        const quote = await this.get<QuoteResponse>('/random', 'Fetching a motivational quote...');
        if (quote) {
            Logger.header('Motivational Quote');
            Logger.highlight(`"${quote.content}"`);
            Logger.info(`- ${quote.author}`);
        } else {
            Logger.error('Could not fetch quote. Please try again later.');
        }
    }
}
