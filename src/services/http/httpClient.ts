import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";

import { ApiError } from "./types";

export const AUTH_TOKEN_STORAGE_KEY = "authToken";

export const httpClient = axios.create({
  baseURL: process.env.API_BASE_URL || "/api",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

const attachAuthToken = (
  config: InternalAxiosRequestConfig,
): InternalAxiosRequestConfig => {
  const token = localStorage.getItem(AUTH_TOKEN_STORAGE_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
};

httpClient.interceptors.request.use(attachAuthToken, (error: AxiosError) =>
  Promise.reject(error),
);

const normalizeError = (error: AxiosError): ApiError => {
  const data = error.response?.data as { message?: string } | undefined;
  return {
    message: data?.message ?? error.message,
    status: error.response?.status,
    data: error.response?.data,
  };
};

const handleResponseError = (error: AxiosError) => {
  if (error.response?.status === 401) {
    localStorage.removeItem(AUTH_TOKEN_STORAGE_KEY);
  }
  return Promise.reject(normalizeError(error));
};

httpClient.interceptors.response.use(
  (response) => response,
  handleResponseError,
);
