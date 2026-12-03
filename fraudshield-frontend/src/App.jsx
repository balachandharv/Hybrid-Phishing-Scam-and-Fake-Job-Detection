import { ShieldCheck, CheckCircle2, Layers, Server, Cpu } from 'lucide-react';

const PHASE_CHECKLIST = [
  'Vite + React 18 development environment initialized',
  'Tailwind CSS v3.4 configured with FraudShield dark palette',
  'React Router DOM enabled for upcoming multi-page navigation',
  'Axios, Lucide React, and Recharts installed for Phase 2–12 modules',
];

const ARCHITECTURE_TIERS = [
  {
    title: 'Frontend Client (Active — Phase 1)',
    endpoint: 'React + Vite + Tailwind CSS',
    description:
      'User interface, validation, explainable result visualization, and prototype demo workflow.',
    icon: Layers,
    accent: 'text-[#22D3EE]',
  },
  {
    title: 'Backend API Gateway (Planned)',
    endpoint: 'Spring Boot • http://localhost:8080/api',
    description:
      'Handles authentication, persistence (MySQL 8), scan orchestration, and audit history.',
    icon: Server,
    accent: 'text-[#3B82F6]',
  },
  {
    title: 'Explainable AI Service (Planned)',
    endpoint: 'Python FastAPI • Internal Only',
    description:
      'Runs TF-IDF, Logistic Regression, Random Forest, and SHAP feature attributions via Spring Boot.',
    icon: Cpu,
    accent: 'text-[#22C55E]',
  },
];

function App() {
  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

  return (
    <div className="min-h-screen bg-[#0B1120] text-[#F8FAFC] flex flex-col">
      <header className="border-b border-[#263449] bg-[#111B2E]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-[#162238] border border-[#263449] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-[#22D3EE]" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-base font-semibold tracking-tight text-[#F8FAFC] truncate">
                FraudShield
              </p>
              <p className="text-xs text-[#94A3B8] truncate">
                Detect the Threat. Understand the Risk. Stay Protected.
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#263449] bg-[#162238] px-3 py-1 text-xs font-medium text-[#22D3EE] shrink-0">
            Phase 1 Ready
          </span>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
        <section
          aria-labelledby="phase-title"
          className="rounded-xl border border-[#263449] bg-[#162238] p-6 sm:p-8"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-[#22D3EE] mb-2">
            Initialization Verified
          </p>
          <h1 id="phase-title" className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F8FAFC]">
            Hybrid Phishing, Scam &amp; Fake Job Detection Platform
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#94A3B8] max-w-3xl leading-relaxed">
            The Phase 1 frontend foundation is running. Next phases will introduce the full
            design system, sidebar application shell, landing page, dashboard, interactive threat
            scanners, and Explainable AI interfaces.
          </p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {PHASE_CHECKLIST.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 rounded-lg border border-[#263449] bg-[#111B2E] px-4 py-3 text-sm text-[#F8FAFC]"
              >
                <CheckCircle2
                  className="w-4 h-4 text-[#22C55E] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="architecture-title" className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <h2 id="architecture-title" className="text-lg font-semibold text-[#F8FAFC]">
              Planned System Integration Boundaries
            </h2>
            <p className="text-xs text-[#94A3B8]">
              Configured API Base URL:{' '}
              <code className="rounded bg-[#111B2E] border border-[#263449] px-2 py-0.5 text-[#22D3EE]">
                {apiBaseUrl}
              </code>
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {ARCHITECTURE_TIERS.map((tier) => {
              const Icon = tier.icon;
              return (
                <article
                  key={tier.title}
                  className="rounded-xl border border-[#263449] bg-[#162238] p-5 flex flex-col gap-3"
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-5 h-5 ${tier.accent} shrink-0`} aria-hidden="true" />
                    <h3 className="text-sm font-semibold text-[#F8FAFC]">{tier.title}</h3>
                  </div>
                  <p className="text-xs font-medium text-[#22D3EE]">{tier.endpoint}</p>
                  <p className="text-sm text-[#94A3B8] leading-relaxed">{tier.description}</p>
                </article>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="border-t border-[#263449] bg-[#111B2E] py-4">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#94A3B8]">
          <span>FraudShield Frontend Prototype • Phase 1 Foundation</span>
          <span>Mock/demo mode active until Spring Boot integration</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
