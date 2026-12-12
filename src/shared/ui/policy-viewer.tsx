import type { ReactNode } from 'react';

import { Button } from './button';
import {
  Dialog,
  DialogActions,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './dialog';

export type PolicyViewerProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  meta: string;
  content: ReactNode;
};

export function PolicyViewer({ open, onOpenChange, title, meta, content }: PolicyViewerProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[520px]">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{meta}</DialogDescription>
        </DialogHeader>
        <div className="h-[240px] overflow-y-auto rounded-lg bg-bg-soft p-20 text-body text-text-primary">
          {content}
        </div>
        <p className="text-label text-text-secondary">
          보기만으로는 동의되지 않아요. 체크박스를 직접 선택해 주세요.
        </p>
        <DialogActions>
          <DialogClose asChild>
            <Button variant="primary">확인</Button>
          </DialogClose>
        </DialogActions>
      </DialogContent>
    </Dialog>
  );
}
