import liveAdapter from './adapters/live/index.js';
import mockAdapter from './adapters/mock/index.js';

/**
 * Resolves the active API adapter based on VITE_API_MODE ("mock" | "live").
 * Defaults safely to "mock" when unset.
 * @param {string} [mode]
 */
export function resolveAdapter(mode = import.meta.env.VITE_API_MODE) {
  return mode === 'live' ? liveAdapter : mockAdapter;
}

export function getApiMode() {
  return import.meta.env.VITE_API_MODE === 'live' ? 'live' : 'mock';
}

export function isMockMode() {
  return getApiMode() === 'mock';
}

const apiService = resolveAdapter();

export default apiService;
