import { Link, isRouteErrorResponse, useRouteError } from 'react-router-dom';
import { AlertTriangle } from 'lucide-react';
import { ROUTES } from '../constants/routes.js';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';

export function ForbiddenPage() {
  useDocumentTitle('Access Denied');
  return (
    <section className="rounded-lg border border-border bg-card p-6 sm:p-8 max-w-xl mx-auto space-y-4">
      <div className="inline-flex items-center gap-2 text-warning text-sm font-semibold">
        <AlertTriangle className="w-5 h-5" aria-hidden="true" />
        <span>403 • Access Restricted</span>
      </div>
      <h1 className="text-2xl font-bold text-text">
        You do not have permission to view this page.
      </h1>
      <p className="text-sm text-muted">
        Administrative routes require an authorized role when Role Guards are connected in Phase 3.
      </p>
      <Link
        to={ROUTES.LANDING}
        className="inline-flex items-center justify-center rounded-sm bg-accent px-4 py-2.5 text-sm font-semibold text-[#0B1120] hover:bg-accentHover transition-colors duration-fast"
      >
        Return to Foundation
      </Link>
    </section>
  );
}

export function NotFoundPage() {
  useDocumentTitle('Page Not Found');
  return (
    <section className="rounded-lg border border-border bg-card p-6 sm:p-8 max-w-xl mx-auto space-y-4">
      <p className="text-xs font-semibold uppercase tracking-wider text-accent">404 • Not Found</p>
      <h1 className="text-2xl font-bold text-text">The requested route does not exist yet.</h1>
      <p className="text-sm text-muted">
        Feature pages are added sequentially by phase. Use the navigation link below to return.
      </p>
      <Link
        to={ROUTES.LANDING}
        className="inline-flex items-center justify-center rounded-sm bg-accent px-4 py-2.5 text-sm font-semibold text-[#0B1120] hover:bg-accentHover transition-colors duration-fast"
      >
        Back to Home
      </Link>
    </section>
  );
}

export function RootErrorBoundary() {
  const error = useRouteError();
  const message = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : error?.message || 'Unexpected rendering error.';

  return (
    <div className="min-h-screen bg-bg text-text flex items-center justify-center p-4">
      <section
        role="alert"
        className="rounded-lg border border-danger/40 bg-card p-6 max-w-lg w-full space-y-3"
      >
        <h1 className="text-lg font-bold text-danger">Something went wrong</h1>
        <p className="text-sm text-muted">{message}</p>
        <Link
          to={ROUTES.LANDING}
          className="inline-flex rounded-sm border border-border bg-surface px-4 py-2 text-xs font-medium text-text hover:text-accent"
        >
          Reload Home Route
        </Link>
      </section>
    </div>
  );
}
