import type { Meta, StoryObj } from '@storybook/react-vite';

import { HeatmapCell } from './heatmap-cell';

const levels = [0, 1, 2, 3, 4] as const;

const meta = {
  title: 'Components/HeatmapCell',
  component: HeatmapCell,
  args: { level: 2, size: 'sm' },
  argTypes: {
    level: { control: 'inline-radio', options: levels },
    size: { control: 'inline-radio', options: ['sm', 'md'] },
  },
  parameters: {
    docs: {
      description: {
        component:
          '집중 잔디 한 칸. 레벨은 하루 순공시간 기준 0: 10분 미만, 1: 10~30분, 2: 30~60분, 3: 60~120분, 4: 120분 이상. 변환은 `entities/record`의 `getHeatmapLevel`을 쓴다. `sm`(14px)은 범례·단독 표시, `md`(18px)는 Heatmap 안의 칸.',
      },
    },
  },
} satisfies Meta<typeof HeatmapCell>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Levels: Story = {
  render: (args) => (
    <div className="flex items-center gap-24">
      {levels.map((level) => (
        <HeatmapCell key={level} {...args} level={level} aria-label={`레벨 ${level}`} />
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-24">
      <HeatmapCell level={3} size="sm" />
      <HeatmapCell level={3} size="md" />
    </div>
  ),
};
