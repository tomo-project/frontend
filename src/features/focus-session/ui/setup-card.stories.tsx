import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent } from 'storybook/test';

import { SetupCard } from './setup-card';

const meta = {
  title: 'Features/FocusSession/SetupCard',
  component: SetupCard,
  args: { today: [], upcoming: [], onAddTodo: fn(), onStart: fn() },
  decorators: [
    (Story) => (
      <div className="w-[1152px]">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SetupCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const PresetSync: Story = {
  play: async ({ canvas, args }) => {
    const slider = canvas.getByRole('slider', { name: '집중 시간' });
    await userEvent.click(canvas.getByRole('button', { name: '50분' }));
    await expect(slider).toHaveAttribute('aria-valuenow', '50');
    await expect(canvas.getByRole('button', { name: '50분' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    slider.focus();
    await userEvent.keyboard('{ArrowRight}');
    await expect(canvas.getByRole('button', { name: '50분' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
    await userEvent.click(canvas.getByRole('button', { name: '반복 늘리기' }));
    await userEvent.click(canvas.getByRole('button', { name: '집중 시작' }));
    await expect(args.onStart).toHaveBeenCalledWith({
      focusMinutes: 51,
      breakMinutes: 5,
      cycles: 5,
      todoId: null,
    });
  },
};
