import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import { NavItem } from './nav-item';

const meta = {
  title: 'Components/NavItem',
  component: NavItem,
  args: { href: '#', children: '홈', active: false },
  parameters: {
    docs: {
      description: {
        component:
          '헤더 메뉴 항목. 현재 페이지는 `active`로 표시하고 `aria-current="page"`가 붙는다.',
      },
    },
  },
} satisfies Meta<typeof NavItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const States: Story = {
  render: () => (
    <nav className="flex gap-4">
      <NavItem href="#" active>
        홈
      </NavItem>
      <NavItem href="#">To-do</NavItem>
    </nav>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: '홈' })).toHaveAttribute('aria-current', 'page');
    await expect(canvas.getByRole('link', { name: 'To-do' })).not.toHaveAttribute('aria-current');
  },
};
