export type ImageErrorCode =
  | 'INVALID_IMAGE_FILE'
  | 'IMAGE_FILE_TOO_LARGE'
  | 'UNSUPPORTED_IMAGE_FORMAT'
  | 'IMAGE_UPLOAD_FAILED';

export const IMAGE_ERROR_MESSAGE: Record<ImageErrorCode, string> = {
  UNSUPPORTED_IMAGE_FORMAT: '지원하지 않는 파일 형식이에요. JPG·PNG·WebP만 올릴 수 있어요.',
  IMAGE_FILE_TOO_LARGE: '5MB, 가로·세로 4,096px 이하 이미지만 올릴 수 있어요.',
  INVALID_IMAGE_FILE: '이미지를 읽을 수 없어요.',
  IMAGE_UPLOAD_FAILED: '사진을 올리지 못했어요.',
};

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_BYTES = 5 * 1024 * 1024;
const MAX_SIDE = 4096;

async function isAnimated(file: File) {
  const bytes = new Uint8Array(await file.arrayBuffer());
  const text = new TextDecoder('latin1').decode(bytes);
  if (file.type === 'image/webp') return text.slice(12, 16) === 'VP8X' && (bytes[20] & 0x02) !== 0;
  if (file.type === 'image/png') {
    const actl = text.indexOf('acTL');
    return actl !== -1 && actl < text.indexOf('IDAT');
  }
  return false;
}

export async function validateImage(file: File): Promise<ImageErrorCode | null> {
  if (!ALLOWED_TYPES.includes(file.type)) return 'UNSUPPORTED_IMAGE_FORMAT';
  if (file.size > MAX_BYTES) return 'IMAGE_FILE_TOO_LARGE';
  if (await isAnimated(file)) return 'UNSUPPORTED_IMAGE_FORMAT';

  try {
    const bitmap = await createImageBitmap(file);
    const { width, height } = bitmap;
    bitmap.close();
    return width > MAX_SIDE || height > MAX_SIDE ? 'IMAGE_FILE_TOO_LARGE' : null;
  } catch {
    return 'INVALID_IMAGE_FILE';
  }
}
