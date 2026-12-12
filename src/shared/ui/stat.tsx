import type { ComponentProps, ReactNode } from 'react';

import { cn } from '../lib/cn';

export type StatProps = Omit<ComponentProps<'div'>, 'children'> & {
  label: ReactNode;
  // null이면 값이 없다는 뜻으로 '–'를 보여 준다.
  value: ReactNode | null;
  caption?: ReactNode;
  // 0~100. 목표 달성률처럼 비율이 있는 지표에서만 쓴다.
  progress?: number;
};

// 핵심 지표(REQ-007). 너비는 호출부에서 정한다.
export function Stat({ label, value, caption, progress, className, ...props }: StatProps) {
  return (
    <div className={cn('flex flex-col items-start gap-8', className)} {...props}>
      <p className="text-label text-text-secondary">{label}</p>
      <p className="text-heading-1 whitespace-nowrap text-text-primary">{value ?? '–'}</p>
      {progress !== undefined && (
        <div
          role="progressbar"
          aria-label={typeof label === 'string' ? label : undefined}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
          className="h-8 w-full overflow-hidden rounded-full bg-bg-well"
        >
          <div
            className="h-full rounded-[4px] bg-accent-tomato"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
      {caption && <p className="text-caption text-text-muted">{caption}</p>}
    </div>
  );
}
