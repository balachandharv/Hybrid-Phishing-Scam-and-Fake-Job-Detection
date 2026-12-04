# FraudShield — Development Progress Tracker

**Project:** Hybrid Phishing, Scam and Fake Job Detection with Explainable AI (Version 2 Spec)  
**Tagline:** *Detect the Threat. Understand the Risk. Stay Protected.*  
**Repository:** `https://github.com/balachandharv/Hybrid-Phishing-Scam-and-Fake-Job-Detection.git`

---

## Architectural Decisions Log

| Area | Decision | Reason |
| :--- | :--- | :--- |
| Workspace Structure | Frontend isolated inside `fraudshield-frontend/` | Keeps React/Vite tooling separated from Spring Boot (`:8080/api`) and FastAPI ML service. |
| Package Baseline | React `^18.3.1`, Tailwind CSS `^3.4.17`, Vite `^6.0.5`, Recharts `^2.15.0` | Stable React 18 + Tailwind v3 configuration with zero peer conflicts or missing `react-is` dependencies. |
| Fonts & Styling | `@fontsource/inter` + CSS tokens in `src/styles/variables.css` | Eliminates runtime font CDN calls and maps one unified token system into Tailwind. |
| Routing & HTTP | `createBrowserRouter` + centralized `src/services/http.js` | Lazy-loaded layout routes, focus-on-route-change, 15s timeout, `withCredentials: true`, and single-flight `401` refresh. |
| Adapter Pattern | `src/services/adapters/mock/` & `live/` toggled by `VITE_API_MODE` | Components call `src/services/index.js` only, making mock-to-live switching transparent. |
| Testing & Formatting | Vitest + React Testing Library + `jsdom` + Prettier | Verifies contracts, utilities, error handling, and component states from Phase 1 onward. |
| Git Setup | Branch `main` tracking `origin/main` with `http.sslBackend=openssl` | Fixes Windows Schannel certificate chain issue while keeping TLS verification active. |

---

## Phase Roadmap & Status (V2)

- [x] **Phase 0 (P0):** Workspace audit, V2 specification analysis, architecture & Phase 1 plan
- [x] **Phase 1 (P0):** Foundation — tooling, Tailwind tokens, router, env switch, HTTP client, adapter skeletons, lint, Vitest setup *(Verified: `npm run lint`, `npm test` [4 files, 12 tests], `npm run build`, `npm run format:check`, and Vite HTTP 200 static checks passed; live Chrome DevTools inspection blocked due to missing `DevToolsActivePort` — manual checklist in `TESTING.md`)*
- [ ] **Phase 2 (P0):** Design system primitives and `/_ui` gallery
- [ ] **Phase 3 (P0):** App shell — sidebar, header, mobile drawer, guards, error boundary, 404 and 403
- [ ] **Phase 4 (P0):** Mock authentication pages and `AuthContext`
- [ ] **Phase 5 (P0):** Shared scan engine — forms, validators, privacy guard, defang, `ResultView`, `useScan`
- [ ] **Phase 6 (P0):** Phishing, scam, job, and Smart Scan pages
- [ ] **Phase 7 (P0):** Scan details and scan history
- [ ] **Phase 8 (P0):** Dashboard
- [ ] **Phase 9 (P1):** Landing, how it works, research, privacy, terms, FAQ
- [ ] **Phase 10 (P1):** Analytics and Model Transparency
- [ ] **Phase 11 (P1):** Report a scam, my reports, blacklist check, awareness guides, help
- [ ] **Phase 12 (P1):** Settings including privacy controls
- [ ] **Phase 13 (P2):** Quiz, notifications, light theme, i18n-ready strings
- [ ] **Phase 14 (P2):** Admin area
- [ ] **Phase 15 (P1):** Live API integration with Spring Boot
- [ ] **Phase 16 (P0):** Accessibility, responsive, performance audit, final tests, docs, `DEMO_SCRIPT.md`

---

## Known Issues & Environment Notes

- `recharts@2.15.4` prints a standard npm deprecation notice for v3; intentionally retained in V2 Phase 1 so React 18 builds stay free of external peer dependencies (`react-is`).
- Mock mode uses clearly labeled `Demo mode` indicators and memory/session-scoped demo fixtures until Phase 15 Spring Boot live integration.
