import { ApiClient } from '../classes/ApiClient.js';
import { Logger } from '../utils/logger.js';

interface FactResponse {
    text: string;
}

export class FactService extends ApiClient {
    constructor() {
        super('https://uselessfacts.jsph.pl');
    }

    async getRandomFact(): Promise<void> {
        const fact = await this.get<FactResponse>('/api/v2/facts/random?language=en', 'Fetching a fun fact...');
        if (fact) {
            Logger.header('Did You Know?');
            Logger.info(fact.text);
        } else {
            Logger.error('Could not fetch fun fact.');
        }
    }
}
