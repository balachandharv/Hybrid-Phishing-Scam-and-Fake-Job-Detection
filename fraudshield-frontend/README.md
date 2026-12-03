# FraudShield Frontend

**Hybrid Phishing, Scam and Fake Job Detection with Explainable AI**  
*Detect the Threat. Understand the Risk. Stay Protected.*

## Tech Stack

- **UI Framework:** React 18 + Vite
- **Language:** JavaScript (ES2022+)
- **Styling:** Tailwind CSS v3.4 + CSS Design Tokens
- **Routing:** React Router DOM v6
- **HTTP Client:** Axios (configured for Spring Boot gateway at `http://localhost:8080/api`)
- **Icons & Visualization:** Lucide React, Recharts

## Getting Started

1. **Install dependencies**

   ```bash
   cd fraudshield-frontend
   npm install
   ```

2. **Create environment configuration (optional)**

   Copy `.env.example` to `.env` to override default local API configuration:

   ```bash
   cp .env.example .env
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

   Open the local URL printed by Vite (default: `http://localhost:5173`).

4. **Check code quality & production build**

   ```bash
   npm run lint
   npm run build
   ```

## Planned Integration Architecture

- The React frontend communicates **only** with the Spring Boot backend (`http://localhost:8080/api`).
- Spring Boot handles MySQL 8 storage and communicates internally with the Python FastAPI ML/SHAP service (`http://localhost:8000`).
- Until the backend is connected, frontend screens use clearly labeled demo data and mock authentication.
