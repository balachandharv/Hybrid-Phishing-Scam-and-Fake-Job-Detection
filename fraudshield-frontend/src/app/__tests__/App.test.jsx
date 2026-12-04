import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from '../App.jsx';
import { createTestRouter } from '../routes.jsx';

describe('App Phase 1 foundation routing', () => {
  it('renders demo mode notice, skip link, and Phase 1 foundation heading', async () => {
    const router = createTestRouter(['/']);
    render(<App router={router} />);

    expect(await screen.findByRole('heading', { level: 1 })).toHaveTextContent(
      'FraudShield Hybrid Fraud Detection Frontend'
    );
    expect(screen.getByText('Demo mode')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /skip to main content/i })).toBeInTheDocument();
  });

  it('renders 403 forbidden page and 404 fallback page cleanly', async () => {
    const forbiddenRouter = createTestRouter(['/403']);
    const { unmount } = render(<App router={forbiddenRouter} />);
    expect(await screen.findByText(/403 • Access Restricted/i)).toBeInTheDocument();
    unmount();

    const notFoundRouter = createTestRouter(['/does-not-exist']);
    render(<App router={notFoundRouter} />);
    expect(await screen.findByText(/404 • Not Found/i)).toBeInTheDocument();
  });
});
