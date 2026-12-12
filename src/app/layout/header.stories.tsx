import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, screen, userEvent } from 'storybook/test';

import { NotificationItem } from '@/entities/notification';

import { Header } from './header';

const meta = {
  title: 'App/Layout/Header',
  component: Header,
  args: {
    homeHref: '#',
    menus: [
      { label: '홈', href: '#home', active: true },
      { label: 'To-do', href: '#todo', active: false },
    ],
    nickname: '토모',
    account: 'Google · tomo@example.com',
    hasUnread: true,
    notifications: (
      <NotificationItem
        type="todo"
        state="unread"
        message="디자인 컨셉 정리 예정 시간이에요."
        time="25분 전"
      />
    ),
    onReadAll: fn(),
    onViewAll: fn(),
    onProfile: fn(),
    onNotificationSettings: fn(),
    onLogout: fn(),
  },
  argTypes: { notifications: { control: false } },
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const KeyboardMenus: Story = {
  play: async ({ canvas, args }) => {
    await userEvent.tab();
    await expect(canvas.getByRole('link', { name: '본문 바로가기' })).toHaveFocus();

    canvas.getByRole('button', { name: '알림' }).focus();
    await userEvent.keyboard('{Enter}');
    await expect(await screen.findByRole('dialog')).toBeVisible();
    await userEvent.keyboard('{Escape}');
    await expect(canvas.getByRole('button', { name: '알림' })).toHaveFocus();

    canvas.getByRole('button', { name: /토모/ }).focus();
    await userEvent.keyboard('{Enter}');
    await userEvent.click(await screen.findByRole('menuitem', { name: '로그아웃' }));
    await expect(args.onLogout).toHaveBeenCalledOnce();
  },
};
