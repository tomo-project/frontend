import { RouterProvider } from 'react-router';

import { AlertToaster } from '@/entities/notification';
import { Toaster } from '@/shared/ui';

import { router } from './router';

export function App() {
  return (
    <>
      <RouterProvider router={router} />
      <Toaster />
      <AlertToaster />
    </>
  );
}
