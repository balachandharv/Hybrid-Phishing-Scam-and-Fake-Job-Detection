import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  clearAccessToken,
  createHttpClient,
  getAccessToken,
  normalizeApiError,
  setAccessToken,
  setUnauthorizedHandler,
} from '../http.js';

describe('http client and error normalization', () => {
  afterEach(() => {
    clearAccessToken();
    setUnauthorizedHandler(null);
    vi.restoreAllMocks();
  });

  it('configures 15s timeout and withCredentials true', () => {
    const client = createHttpClient('http://localhost:8080/api');
    expect(client.defaults.baseURL).toBe('http://localhost:8080/api');
    expect(client.defaults.timeout).toBe(15000);
    expect(client.defaults.withCredentials).toBe(true);
  });

  it('stores and clears access token in memory only', () => {
    expect(getAccessToken()).toBeNull();
    setAccessToken('token-abc');
    expect(getAccessToken()).toBe('token-abc');
    clearAccessToken();
    expect(getAccessToken()).toBeNull();
  });

  it('normalizes timeout, canceled, network, and HTTP errors consistently', () => {
    expect(normalizeApiError({ code: 'ERR_CANCELED' })).toEqual({
      code: 'REQUEST_CANCELED',
      message: 'The request was canceled.',
      details: {},
      requestId: '',
    });

    expect(normalizeApiError({ code: 'ECONNABORTED' })).toEqual({
      code: 'REQUEST_TIMEOUT',
      message: 'The server took too long to respond. Please try again.',
      details: {},
      requestId: '',
    });

    expect(normalizeApiError({})).toEqual({
      code: 'NETWORK_ERROR',
      message: 'Unable to reach the server. Check your connection and try again.',
      details: {},
      requestId: '',
    });

    expect(
      normalizeApiError({
        response: {
          status: 422,
          statusText: 'Unprocessable Entity',
          headers: { 'x-request-id': 'req-42' },
          data: {
            code: 'VALIDATION_ERROR',
            message: 'Invalid URL format.',
            details: { field: 'url' },
          },
        },
      })
    ).toEqual({
      code: 'VALIDATION_ERROR',
      message: 'Invalid URL format.',
      details: { field: 'url' },
      requestId: 'req-42',
    });
  });

  it('retries a 401 request once after refreshing token, or signs out on refresh failure', async () => {
    const onUnauthorized = vi.fn();
    setUnauthorizedHandler(onUnauthorized);

    const client = createHttpClient('http://localhost:8080/api');

    let callCount = 0;
    client.defaults.adapter = async (config) => {
      if (config.url === '/auth/refresh') {
        return {
          data: { accessToken: 'refreshed-token' },
          status: 200,
          statusText: 'OK',
          headers: {},
          config,
        };
      }

      callCount += 1;
      if (callCount === 1) {
        const err = new Error('Unauthorized');
        err.config = config;
        err.response = {
          status: 401,
          statusText: 'Unauthorized',
          headers: {},
          data: { code: 'UNAUTHORIZED', message: 'Expired token' },
        };
        throw err;
      }

      return {
        data: { ok: true },
        status: 200,
        statusText: 'OK',
        headers: {},
        config,
      };
    };

    const result = await client.get('/users/me');
    expect(result.data).toEqual({ ok: true });
    expect(getAccessToken()).toBe('refreshed-token');
    expect(onUnauthorized).not.toHaveBeenCalled();

    // Now test failed refresh triggers unauthorized handler
    client.defaults.adapter = async (config) => {
      const err = new Error('Unauthorized');
      err.config = config;
      err.response = {
        status: 401,
        statusText: 'Unauthorized',
        headers: {},
        data: { code: 'UNAUTHORIZED', message: 'Invalid refresh cookie' },
      };
      throw err;
    };

    await expect(client.get('/users/me')).rejects.toMatchObject({
      code: 'UNAUTHORIZED',
    });
    expect(getAccessToken()).toBeNull();
    expect(onUnauthorized).toHaveBeenCalledTimes(1);
  });
});
