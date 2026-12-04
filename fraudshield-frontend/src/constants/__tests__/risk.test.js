import { describe, expect, it } from 'vitest';
import { CYBER_RECOVERY_RESOURCES } from '../../constants/resources.js';
import { VERDICT_META, getRiskLevelFromScore } from '../../constants/risk.js';

describe('risk constants and cyber recovery resources', () => {
  it('maps uncalibrated 0-100 risk scores into low, medium, and high thresholds', () => {
    expect(getRiskLevelFromScore(0)).toBe('low');
    expect(getRiskLevelFromScore(34)).toBe('low');
    expect(getRiskLevelFromScore(35)).toBe('medium');
    expect(getRiskLevelFromScore(69)).toBe('medium');
    expect(getRiskLevelFromScore(70)).toBe('high');
    expect(getRiskLevelFromScore(100)).toBe('high');
    expect(getRiskLevelFromScore(Number.NaN)).toBe('low');
  });

  it('defines non-accusatory verdict labels including Needs Verification', () => {
    expect(VERDICT_META.genuine.label).toBe('Likely Genuine');
    expect(VERDICT_META.needs_verification.label).toBe('Needs Verification');
    expect(VERDICT_META.suspicious.label).toBe('Suspicious');
    expect(VERDICT_META.fraudulent.label).toBe('Likely Fraudulent');
  });

  it('provides editable Indian cybercrime portal and 1930 helpline resources', () => {
    const values = CYBER_RECOVERY_RESOURCES.helplines.map((h) => h.value);
    expect(values).toContain('1930');
    expect(values).toContain('https://cybercrime.gov.in');
  });
});
