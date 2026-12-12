import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, fn, screen, userEvent } from 'storybook/test';

import type { Todo } from '@/entities/todo';

import { TodoPicker } from './todo-picker';

const todo = (id: number, title: string, category: string, dueDate: string): Todo => ({
  id,
  title,
  status: 'OPEN',
  priority: null,
  category: { id, name: category },
  dueDate,
  estimatedMinutes: 25,
  alarmTime: null,
});

const today = [
  todo(1, '홈 화면 와이어프레임 다듬기', '디자인', '2026-11-24'),
  todo(2, '컴포넌트 상태 정리', '정리', '2026-11-24'),
];
const upcoming = [todo(3, '토익 RC 파트 5 풀기', '영어', '2026-11-26')];

const meta = {
  title: 'Features/FocusSession/TodoPicker',
  component: TodoPicker,
  args: { selected: null, today, upcoming, onSelect: fn(), onAddTodo: fn() },
  render: function Render(args) {
    const [selected, setSelected] = useState(args.selected);
    return (
      <TodoPicker
        {...args}
        selected={selected}
        onSelect={(next) => {
          setSelected(next);
          args.onSelect(next);
        }}
      />
    );
  },
  decorators: [
    (Story) => (
      <div className="h-[400px] bg-bg-soft p-40">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof TodoPicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};

export const Selected: Story = { args: { selected: today[0] } };

export const Open: Story = {
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: '무엇에 몰입할까요?' }));
    await expect(await screen.findByRole('menu')).toBeInTheDocument();
  },
};

export const KeyboardSelect: Story = {
  play: async ({ canvas, args }) => {
    const trigger = canvas.getByRole('button', { name: '무엇에 몰입할까요?' });
    trigger.focus();
    await userEvent.keyboard('{Enter}');
    await screen.findByRole('menu');
    await userEvent.keyboard('{Escape}');
    await expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    await userEvent.keyboard('{Enter}');
    await screen.findByRole('menu');
    await userEvent.keyboard('{ArrowDown}{Enter}');
    await expect(args.onSelect).toHaveBeenCalledWith(today[0]);
    await expect(canvas.getByText('To-do 연결됨 · 오늘 마감')).toBeInTheDocument();
  },
};

export const NoTodos: Story = {
  args: { today: [], upcoming: [] },
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: '무엇에 몰입할까요?' }));
    await expect(await screen.findAllByRole('menuitem')).toHaveLength(2);
  },
};
