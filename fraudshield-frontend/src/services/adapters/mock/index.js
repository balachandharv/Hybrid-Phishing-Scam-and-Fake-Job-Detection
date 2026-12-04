import { DECISION_SUPPORT_NOTE } from '../../../constants/resources.js';
import { getRiskLevelFromScore } from '../../../constants/risk.js';

function createAbortableDelay(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject({
        code: 'REQUEST_CANCELED',
        message: 'The request was canceled.',
        details: {},
        requestId: '',
      });
      return;
    }

    const timer = setTimeout(() => {
      cleanup();
      resolve();
    }, ms);

    const onAbort = () => {
      clearTimeout(timer);
      cleanup();
      reject({
        code: 'REQUEST_CANCELED',
        message: 'The request was canceled.',
        details: {},
        requestId: '',
      });
    };

    const cleanup = () => {
      if (signal) {
        signal.removeEventListener('abort', onAbort);
      }
    };

    if (signal) {
      signal.addEventListener('abort', onAbort, { once: true });
    }
  });
}

function buildSkeletonScanResponse(type, inputPreview, overrides = {}) {
  const riskScore = overrides.riskScore ?? 24;
  return {
    id: `scn_demo_${Date.now()}`,
    type,
    createdAt: new Date().toISOString(),
    verdict: overrides.verdict ?? 'needs_verification',
    riskScore,
    riskLevel: getRiskLevelFromScore(riskScore),
    confidence: null,
    calibrated: false,
    modelVersion: 'demo-fixture-v1',
    latencyMs: 120,
    channelScores: {
      text: null,
      url: null,
      rules: null,
      ...(overrides.channelScores || {}),
    },
    indicators: overrides.indicators ?? [],
    tokenAttributions: overrides.tokenAttributions ?? [],
    unverified: overrides.unverified ?? [
      'Live ML model and backend threat database are disabled in Demo mode.',
    ],
    recommendations: overrides.recommendations ?? [
      'Connect Spring Boot and FastAPI to perform real detection.',
    ],
    limitations: [DECISION_SUPPORT_NOTE],
    inputPreview,
    demo: true,
  };
}

