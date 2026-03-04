import { ApiClient } from '../classes/ApiClient.js';
import { Logger } from '../utils/logger.js';

interface GitHubUserResponse {
    name: string;
    login: string;
    public_repos: number;
    followers: number;
    following: number;
    bio: string;
}

export class GitHubService extends ApiClient {
    constructor() {
        super('https://api.github.com');
    }

    async getUserStats(username: string): Promise<void> {
        const user = await this.get<GitHubUserResponse>(`/users/${username}`, `Fetching GitHub stats for ${username}...`);
        if (user) {
            Logger.header(`GitHub: ${user.name || user.login}`);
            Logger.highlight(`Username: ${user.login}`);
            Logger.info(`Public Repos: ${user.public_repos}`);
            Logger.info(`Followers: ${user.followers}`);
            Logger.info(`Following: ${user.following}`);
            if (user.bio) {
                Logger.info(`Bio: ${user.bio}`);
            }
        } else {
            Logger.error(`Could not fetch stats for ${username}. User might not exist or GitHub rate limit exceeded.`);
        }
    }
}
