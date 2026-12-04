import http from '../../http.js';

const unwrap = (promise) => promise.then((res) => res.data);

const liveAdapter = {
  // Auth
  register: (payload, { signal } = {}) => unwrap(http.post('/auth/register', payload, { signal })),
  login: (payload, { signal } = {}) => unwrap(http.post('/auth/login', payload, { signal })),
  logout: ({ signal } = {}) => unwrap(http.post('/auth/logout', {}, { signal })),
  refresh: ({ signal } = {}) => unwrap(http.post('/auth/refresh', {}, { signal })),
  getMe: ({ signal } = {}) => unwrap(http.get('/users/me', { signal })),

  // Scans
  scanPhishing: (payload, { signal } = {}) =>
    unwrap(http.post('/scans/phishing', payload, { signal })),
  scanScam: (payload, { signal } = {}) => unwrap(http.post('/scans/scam', payload, { signal })),
  scanFakeJob: (payload, { signal } = {}) =>
    unwrap(http.post('/scans/fake-job', payload, { signal })),
  scanAuto: (payload, { signal } = {}) => unwrap(http.post('/scans/auto', payload, { signal })),
  getScans: (params = {}, { signal } = {}) => unwrap(http.get('/scans', { params, signal })),
  getScanById: (id, { signal } = {}) =>
    unwrap(http.get(`/scans/${encodeURIComponent(id)}`, { signal })),
  deleteScan: (id, { signal } = {}) =>
    unwrap(http.delete(`/scans/${encodeURIComponent(id)}`, { signal })),
  submitScanFeedback: (id, payload, { signal } = {}) =>
    unwrap(http.post(`/scans/${encodeURIComponent(id)}/feedback`, payload, { signal })),

  // Dashboard & Analytics
  getDashboardSummary: ({ signal } = {}) => unwrap(http.get('/dashboard/summary', { signal })),
  getAnalytics: (range = '30d', { signal } = {}) =>
    unwrap(http.get('/analytics', { params: { range }, signal })),

  // Community & Blacklist
  submitReport: (payload, { signal } = {}) => unwrap(http.post('/reports', payload, { signal })),
  getMyReports: (params = {}, { signal } = {}) =>
    unwrap(http.get('/reports/mine', { params, signal })),
  checkBlacklist: (value, { signal } = {}) =>
    unwrap(http.get('/blacklist/check', { params: { value }, signal })),

  // Model Transparency
  getModelMetrics: ({ signal } = {}) => unwrap(http.get('/model/metrics', { signal })),

  // Admin
  getAdminReports: (params = {}, { signal } = {}) =>
    unwrap(http.get('/admin/reports', { params, signal })),
  reviewAdminReport: (id, payload, { signal } = {}) =>
    unwrap(http.patch(`/admin/reports/${encodeURIComponent(id)}`, payload, { signal })),
  getAdminBlacklist: (params = {}, { signal } = {}) =>
    unwrap(http.get('/admin/blacklist', { params, signal })),
  addBlacklistItem: (payload, { signal } = {}) =>
    unwrap(http.post('/admin/blacklist', payload, { signal })),
  removeBlacklistItem: (id, { signal } = {}) =>
    unwrap(http.delete(`/admin/blacklist/${encodeURIComponent(id)}`, { signal })),
  getAdminFeedback: (params = {}, { signal } = {}) =>
    unwrap(http.get('/admin/feedback', { params, signal })),
  getAdminModelPerformance: ({ signal } = {}) =>
    unwrap(http.get('/admin/model/performance', { signal })),
  getAdminUsers: (params = {}, { signal } = {}) =>
    unwrap(http.get('/admin/users', { params, signal })),
  getAdminAudit: (params = {}, { signal } = {}) =>
    unwrap(http.get('/admin/audit', { params, signal })),
  getAdminHealth: ({ signal } = {}) => unwrap(http.get('/admin/health', { signal })),
};

export default liveAdapter;
