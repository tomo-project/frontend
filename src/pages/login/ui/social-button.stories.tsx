import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent } from 'storybook/test';

import { SocialButton } from './social-button';

const meta = {
  title: 'pages/login/SocialButton',
  component: SocialButton,
  args: { provider: 'kakao', loading: false, onClick: fn() },
  argTypes: { provider: { control: 'inline-radio', options: ['kakao', 'google'] } },
  decorators: [
    (Story) => (
      <div className="w-[400px]">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SocialButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Kakao: Story = {};

export const Google: Story = { args: { provider: 'google' } };

export const Loading: Story = {
  args: { loading: true },
  play: async ({ canvas, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: '카카오 로그인' }));
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};
