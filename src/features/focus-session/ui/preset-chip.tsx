import type { ComponentProps } from 'react';

import { cn } from '@/shared/lib';

export type PresetChipProps = ComponentProps<'button'> & {
  selected?: boolean;
};

export function PresetChip({ selected = false, className, ...props }: PresetChipProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={cn(
        'inline-flex h-control w-[88px] shrink-0 cursor-pointer items-center justify-center rounded-full bg-bg-soft text-label-bold transition-shadow',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus',
        selected
          ? 'text-accent-tomato shadow-inset'
          : 'text-text-secondary shadow-raised-sm hover:shadow-raised-md',
        className,
      )}
      {...props}
    />
  );
}
