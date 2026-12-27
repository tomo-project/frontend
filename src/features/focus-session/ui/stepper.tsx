import type { KeyboardEvent } from 'react';

import { IconButton } from '@/shared/ui';

export type StepperProps = {
  label: string;
  unit: string;
  value: number;
  min: number;
  max: number;
  onValueChange: (value: number) => void;
};

export function Stepper({ label, unit, value, min, max, onValueChange }: StepperProps) {
  const change = (next: number) => {
    if (next >= min && next <= max) onValueChange(next);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = { ArrowUp: 1, ArrowDown: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    change(value + step);
  };

  return (
    <div className="inline-flex shrink-0 items-center gap-12 rounded-full bg-bg-soft px-8 py-[6px] shadow-inset">
      <IconButton
        variant="soft"
        icon="minus"
        aria-label={`${label} 줄이기`}
        disabled={value <= min}
        onClick={() => change(value - 1)}
      />
      <div
        role="spinbutton"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
        aria-valuetext={`${value}${unit}`}
        className="flex w-48 flex-col items-center rounded-sm whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus"
        onKeyDown={handleKeyDown}
      >
        <span className="text-caption text-text-secondary">{label}</span>
        <span className="text-body-bold text-text-primary">{`${value}${unit}`}</span>
      </div>
      <IconButton
        variant="soft"
        icon="plus"
        aria-label={`${label} 늘리기`}
        disabled={value >= max}
        onClick={() => change(value + 1)}
      />
    </div>
  );
}
