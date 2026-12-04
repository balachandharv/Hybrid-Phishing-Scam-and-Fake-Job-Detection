import { Suspense, useEffect, useRef } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { ROUTES } from '../constants/routes.js';
import { getApiMode, isMockMode } from '../services/index.js';

function RouteLoadingFallback() {
  return (
    <div
      className="min-h-[40vh] flex items-center justify-center p-6 text-sm text-muted"
      role="status"
      aria-live="polite"
    >
      Loading view...
    </div>
  );
}

export default function FoundationLayout() {
  const location = useLocation();
  const mainContainerRef = useRef(null);
  const demoMode = isMockMode();
  const apiMode = getApiMode();

  useEffect(() => {
    const heading = document.querySelector('main h1');
    if (heading) {
      heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
    } else if (mainContainerRef.current) {
      mainContainerRef.current.focus({ preventScroll: true });
    }
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-bg text-text flex flex-col">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {demoMode && (
        <div
          role="region"
          aria-label="Demo mode notice"
          className="no-print border-b border-border bg-card px-4 py-2 text-center text-xs text-text"
        >
          <span className="inline-flex flex-wrap items-center justify-center gap-2 font-medium">
            <span className="inline-block rounded-sm border border-warning/40 bg-warning/15 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-warning">
              Demo mode
            </span>
            <span>
              Running with mock data fixtures (`VITE_API_MODE={apiMode}`). No live ML or backend
              analysis is active.
            </span>
          </span>
        </div>
      )}

      <header className="no-print border-b border-border bg-surface">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <Link to={ROUTES.LANDING} className="flex items-center gap-3 min-w-0 rounded-sm">
            <div className="w-10 h-10 rounded-md bg-card border border-border flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-accent" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-base font-semibold tracking-tight text-text truncate">
                FraudShield
              </p>
              <p className="text-xs text-muted truncate">
                Detect the Threat. Understand the Risk. Stay Protected.
              </p>
            </div>
          </Link>

          <nav
            aria-label="Primary foundation navigation"
            className="flex items-center gap-3 text-xs"
          >
            <Link
              to={ROUTES.LANDING}
              className="rounded-sm px-3 py-2 text-text hover:text-accent transition-colors duration-fast"
            >
              Foundation
            </Link>
            <Link
              to={ROUTES.FORBIDDEN}
              className="rounded-sm px-3 py-2 text-muted hover:text-accent transition-colors duration-fast"
            >
              403 Check
            </Link>
            <span className="rounded-full border border-border bg-card px-3 py-1 font-medium text-accent">
              v{import.meta.env.VITE_APP_VERSION || '0.2.0'}
            </span>
          </nav>
        </div>
      </header>

      <main
        id="main-content"
        ref={mainContainerRef}
        tabIndex={-1}
        className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 outline-none"
      >
        <Suspense fallback={<RouteLoadingFallback />}>
          <Outlet />
        </Suspense>
      </main>

      <footer className="no-print border-t border-border bg-surface py-4">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted">
          <span>FraudShield Frontend • Phase 1 Foundation</span>
          <span>Browser communicates with Spring Boot API gateway only</span>
        </div>
      </footer>
    </div>
  );
}
