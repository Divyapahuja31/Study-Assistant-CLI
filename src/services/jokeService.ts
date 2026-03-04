import { ApiClient } from '../classes/ApiClient.js';
import { Logger } from '../utils/logger.js';

interface JokeResponse {
    setup: string;
    punchline: string;
}

export class JokeService extends ApiClient {
    constructor() {
        super('https://official-joke-api.appspot.com');
    }

    async getRandomJoke(): Promise<void> {
        const joke = await this.get<JokeResponse>('/random_joke', 'Fetching a funny joke...');
        if (joke) {
            Logger.header('A Bit of Humor');
            Logger.highlight(`- ${joke.setup}`);
            setTimeout(() => {
                Logger.info(`... ${joke.punchline} 😂`);
            }, 1500); 
        } else {
            Logger.error('Could not fetch joke. Try again later.');
        }
    }
}