const mockAdapter = {
  // Auth (Prototype placeholders — full flows built in Phase 4)
  async register(payload, options) {
    await createAbortableDelay(150, options?.signal);
    return {
      accessToken: 'mock-session-token',
      user: {
        id: 'usr_demo_1',
        name: payload?.name || 'Demo Student',
        email: payload?.email || 'student@example.edu',
        role: 'user',
      },
      demo: true,
    };
  },
  async login(payload, options) {
    await createAbortableDelay(150, options?.signal);
    return {
      accessToken: 'mock-session-token',
      user: {
        id: 'usr_demo_1',
        name: 'Demo Student',
        email: payload?.email || 'student@example.edu',
        role: 'user',
      },
      demo: true,
    };
  },
  async logout(options) {
    await createAbortableDelay(80, options?.signal);
    return { ok: true, demo: true };
  },
  async refresh(options) {
    await createAbortableDelay(80, options?.signal);
    return { accessToken: 'mock-session-token', demo: true };
  },
  async getMe(options) {
    await createAbortableDelay(80, options?.signal);
    return {
      id: 'usr_demo_1',
      name: 'Demo Student',
      email: 'student@example.edu',
      role: 'user',
      demo: true,
    };
  },

  // Scans (Skeleton contract fixtures — expanded in Phases 5–7)
  async scanPhishing(payload, options) {
    await createAbortableDelay(150, options?.signal);
    return buildSkeletonScanResponse('url', payload?.url || 'hxxps://example[.]com', {
      riskScore: 42,
      verdict: 'needs_verification',
    });
  },
  async scanScam(payload, options) {
    await createAbortableDelay(150, options?.signal);
    return buildSkeletonScanResponse('message', (payload?.text || '').slice(0, 120), {
      riskScore: 55,
      verdict: 'suspicious',
    });
  },
  async scanFakeJob(payload, options) {
    await createAbortableDelay(150, options?.signal);
    return buildSkeletonScanResponse(
      'job',
      `${payload?.role || 'Role'} at ${payload?.company || 'Company'}`,
      {
        riskScore: 40,
        verdict: 'needs_verification',
      }
    );
  },
  async scanAuto(payload, options) {
    await createAbortableDelay(150, options?.signal);
    return buildSkeletonScanResponse(
      payload?.typeHint || 'message',
      (payload?.input || '').slice(0, 120)
    );
  },
  async getScans({ page = 0, size = 10 } = {}, options) {
    await createAbortableDelay(100, options?.signal);
    return { items: [], page, size, totalItems: 0, totalPages: 0, demo: true };
  },
  async getScanById(id, options) {
    await createAbortableDelay(100, options?.signal);
    return buildSkeletonScanResponse('url', 'hxxps://example[.]com', { id });
  },
  async deleteScan(id, options) {
    await createAbortableDelay(80, options?.signal);
    return { id, deleted: true, demo: true };
  },
  async submitScanFeedback(id, payload, options) {
    await createAbortableDelay(80, options?.signal);
    return { id, recorded: true, helpful: Boolean(payload?.correct), demo: true };
  },

  // Dashboard & Analytics
  async getDashboardSummary(options) {
    await createAbortableDelay(100, options?.signal);
    return {
      totals: { total: 0, genuine: 0, suspicious: 0, fraudulent: 0 },
      lastScanByType: { url: null, message: null, job: null },
      recentScans: [],
      demo: true,
    };
  },
  async getAnalytics(range = '30d', options) {
    await createAbortableDelay(100, options?.signal);
    return { range, series: [], demo: true };
  },

  // Community & Blacklist
  async submitReport(payload, options) {
    await createAbortableDelay(120, options?.signal);
    return {
      referenceId: `RPT_DEMO_${Date.now()}`,
      status: 'Received',
      type: payload?.type || 'url',
      demo: true,
    };
  },
  async getMyReports({ page = 0, size = 10 } = {}, options) {
    await createAbortableDelay(100, options?.signal);
    return { items: [], page, size, totalItems: 0, totalPages: 0, demo: true };
  },
  async checkBlacklist(value, options) {
    await createAbortableDelay(100, options?.signal);
    return {
      value,
      found: false,
      message: 'Not found. This does not mean it is safe.',
      demo: true,
    };
  },

  // Model Transparency reads local public/model-metrics.json
  async getModelMetrics(options) {
    const response = await fetch('/model-metrics.json', { signal: options?.signal });
    if (!response.ok) {
      throw {
        code: `HTTP_${response.status}`,
        message: 'Unable to load model metrics fixture.',
        details: {},
        requestId: '',
      };
    }
    const data = await response.json();
    return { ...data, demo: true };
  },

  // Admin (P2 skeletons)
  async getAdminReports({ page = 0, size = 10 } = {}, options) {
    await createAbortableDelay(100, options?.signal);
    return { items: [], page, size, totalItems: 0, totalPages: 0, demo: true };
  },
  async reviewAdminReport(id, payload, options) {
    await createAbortableDelay(100, options?.signal);
    return { id, status: payload?.status || 'Under review', demo: true };
  },
  async getAdminBlacklist({ page = 0, size = 10 } = {}, options) {
    await createAbortableDelay(100, options?.signal);
    return { items: [], page, size, totalItems: 0, totalPages: 0, demo: true };
  },
  async addBlacklistItem(payload, options) {
    await createAbortableDelay(100, options?.signal);
    return { id: `blk_demo_${Date.now()}`, ...payload, demo: true };
  },
  async removeBlacklistItem(id, options) {
    await createAbortableDelay(100, options?.signal);
    return { id, deleted: true, demo: true };
  },
  async getAdminFeedback({ page = 0, size = 10 } = {}, options) {
    await createAbortableDelay(100, options?.signal);
    return { items: [], page, size, totalItems: 0, totalPages: 0, demo: true };
  },
  async getAdminModelPerformance(options) {
    await createAbortableDelay(100, options?.signal);
    return { driftStatus: 'pending', demo: true };
  },
  async getAdminUsers({ page = 0, size = 10 } = {}, options) {
    await createAbortableDelay(100, options?.signal);
    return { items: [], page, size, totalItems: 0, totalPages: 0, demo: true };
  },
  async getAdminAudit({ page = 0, size = 10 } = {}, options) {
    await createAbortableDelay(100, options?.signal);
    return { items: [], page, size, totalItems: 0, totalPages: 0, demo: true };
  },
  async getAdminHealth(options) {
    await createAbortableDelay(100, options?.signal);
    return { frontend: 'ok', backend: 'mock_mode', mlService: 'not_connected', demo: true };
  },
};

export default mockAdapter;
