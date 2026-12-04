import { describe, expect, it } from 'vitest';
import { resolveAdapter } from '../index.js';
import liveAdapter from '../adapters/live/index.js';
import mockAdapter from '../adapters/mock/index.js';

describe('service adapter switcher and contract parity', () => {
  it('resolves mock adapter by default and live adapter when VITE_API_MODE=live', () => {
    expect(resolveAdapter('mock')).toBe(mockAdapter);
    expect(resolveAdapter(undefined)).toBe(mockAdapter);
    expect(resolveAdapter('live')).toBe(liveAdapter);
  });

  it('exposes identical method signatures across mock and live adapters', () => {
    const mockKeys = Object.keys(mockAdapter).sort();
    const liveKeys = Object.keys(liveAdapter).sort();
    expect(mockKeys).toEqual(liveKeys);

    for (const key of mockKeys) {
      expect(typeof mockAdapter[key]).toBe('function');
      expect(typeof liveAdapter[key]).toBe('function');
    }
  });

  it('returns demo=true and calibrated=false with required fields on mock scan responses', async () => {
    const result = await mockAdapter.scanPhishing({ url: 'https://example.com' });
    expect(result.demo).toBe(true);
    expect(result.calibrated).toBe(false);
    expect(result.confidence).toBeNull();
    expect(typeof result.id).toBe('string');
    expect(['genuine', 'needs_verification', 'suspicious', 'fraudulent']).toContain(result.verdict);
    expect(['low', 'medium', 'high']).toContain(result.riskLevel);
    expect(Array.isArray(result.indicators)).toBe(true);
    expect(Array.isArray(result.unverified)).toBe(true);
    expect(Array.isArray(result.recommendations)).toBe(true);
    expect(Array.isArray(result.limitations)).toBe(true);
  });
});
