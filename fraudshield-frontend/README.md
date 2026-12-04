# FraudShield Frontend

**Hybrid Phishing, Scam and Fake Job Detection with Explainable AI**  
*Detect the Threat. Understand the Risk. Stay Protected.*

## What It Is

FraudShield helps students, fresh graduates, and general users inspect suspicious URLs, scam messages (SMS, WhatsApp, email), and fraudulent job/internship offers with transparent rule-based and model-based explanations.

## Tech Stack

- **Core:** React 18, Vite 6, JavaScript (ES modules)
- **Routing:** React Router DOM (`createBrowserRouter` + lazy route chunks)
- **Styling:** Tailwind CSS v3.4 + CSS design tokens (`src/styles/variables.css`) + local `@fontsource/inter`
- **HTTP & Icons & Charts:** Axios, Lucide React, Recharts, `clsx`
- **Testing & Quality:** Vitest, React Testing Library, `@testing-library/jest-dom`, `@testing-library/user-event`, jsdom, ESLint, Prettier

## Setup & Scripts

```bash
cd fraudshield-frontend
npm install
npm run dev
```

Available scripts:

| Command | Purpose |
| :--- | :--- |
| `npm run dev` | Start Vite dev server on `http://localhost:5173` |
| `npm run test` | Run Vitest unit & contract test suite |
| `npm run lint` | Run ESLint across `src/` |
| `npm run build` | Build production bundle into `dist/` |
| `npm run format:check` | Check formatting with Prettier |

## Environment Variables (`.env.example`)

- `VITE_API_MODE`: `mock` (labeled demo fixtures) or `live` (Spring Boot backend)
- `VITE_API_BASE_URL`: Spring Boot gateway URL (default `http://localhost:8080/api`)
- `VITE_APP_VERSION`: Application version label

## Documentation Index

- [ARCHITECTURE.md](./ARCHITECTURE.md) — Folder layout, data flow, security controls, CSP
- [API_CONTRACT.md](./API_CONTRACT.md) — Planned Spring Boot endpoints and JSON shapes
- [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) — Color tokens, typography, radii, accessibility rules
- [TESTING.md](./TESTING.md) — Automated commands and manual verification checklists
- [../DEVELOPMENT_PROGRESS.md](../DEVELOPMENT_PROGRESS.md) — Phase-by-phase build tracker
