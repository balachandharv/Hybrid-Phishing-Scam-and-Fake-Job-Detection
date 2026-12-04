import { CheckCircle2, Cpu, Layers, Server, ShieldAlert } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { getApiMode } from '../services/index.js';

const FOUNDATION_ITEMS = [
  'CSS design tokens & Tailwind theme mapping configured',
  'Local @fontsource/inter bundled with zero runtime CDN fonts',
  'Centralized Axios HTTP client with 15s timeout & 401 refresh hook',
  'Mock and live service adapters aligned via JSDoc contracts',
  'createBrowserRouter with lazy loading and focus-on-route-change',
  'Vitest + React Testing Library setup ready for automated checks',
];

const SYSTEM_TIERS = [
  {
    title: 'Browser Client (React + Vite)',
    detail: 'Active • Phase 1 Foundation',
    description:
      'Collects user inputs safely, masks accidental sensitive patterns, and displays explainable outputs.',
    icon: Layers,
    color: 'text-accent',
  },
  {
    title: 'Spring Boot API Gateway',
    detail: `Planned • ${import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api'}`,
    description:
      'Handles auth, MySQL persistence, scan history, community reporting, and admin controls.',
    icon: Server,
    color: 'text-accentSecondary',
  },
  {
    title: 'FastAPI ML + XAI Service',
    detail: 'Planned • Internal Behind Spring Boot',
    description:
      'Runs URL, text, rule engine, fusion layer, and SHAP/LIME attributions. Never called directly by React.',
    icon: Cpu,
    color: 'text-success',
  },
];

export default function PhaseFoundationPage() {
  useDocumentTitle('Foundation');
  const apiMode = getApiMode();

  return (
    <div className="space-y-8">
      <section className="rounded-lg border border-border bg-card p-6 sm:p-8 shadow-fs-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-accent">
            Phase 1 • Architecture &amp; Tooling Ready
          </span>
          <span className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-mono text-muted">
            mode: {apiMode}
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-text">
          FraudShield Hybrid Fraud Detection Frontend
        </h1>
        <p className="mt-3 text-sm sm:text-base text-muted max-w-3xl leading-relaxed">
          The foundation layer is configured for the complete FraudShield application. UI primitives
          and the component gallery follow in Phase 2, followed by the full dashboard, scanners,
          history, model transparency, and reporting modules.
        </p>

        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {FOUNDATION_ITEMS.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 rounded-md border border-border bg-surface px-4 py-3 text-sm text-text"
            >
              <CheckCircle2 className="w-4 h-4 text-success mt-0.5 shrink-0" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="tiers-heading" className="space-y-4">
        <h2 id="tiers-heading" className="text-lg font-semibold text-text">
          System Boundaries
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {SYSTEM_TIERS.map((tier) => {
            const Icon = tier.icon;
            return (
              <article
                key={tier.title}
                className="rounded-lg border border-border bg-card p-5 flex flex-col gap-2.5"
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`w-5 h-5 ${tier.color} shrink-0`} aria-hidden="true" />
                  <h3 className="text-sm font-semibold text-text">{tier.title}</h3>
                </div>
                <p className="text-xs font-mono text-accent break-all">{tier.detail}</p>
                <p className="text-sm text-muted leading-relaxed">{tier.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section
        aria-label="Safety reminder"
        className="rounded-lg border border-border bg-surface px-4 py-3 flex items-start gap-3 text-xs text-muted"
      >
        <ShieldAlert className="w-4 h-4 text-warning mt-0.5 shrink-0" aria-hidden="true" />
        <p>
          FraudShield provides decision support, not proof. Never paste passwords, OTPs, or card
          numbers into any diagnostic tool.
        </p>
      </section>
    </div>
  );
}
