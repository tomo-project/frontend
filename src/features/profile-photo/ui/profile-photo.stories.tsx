import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent } from 'storybook/test';

import { ProfilePhoto } from './profile-photo';

const meta = {
  title: 'Features/ProfilePhoto/ProfilePhoto',
  component: ProfilePhoto,
  args: {
    nickname: '토모',
    src: null,
    uploading: false,
    onSelect: fn(),
    onRemove: fn(),
  },
} satisfies Meta<typeof ProfilePhoto>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const RejectsGif: Story = {
  play: async ({ canvas, canvasElement, args }) => {
    const input = canvasElement.querySelector<HTMLInputElement>('input[type=file]')!;
    await userEvent.upload(input, new File(['gif'], 'a.gif', { type: 'image/gif' }), {
      applyAccept: false,
    });
    await expect(await canvas.findByRole('alert')).toHaveTextContent(
      '지원하지 않는 파일 형식이에요. JPG·PNG·WebP만 올릴 수 있어요.',
    );
    await expect(args.onSelect).not.toHaveBeenCalled();
  },
};

export const UploadFailed: Story = { args: { error: 'IMAGE_UPLOAD_FAILED' } };
