import type { ComponentProps } from 'react';

import { cn } from '../lib/cn';

export type FooterProps = ComponentProps<'footer'> & {
  termsHref: string;
  privacyHref: string;
};

export function Footer({ termsHref, privacyHref, className, ...props }: FooterProps) {
  return (
    <footer
      className={cn('h-[72px] border-t border-border-subtle bg-bg-page text-caption', className)}
      {...props}
    >
      <div className="mx-auto flex h-full max-w-content items-center gap-16">
        <p className="flex-1 text-text-muted">© 2026 TOMO. All rights reserved.</p>
        <nav aria-label="정책" className="flex gap-16 whitespace-nowrap">
          <a href={termsHref} className="text-text-secondary">
            이용약관
          </a>
          <a href={privacyHref} className="text-caption-bold text-text-primary">
            개인정보 처리방침
          </a>
        </nav>
      </div>
    </footer>
  );
}
