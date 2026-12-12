import { createBrowserRouter } from 'react-router';

import { ErrorPage, NotFoundPage } from '@/pages/status';

import { RootLayout } from './layout/root-layout';

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        errorElement: <ErrorPage />,
        children: [{ path: '*', element: <NotFoundPage /> }],
      },
    ],
  },
]);
