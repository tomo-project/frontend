import type { ComponentProps } from 'react';

import { cn } from '../lib/cn';

export type StatusBlockProps = Omit<ComponentProps<'div'>, 'title'> & {
  code: string;
  title: string;
  description: string;
};

export function StatusBlock({ code, title, description, className, ...props }: StatusBlockProps) {
  return (
    <div className={cn('flex flex-col items-center gap-16 text-center', className)} {...props}>
      <div className="mb-24 flex size-[160px] items-center justify-center rounded-full bg-bg-soft text-display text-accent-tomato shadow-raised-lg">
        {code}
      </div>
      <h1 className="text-heading-1 whitespace-nowrap text-text-primary">{title}</h1>
      <p className="text-body text-text-secondary">{description}</p>
    </div>
  );
}
