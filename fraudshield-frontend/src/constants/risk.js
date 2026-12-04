/**
 * Uncalibrated risk thresholds and verdict presentation mappings.
 * Note: Risk score (0-100) is NOT a calibrated probability unless explicitly flagged by backend.
 */

export const RISK_THRESHOLDS = Object.freeze({
  LOW_MAX: 34,
  MEDIUM_MAX: 69,
  HIGH_MIN: 70,
});

export const RISK_CALIBRATION_NOTE =
  'Uncalibrated risk score (0–100) for triage guidance; not a statistical probability.';

export const VERDICT_META = Object.freeze({
  genuine: {
    key: 'genuine',
    label: 'Likely Genuine',
    tone: 'success',
    description: 'No strong fraud signals detected, though caution is always recommended.',
  },
  needs_verification: {
    key: 'needs_verification',
    label: 'Needs Verification',
    tone: 'info',
    description: 'Insufficient context or unfamiliar source. Verify directly before acting.',
  },
  suspicious: {
    key: 'suspicious',
    label: 'Suspicious',
    tone: 'warning',
    description: 'Multiple warning indicators found. Proceed only after independent verification.',
  },
  fraudulent: {
    key: 'fraudulent',
    label: 'Likely Fraudulent',
    tone: 'danger',
    description: 'High-severity risk signals detected. Avoid payments, logins, or sharing data.',
  },
});

export const RISK_LEVEL_META = Object.freeze({
  low: {
    key: 'low',
    label: 'Low Risk',
    tone: 'success',
  },
  medium: {
    key: 'medium',
    label: 'Medium Risk',
    tone: 'warning',
  },
  high: {
    key: 'high',
    label: 'High Risk',
    tone: 'danger',
  },
});

/**
 * Maps an uncalibrated 0-100 risk score to low, medium, or high risk level.
 * @param {number} score
 * @returns {'low' | 'medium' | 'high'}
 */
export function getRiskLevelFromScore(score) {
  const numericScore = Number(score);
  if (Number.isNaN(numericScore) || numericScore <= RISK_THRESHOLDS.LOW_MAX) {
    return 'low';
  }
  if (numericScore <= RISK_THRESHOLDS.MEDIUM_MAX) {
    return 'medium';
  }
  return 'high';
}
