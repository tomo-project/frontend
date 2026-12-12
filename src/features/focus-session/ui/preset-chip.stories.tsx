import type { Meta, StoryObj } from '@storybook/react-vite';

import { PresetChip } from './preset-chip';

const meta = {
  title: 'Features/FocusSession/PresetChip',
  component: PresetChip,
  args: { children: '25분', selected: false },
  decorators: [
    (Story) => (
      <div className="flex justify-center bg-bg-soft p-40">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof PresetChip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Selected: Story = { args: { selected: true } };
