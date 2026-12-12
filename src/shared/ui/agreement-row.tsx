import { useId } from 'react';

import { cn } from '../lib/cn';
import { Checkbox } from './checkbox';

export type AgreementRowProps = {
  kind?: 'all' | 'item';
  label: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  // 항목의 "보기". 문서를 여는 것만으로 동의 처리하지 않는다.
  onView?: () => void;
};

export function AgreementRow({
  kind = 'item',
  label,
  checked,
  onCheckedChange,
  onView,
}: AgreementRowProps) {
  const id = useId();

  return (
    <div className="flex items-center gap-12 py-8">
      <Checkbox
        id={id}
        checked={checked}
        onCheckedChange={(value) => onCheckedChange(value === true)}
      />
      <label
        htmlFor={id}
        className={cn(
          'min-w-0 flex-1 cursor-pointer text-text-primary',
          kind === 'all' ? 'text-body-bold' : 'text-label',
        )}
      >
        {label}
      </label>
      {kind === 'item' && onView && (
        <button
          type="button"
          onClick={onView}
          aria-label={`${label} 보기`}
          className="cursor-pointer text-label whitespace-nowrap text-text-secondary underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus"
        >
          보기
        </button>
      )}
    </div>
  );
}
