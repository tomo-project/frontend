import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent } from 'storybook/test';

import { FloatingTimer } from './floating-timer';

const meta = {
  title: 'Features/FocusSession/FloatingTimer',
  component: FloatingTimer,
  args: {
    state: 'focus',
    remainingSeconds: 18 * 60 + 42,
    currentCycle: 1,
    totalCycles: 4,
    todoTitle: '디자인 컨셉 정리',
    onClick: fn(),
  },
  decorators: [
    (Story) => (
      <div className="flex justify-center p-40">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof FloatingTimer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Focus: Story = {
  play: async ({ canvas, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: /18:42/ }));
    await expect(args.onClick).toHaveBeenCalled();
  },
};

export const Break: Story = { args: { state: 'break', remainingSeconds: 4 * 60 + 12 } };

export const Paused: Story = { args: { state: 'paused' } };

export const WithoutTodo: Story = { args: { todoTitle: undefined } };
