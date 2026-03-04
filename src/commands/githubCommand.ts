import { GitHubService } from '../services/githubService.js';
import { Validator } from '../utils/validator.js';

export const githubCommand = async (username: string) => {
    const validatedUsername = Validator.validateNotEmpty(username, 'Username');
    if (validatedUsername) {
        const gitHubService = new GitHubService();
        await gitHubService.getUserStats(validatedUsername);
    }
};
