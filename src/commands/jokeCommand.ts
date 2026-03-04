import { JokeService } from '../services/jokeService.js';

export const jokeCommand = async () => {
    const jokeService = new JokeService();
    await jokeService.getRandomJoke();
};
