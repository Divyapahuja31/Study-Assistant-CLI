import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../../.env') });

export const env = {
    OPENWEATHER_API_KEY: process.env['OPENWEATHER_API_KEY'] || '',
    GITHUB_TOKEN: process.env['GITHUB_TOKEN'] || '',
};
