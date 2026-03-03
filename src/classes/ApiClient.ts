import axios, { AxiosInstance, AxiosResponse } from 'axios';
import ora, { Ora } from 'ora';
import { Logger } from '../utils/logger.js';

export class ApiClient {
    private axiosInstance: AxiosInstance;
    private spinner: Ora;

    constructor(baseURL: string = '') {
        this.axiosInstance = axios.create({
            baseURL,
            timeout: 5000, 
        });
        this.spinner = ora();
    }

    protected async get<T>(url: string, loadingMsg: string = 'Fetching data...'): Promise<T | null> {
        this.spinner.start(loadingMsg);
        try {
            const response: AxiosResponse<T> = await this.axiosInstance.get(url);
            this.spinner.stop();
            return response.data;
        } catch (error: any) {
            this.spinner.stop();
            if (error.response) {
                Logger.error(`API Error: ${error.response.status} - ${error.response.statusText}`);
            } else {
                Logger.error(`Network Error: ${error.message}`);
            }
            return null;
        }
    }

    protected async request<T>(method: 'get' | 'post', url: string, loadingMsg: string): Promise<T | null> {
        this.spinner.start(loadingMsg);
        try {
            const response = await this.axiosInstance.request<T>({ method, url });
            this.spinner.stop();
            return response.data;
        } catch (error: any) {
            this.spinner.stop();
            Logger.error(`Request Failed: ${error.message}`);
            return null;
        }
    }
}
