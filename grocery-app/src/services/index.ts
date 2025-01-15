import { STATISTICAL_API } from '@/constants';
import { authStore } from '@/store';
import axios, { AxiosError, AxiosRequestConfig, AxiosResponse } from 'axios';

class APIHelper {
  private axiosClient;

  constructor(private readonly baseUrl: string) {
    this.axiosClient = axios.create({
      baseURL: baseUrl,
      headers: {
        Accept: 'application/json',
        Authorization: authStore.getState().accessToken,
      },
    });
  }

  private errorHandler<T>(
    callback: () => Promise<AxiosResponse<T>>,
  ): Promise<T> {
    return callback()
      .then(res => res.data)
      .catch((error: AxiosError) => {
        console.log('error', error);
        if (!error.response) {
          throw new Error('Network error. Please try again later.');
        }

        throw error.response.data;
      });
  }

  private request<T>(
    method: string,
    url: string,
    options?: AxiosRequestConfig,
  ): Promise<T> {
    return this.errorHandler<T>(() =>
      this.axiosClient.request<T>({ method, url, ...options }),
    );
  }

  getById<T>(
    url: string,
    id: string,
    options?: AxiosRequestConfig,
  ): Promise<T> {
    const endpoint = `${this.baseUrl}${url}/${id}`;
    return this.request<T>('GET', endpoint, options);
  }

  get<T>(url: string, options?: AxiosRequestConfig): Promise<T> {
    const endpoint = `${this.baseUrl}${url}`;
    return this.request<T>('GET', endpoint, options);
  }

  post<T>(url: string, options?: AxiosRequestConfig): Promise<T> {
    const endpoint = `${this.baseUrl}${url}`;
    console.log('endpoint', endpoint);
    console.log('options', options);
    return this.request<T>('POST', endpoint, options);
  }

  put<T>(url: string, options?: AxiosRequestConfig): Promise<T> {
    const endpoint = `${this.baseUrl}${url}`;
    return this.request<T>('PUT', endpoint, options);
  }

  patch<T>(url: string, options?: AxiosRequestConfig): Promise<T> {
    const endpoint = `${this.baseUrl}${url}`;
    return this.request<T>('PATCH', endpoint, options);
  }

  delete<T>(url: string, options?: AxiosRequestConfig): Promise<T> {
    const endpoint = `${this.baseUrl}${url}`;
    return this.request<T>('DELETE', endpoint, options);
  }
}

export const APIs = new APIHelper(STATISTICAL_API);
