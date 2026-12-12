import { Outlet } from 'react-router';

import { Footer } from '@/shared/ui';

import { HeaderGuest } from './header-guest';

export function RootLayout() {
  return (
    <>
      <HeaderGuest homeHref="/" />
      <main id="main" className="flex flex-1 flex-col">
        <Outlet />
      </main>
      <Footer termsHref="#" privacyHref="#" />
    </>
  );
}
