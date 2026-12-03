# FraudShield — Development Progress Tracker

**Project:** Hybrid Phishing, Scam and Fake Job Detection with Explainable AI  
**Tagline:** *Detect the Threat. Understand the Risk. Stay Protected.*  
**Architecture:** Multi-service workspace (`fraudshield-frontend/` active now; Spring Boot & Python FastAPI planned)

---

## Architectural Decisions Log

| Area | Decision | Reason |
| :--- | :--- | :--- |
| Workspace Structure | Isolated frontend inside `fraudshield-frontend/` | Keeps React/Node tooling cleanly separated from future Java Spring Boot and Python FastAPI services. |
| React & Tailwind | React `^18.3.1` + Tailwind CSS `^3.4.17` | Guarantees clean compatibility with `recharts` and provides an explicit `tailwind.config.js` + CSS variables setup. |
| Routing & HTTP | `react-router-dom` v6 + centralized `axios` | Standard SPA routing and one central HTTP client (`http://localhost:8080/api`) for future Spring Boot integration. |
| Icons & Charts | `lucide-react` + `recharts` | Consistent professional iconography (no emojis) and responsive interactive charts. |
| Prototype Honesty | Mock data & mock auth clearly labeled | Avoids claiming fake ML inference, fake SHAP numbers, or production auth security prematurely. |
| Git Repository | Linked `origin` to `balachandharv/Hybrid-Phishing-Scam-and-Fake-Job-Detection` on `main` | Tracks all code and progress on GitHub; local repo uses `http.sslBackend=openssl` for reliable TLS verification on Windows. |

---

## Phase Roadmap & Status

- [x] **Phase 0:** Specification analysis, architecture design, and user approval
- [x] **Phase 1:** Project initialization and frontend configuration *(Verified: `npm run lint`, `npm run build`, and Vite dev server HTTP 200 checks passed)*
- [ ] **Phase 2:** Design system and global styles
- [ ] **Phase 3:** Main application layout, sidebar, header, and navigation
- [ ] **Phase 4:** Landing page
- [ ] **Phase 5:** Dashboard
- [ ] **Phase 6:** Phishing URL detection interface
- [ ] **Phase 7:** Online scam detection interface
- [ ] **Phase 8:** Fake job and internship detection interface
- [ ] **Phase 9:** Scan history and scan details
- [ ] **Phase 10:** Reports and analytics
- [ ] **Phase 11:** Settings and authentication interfaces
- [ ] **Phase 12:** API integration preparation
- [ ] **Phase 13:** Responsive design and accessibility audit
- [ ] **Phase 14:** Final testing and documentation

---

## Known Issues & Environment Notes

- `npm install` shows standard npm deprecation notices for `recharts@2.15.4` (v3 migration available later if needed) and `eslint@9.39.5`. Neither affects React 18 builds or local development.
- Remaining directories (`components/`, `layouts/`, `pages/`, `services/`, `hooks/`, `context/`, `utils/`) will be created as real modules are authored in Phases 2–12 to avoid empty boilerplate files.
