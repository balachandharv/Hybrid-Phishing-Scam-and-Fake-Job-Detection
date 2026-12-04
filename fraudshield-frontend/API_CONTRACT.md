# FraudShield Frontend API Contract

**Base URL:** `http://localhost:8080/api` (configured via `VITE_API_BASE_URL`)  
**Type Definitions:** See `src/types/contracts.js` for JSDoc typedefs.

---

## 1. Endpoints

| Domain | Method & Path | Purpose |
| :--- | :--- | :--- |
| Auth | `POST /auth/register` | Register a user account |
| Auth | `POST /auth/login` | Authenticate and return access token |
| Auth | `POST /auth/logout` | Revoke session / clear refresh cookie |
| Auth | `POST /auth/refresh` | Refresh access token via `httpOnly` cookie |
| Auth | `GET /users/me` | Fetch authenticated user profile |
| Scans | `POST /scans/phishing` | Analyze a URL |
| Scans | `POST /scans/scam` | Analyze an SMS/WhatsApp/email message |
| Scans | `POST /scans/fake-job` | Analyze a job/internship posting |
| Scans | `POST /scans/auto` | Smart Scan auto-routing endpoint |
| Scans | `GET /scans` | Paginated scan history |
| Scans | `GET /scans/{id}` | Full scan details and explanation |
| Scans | `DELETE /scans/{id}` | Delete a scan record |
| Scans | `POST /scans/{id}/feedback` | Submit user feedback (`Yes`/`No` + optional note) |
| Dashboard | `GET /dashboard/summary` | Totals, last scan per channel, recent scans |
| Analytics | `GET /analytics?range=30d` | Aggregated chart series (`7d`, `30d`, `90d`) |
| Community | `POST /reports` | Submit a scam report |
| Community | `GET /reports/mine` | Paginated user-submitted reports |
| Community | `GET /blacklist/check?value=` | Check whether an indicator is in community blacklist |
| Model | `GET /model/metrics` | Model Transparency evaluation metrics |
| Admin | `GET /admin/reports`, `PATCH /admin/reports/{id}` | List and review community reports |
| Admin | `GET /admin/blacklist`, `POST /admin/blacklist`, `DELETE /admin/blacklist/{id}` | Manage blacklist entries |
| Admin | `GET /admin/feedback` | Review user-flagged verdicts |
| Admin | `GET /admin/model/performance` | Model drift and monitoring summary |
| Admin | `GET /admin/users`, `GET /admin/audit`, `GET /admin/health` | User directory, audit log, health status |

---

## 2. Scan Request Payloads

### Phishing URL (`POST /scans/phishing`)
```json
{
  "url": "https://example.com/login"
}
```

### Scam Message (`POST /scans/scam`)
```json
{
  "text": "Urgent KYC verification message...",
  "source": "sms"
}
```
(`source`: `"sms" | "whatsapp" | "email" | "other"`)

### Fake Job & Internship (`POST /scans/fake-job`)
```json
{
  "company": "string",
  "role": "string",
  "description": "string",
  "location": "string",
  "salary": "string",
  "applicationUrl": "string or null",
  "recruiterContact": "string or null",
  "redFlags": {
    "askedToPay": false,
    "noInterview": false,
    "chatOnly": false,
    "personalEmail": false,
    "earlyDocuments": false
  }
}
```

### Smart Scan (`POST /scans/auto`)
```json
{
  "input": "string",
  "typeHint": "url"
}
```
(`typeHint`: `"url" | "message" | "job" | null`)

---

## 3. Scan Response Contract

```json
{
  "id": "scn_12345",
  "type": "url",
  "createdAt": "2026-12-04T07:00:00Z",
  "verdict": "needs_verification",
  "riskScore": 45,
  "riskLevel": "medium",
  "confidence": null,
  "calibrated": false,
  "modelVersion": "hybrid-v1.0",
  "latencyMs": 140,
  "channelScores": { "text": null, "url": 48, "rules": 40 },
  "indicators": [
    {
      "id": "fee_request",
      "source": "rule",
      "severity": "medium",
      "title": "Upfront registration fee signal",
      "evidence": "Requested deposit before interview",
      "contribution": null
    }
  ],
  "tokenAttributions": [
    { "token": "urgent", "contribution": 0.14, "start": 0, "end": 6 }
  ],
  "unverified": ["Company registration record was not checked"],
  "recommendations": ["Verify on the official employer career portal."],
  "limitations": ["This result is decision support, not proof. Verify through official channels."],
  "inputPreview": "hxxps://example[.]com/login",
  "demo": false
}
```

## 4. Standard Paged & Error Contracts

### Paged Response
```json
{
  "items": [],
  "page": 0,
  "size": 10,
  "totalItems": 0,
  "totalPages": 0
}
```

### Normalized Error Response
```json
{
  "code": "VALIDATION_ERROR",
  "message": "Human-readable message",
  "details": {},
  "requestId": "req_abc123"
}
```
