import { createBrowserRouter } from 'react-router';

import { ErrorPage, NotFoundPage } from '@/pages/status';

import { RootLayout } from './layout/root-layout';

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        errorElement: <ErrorPage />,
        children: [{ path: '*', element: <NotFoundPage /> }],
      },
    ],
  },
]);
