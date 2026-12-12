import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';

import { cn } from '../lib/cn';

export type HeatmapLevel = 0 | 1 | 2 | 3 | 4;

const heatmapCellVariants = cva('inline-block shrink-0 rounded-[3px]', {
  variants: {
    level: {
      0: 'bg-heatmap-0',
      1: 'bg-heatmap-1',
      2: 'bg-heatmap-2',
      3: 'bg-heatmap-3',
      4: 'bg-heatmap-4',
    },
    size: {
      sm: 'size-[14px]',
      md: 'size-[18px]',
    },
  },
  defaultVariants: {
    size: 'sm',
  },
});

export type HeatmapCellProps = Omit<ComponentProps<'span'>, 'children'> &
  Omit<VariantProps<typeof heatmapCellVariants>, 'level'> & {
    level: HeatmapLevel;
  };

// 색만으로 뜻을 전하지 않도록 의미가 있는 곳에서는 aria-label이나 옆 글자로 값을 함께 준다.
export function HeatmapCell({ level, size, className, ...props }: HeatmapCellProps) {
  return (
    <span
      data-level={level}
      className={cn(heatmapCellVariants({ level, size }), className)}
      {...props}
    />
  );
}
