import { WeatherService } from '../services/weatherService.js';
import { Validator } from '../utils/validator.js';

export const weatherCommand = async (city: string) => {
    const validatedCity = Validator.validateCity(city);
    if (validatedCity) {
        const weatherService = new WeatherService();
        await weatherService.getWeather(validatedCity);
    }
};
