import { lazy } from 'react';
import { createBrowserRouter, createMemoryRouter } from 'react-router-dom';
import { ForbiddenPage, NotFoundPage, RootErrorBoundary } from './ErrorPages.jsx';
import FoundationLayout from './FoundationLayout.jsx';

const PhaseFoundationPage = lazy(() => import('./PhaseFoundationPage.jsx'));

export const routeConfig = [
  {
    path: '/',
    element: <FoundationLayout />,
    errorElement: <RootErrorBoundary />,
    children: [
      {
        index: true,
        element: <PhaseFoundationPage />,
      },
      {
        path: '403',
        element: <ForbiddenPage />,
      },
      {
        path: '*',
        element: <NotFoundPage />,
      },
    ],
  },
];

export function createAppRouter() {
  return createBrowserRouter(routeConfig, {
    future: {
      v7_relativeSplatPath: true,
    },
  });
}

export function createTestRouter(initialEntries = ['/']) {
  return createMemoryRouter(routeConfig, {
    initialEntries,
    future: {
      v7_relativeSplatPath: true,
    },
  });
}
