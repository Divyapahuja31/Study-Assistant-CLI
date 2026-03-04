import { ApiClient } from '../classes/ApiClient.js';
import { Logger } from '../utils/logger.js';
import { env } from '../config/env.js';

interface WeatherResponse {
    name: string;
    main: {
        temp: number;
        humidity: number;
        feels_like: number;
    };
    weather: Array<{
        description: string;
        main: string;
    }>;
}

export class WeatherService extends ApiClient {
    private apiKey: string;
    constructor() {
        super('https://api.openweathermap.org/data/2.5');
        this.apiKey = env.OPENWEATHER_API_KEY;
    }

    async getWeather(city: string): Promise<void> {
        if (!this.apiKey) {
            Logger.error('OpenWeatherMap API Key is missing. Please set OPENWEATHER_API_KEY in your .env file.');
            return;
        }

        const weather = await this.get<WeatherResponse>(`/weather?q=${encodeURIComponent(city)}&appid=${this.apiKey}&units=metric`, `Fetching weather for ${city}...`);
        if (weather) {
            const summary = weather.weather[0]?.main || 'Unknown';
            const temp = weather.main.temp;
            const feelsLike = weather.main.feels_like;
            const humidity = weather.main.humidity;

            Logger.header(`Weather in ${weather.name}`);
            Logger.info(`Condition: ${summary} (${weather.weather[0]?.description})`);
            Logger.highlight(`Temperature: ${temp}°C`);
            Logger.info(`Feels like: ${feelsLike}°C | Humidity: ${humidity}%`);
        } else {
            Logger.error(`Could not fetch weather for ${city}. Try again later.`);
        }
    }
}
