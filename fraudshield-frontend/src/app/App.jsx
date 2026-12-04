import { useMemo } from 'react';
import { RouterProvider } from 'react-router-dom';
import AppProviders from './providers.jsx';
import { createAppRouter } from './routes.jsx';

export function App({ router: customRouter }) {
  const router = useMemo(() => customRouter || createAppRouter(), [customRouter]);

  return (
    <AppProviders>
      <RouterProvider router={router} future={{ v7_startTransition: true }} />
    </AppProviders>
  );
}

export default App;
