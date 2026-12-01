import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';

import { toTodoFormValues } from '../model/todo-form';
import { TodoForm } from './todo-form';

const categories = [
  { id: 1, name: '디자인' },
  { id: 2, name: '학습' },
  { id: 3, name: '개인' },
];

const meta = {
  title: 'pages/todo/TodoForm',
  component: TodoForm,
  args: {
    mode: 'create',
    categories,
    onSubmit: fn(),
    onCancel: fn(),
  },
  decorators: [
    (Story) => (
      <div className="w-[560px] rounded-xl bg-bg-card p-24 shadow-dialog">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof TodoForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Create: Story = {};

export const Edit: Story = {
  args: {
    mode: 'edit',
    defaultValues: toTodoFormValues({
      id: 1,
      title: '홈 화면 구성 다듬기',
      status: 'OPEN',
      priority: 'HIGH',
      category: { id: 1, name: '디자인' },
      dueDate: '2026-11-24',
      estimatedMinutes: 25,
      alarmTime: '10:30',
    }),
  },
};

export const NoCategories: Story = {
  args: { categories: [] },
};

// IA-005: 제목 없이 제출 → 에러 표시 + 제목으로 포커스
export const TitleError: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole('button', { name: '등록' }));

    const title = canvas.getByRole('textbox', { name: /제목/ });
    await expect(await canvas.findByText('제목을 입력해 주세요.')).toBeVisible();
    await expect(title).toHaveAttribute('aria-invalid', 'true');
    await expect(title).toHaveFocus();
    await expect(args.onSubmit).not.toHaveBeenCalled();
  },
};

// 제출 중: 응답이 올 때까지 등록 버튼 비활성화
export const Submitting: Story = {
  args: {
    onSubmit: fn(() => new Promise<void>(() => {})), // 끝나지 않는 요청
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);

    await userEvent.type(canvas.getByRole('textbox', { name: /제목/ }), '디자인 컨셉 정리');
    await userEvent.click(canvas.getByRole('button', { name: '등록' }));

    await expect(args.onSubmit).toHaveBeenCalledOnce();
    await expect(canvas.getByRole('button', { name: '등록' })).toBeDisabled();
  },
};
