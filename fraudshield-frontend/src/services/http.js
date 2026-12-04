import axios from 'axios';

const DEFAULT_BASE_URL = 'http://localhost:8080/api';
const REQUEST_TIMEOUT_MS = 15000;

let inMemoryAccessToken = null;
let unauthorizedHandler = null;
let refreshPromise = null;

/**
 * Stores the active access token strictly in memory (never localStorage).
 * @param {string | null} token
 */
export function setAccessToken(token) {
  inMemoryAccessToken = token || null;
}

/**
 * Reads the in-memory access token.
 * @returns {string | null}
 */
export function getAccessToken() {
  return inMemoryAccessToken;
}

/**
 * Clears the in-memory access token.
 */
export function clearAccessToken() {
  inMemoryAccessToken = null;
}

/**
 * Registers a callback invoked when token refresh fails after a 401.
 * @param {(() => void) | null} handler
 */
export function setUnauthorizedHandler(handler) {
  unauthorizedHandler = typeof handler === 'function' ? handler : null;
}

/**
 * Normalizes Axios/network errors to { code, message, details, requestId }.
 * Never logs or exposes sensitive request payloads.
 * @param {unknown} error
 * @returns {import('../types/contracts.js').ApiError}
 */
export function normalizeApiError(error) {
  if (
    error &&
    typeof error === 'object' &&
    typeof error.code === 'string' &&
    typeof error.message === 'string' &&
    error.details &&
    typeof error.requestId === 'string' &&
    !error.response &&
    !error.isAxiosError
  ) {
    return error;
  }

  if (axios.isCancel(error) || error?.code === 'ERR_CANCELED') {
    return {
      code: 'REQUEST_CANCELED',
      message: 'The request was canceled.',
      details: {},
      requestId: '',
    };
  }

  const response = error?.response;
  if (!response) {
    const isTimeout = error?.code === 'ECONNABORTED';
    return {
      code: isTimeout ? 'REQUEST_TIMEOUT' : 'NETWORK_ERROR',
      message: isTimeout
        ? 'The server took too long to respond. Please try again.'
        : 'Unable to reach the server. Check your connection and try again.',
      details: {},
      requestId: '',
    };
  }

  const data = response.data && typeof response.data === 'object' ? response.data : {};
  const headerRequestId =
    response.headers && typeof response.headers['x-request-id'] === 'string'
      ? response.headers['x-request-id']
      : '';

  return {
    code: typeof data.code === 'string' && data.code ? data.code : `HTTP_${response.status}`,
    message:
      typeof data.message === 'string' && data.message
        ? data.message
        : response.statusText || 'Request failed. Please try again.',
    details: data.details && typeof data.details === 'object' ? data.details : {},
    requestId: typeof data.requestId === 'string' ? data.requestId : headerRequestId,
  };
}

/**
 * Creates a configured Axios client following FraudShield API security rules.
 * @param {string} [baseURL]
 */
export function createHttpClient(baseURL = import.meta.env.VITE_API_BASE_URL || DEFAULT_BASE_URL) {
  const client = axios.create({
    baseURL,
    timeout: REQUEST_TIMEOUT_MS,
    withCredentials: true,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  client.interceptors.request.use((config) => {
    if (inMemoryAccessToken) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${inMemoryAccessToken}`;
    }
    return config;
  });

  client.interceptors.response.use(
    (response) => response,
    async (error) => {
      const originalRequest = error?.config;
      const status = error?.response?.status;
      const requestUrl = originalRequest?.url || '';
      const isAuthEndpoint =
        requestUrl.includes('/auth/login') ||
        requestUrl.includes('/auth/register') ||
        requestUrl.includes('/auth/refresh');

      if (status === 401 && originalRequest && !originalRequest._retry && !isAuthEndpoint) {
        originalRequest._retry = true;

        try {
          if (!refreshPromise) {
            refreshPromise = client.post('/auth/refresh').finally(() => {
              refreshPromise = null;
            });
          }

          const refreshResponse = await refreshPromise;
          const nextToken = refreshResponse?.data?.accessToken;
          if (nextToken) {
            setAccessToken(nextToken);
          }

          return client(originalRequest);
        } catch (refreshError) {
          clearAccessToken();
          if (unauthorizedHandler) {
            unauthorizedHandler();
          }
          return Promise.reject(normalizeApiError(refreshError));
        }
      }

      return Promise.reject(normalizeApiError(error));
    }
  );

  return client;
}

const http = createHttpClient();

export default http;
