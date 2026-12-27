import type { ComponentProps } from 'react';

import { cn } from '../lib/cn';

export type NavItemProps = ComponentProps<'a'> & {
  active?: boolean;
};

export function NavItem({ active = false, className, ...props }: NavItemProps) {
  return (
    <a
      aria-current={active ? 'page' : undefined}
      className={cn(
        'inline-flex items-center justify-center rounded-full px-16 py-8 text-label whitespace-nowrap text-text-secondary',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus',
        'aria-[current=page]:bg-accent-tomato-soft aria-[current=page]:text-label-bold aria-[current=page]:text-accent-tomato',
        className,
      )}
      {...props}
    />
  );
}
