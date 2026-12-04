# FraudShield Frontend Architecture

## 1. System Boundary

```text
Browser (React + Vite)
   │  HTTPS / JSON (Axios, withCredentials: true)
   ▼
Spring Boot API Gateway (http://localhost:8080/api)
   │  Internal service-to-service call
   ▼
Python FastAPI ML & XAI Service (Never exposed to the browser)
```

The React frontend **only** communicates with Spring Boot. Switching between `VITE_API_MODE=mock` and `VITE_API_MODE=live` swaps the active adapter in `src/services/index.js` without altering UI components.

## 2. Folder Architecture

- `src/app/` — Root entry (`App.jsx`), `providers.jsx`, `routes.jsx` (`createBrowserRouter` + lazy route chunks + route error boundaries), and route guards (`guards/`).
- `src/features/` — Feature pages and feature-specific hooks/components (`auth`, `dashboard`, `scan`, `history`, `analytics`, `reporting`, `awareness`, `model`, `settings`, `admin`, `landing`, `notifications`).
- `src/components/` — Reusable UI primitives (`ui/`), layout shells (`layout/`), feedback states (`feedback/`), and Recharts wrappers (`charts/`).
- `src/services/` — `http.js` (Axios instance, 15s timeout, single-flight `401` refresh, normalized errors), `adapters/mock/`, `adapters/live/`, and `index.js`.
- `src/types/contracts.js` — JSDoc typedefs mirroring backend DTOs.
- `src/constants/` — Risk thresholds, verdict mappings, recovery helpline resources, and route paths.
- `src/styles/` — `variables.css` design tokens and `index.css` Tailwind entry + print/focus rules.

## 3. Data Flow & State Management

1. **Context (`src/app/providers.jsx`):** Used strictly for cross-cutting UI concerns (`AuthContext`, `ToastContext`, `SettingsContext`).
2. **Data Hooks (`src/hooks/`):** Async calls pass an `AbortController` `signal` so requests cancel cleanly on component unmount.
3. **HTTP Layer (`src/services/http.js`):**
   - Stores access tokens **in memory only** (`setAccessToken` / `clearAccessToken`).
   - Uses `withCredentials: true` for `httpOnly` refresh cookies in live mode.
   - Normalizes all failures to `{ code, message, details, requestId }`.
   - Never logs request payloads.

## 4. Security & Privacy Controls

- **Untrusted text rendering:** All server/user strings render via React JSX text nodes only. Never use `dangerouslySetInnerHTML`, `eval`, or inline script attributes.
- **Defanged URLs:** Submitted URLs are never visited, fetched, embedded, or rendered inside `<a href>`. They are displayed as defanged plain text (e.g., `hxxps://example[.]com`) with a copy button.
- **Client-side privacy guard:** Screens text before submission for sensitive digit sequences (card/Aadhaar patterns), OTPs, and password phrases, prompting the user to mask (`[REDACTED]`) or edit.
- **External links:** Always include `rel="noopener noreferrer"`.

## 5. Recommended Deployment Content-Security-Policy (CSP)

When deploying behind Nginx, CloudFront, or Spring Boot static hosting, configure a strict CSP header (adjust `connect-src` for your production API origin):

```text
Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self' https://api.your-domain.com; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self';
```
