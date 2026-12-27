import type { ComponentProps } from 'react';

import logoUrl from '../assets/logo.svg';
import { cn } from '../lib/cn';

export type LogoProps = Omit<ComponentProps<'img'>, 'src' | 'alt'>;

export function Logo({ className, ...props }: LogoProps) {
  return <img src={logoUrl} alt="TOMO" className={cn('h-[34px]', className)} {...props} />;
}
