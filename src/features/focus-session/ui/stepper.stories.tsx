import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, fn, userEvent } from 'storybook/test';

import { Stepper } from './stepper';

const meta = {
  title: 'Features/FocusSession/Stepper',
  component: Stepper,
  args: { label: '반복', unit: '회', value: 4, min: 1, max: 8, onValueChange: fn() },
  render: function Render(args) {
    const [value, setValue] = useState(args.value);
    return (
      <Stepper
        {...args}
        value={value}
        onValueChange={(next) => {
          setValue(next);
          args.onValueChange(next);
        }}
      />
    );
  },
  decorators: [
    (Story) => (
      <div className="flex justify-center bg-bg-soft p-40">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Stepper>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const spinbutton = canvas.getByRole('spinbutton', { name: '반복' });
    await userEvent.click(canvas.getByRole('button', { name: '반복 늘리기' }));
    await expect(spinbutton).toHaveAttribute('aria-valuetext', '5회');
    await userEvent.click(spinbutton);
    await userEvent.keyboard('{ArrowDown}');
    await expect(spinbutton).toHaveAttribute('aria-valuenow', '4');
  },
};

export const AtMax: Story = {
  args: { value: 8 },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: '반복 늘리기' })).toBeDisabled();
    await expect(canvas.getByRole('button', { name: '반복 줄이기' })).toBeEnabled();
  },
};

export const AtMin: Story = {
  args: { label: '휴식', unit: '분', value: 1, max: 30 },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: '휴식 줄이기' })).toBeDisabled();
  },
};
