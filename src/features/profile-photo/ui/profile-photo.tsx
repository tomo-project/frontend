import { type ChangeEvent, useRef, useState } from 'react';

import { Avatar, Button } from '@/shared/ui';

import { IMAGE_ERROR_MESSAGE, type ImageErrorCode, validateImage } from '../model/validate-image';

export type ProfilePhotoProps = {
  nickname: string;
  src?: string | null;
  uploading?: boolean;
  error?: ImageErrorCode;
  onSelect: (file: File) => void;
  onRemove: () => void;
};

export function ProfilePhoto({
  nickname,
  src,
  uploading = false,
  error,
  onSelect,
  onRemove,
}: ProfilePhotoProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const latestFile = useRef<File | null>(null);
  const [checkError, setCheckError] = useState<ImageErrorCode | null>(null);
  const errorCode = checkError ?? error;

  const handleChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    // 같은 파일을 다시 골라도 change가 발생하게 비운다.
    event.target.value = '';
    if (!file) return;
    latestFile.current = file;
    const code = await validateImage(file);
    if (latestFile.current !== file) return;
    setCheckError(code);
    if (!code) onSelect(file);
  };

  return (
    <div className="flex items-center gap-24">
      <Avatar size="lg" name={nickname} src={src} />
      <div className="flex flex-col gap-8">
        <div className="flex gap-8">
          <Button icon="camera" disabled={uploading} onClick={() => inputRef.current?.click()}>
            사진 선택
          </Button>
          {src && (
            <Button variant="ghost" disabled={uploading} onClick={onRemove}>
              사진 삭제
            </Button>
          )}
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          hidden
          onChange={handleChange}
        />
        {errorCode ? (
          <p role="alert" className="text-caption text-text-danger">
            {IMAGE_ERROR_MESSAGE[errorCode]}
          </p>
        ) : (
          <p className="text-caption text-text-muted">
            JPG·PNG·WebP · 최대 5MB · 가로·세로 4,096px 이하
          </p>
        )}
      </div>
    </div>
  );
}
