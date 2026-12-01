import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, fn, screen, userEvent, within } from 'storybook/test';

import type { Category } from '../model/category';
import { CategoryManagerDialog } from './category-manager-dialog';

const categories: Category[] = [
  { id: 1, name: '디자인', todoCount: 4 },
  { id: 2, name: '학습', todoCount: 4 },
  { id: 3, name: '개인', todoCount: 4 },
];

const meta = {
  title: 'pages/todo/CategoryManagerDialog',
  component: CategoryManagerDialog,
  args: {
    open: true,
    onOpenChange: fn(),
    categories,
    onAdd: fn(),
    onRename: fn(),
    onDelete: fn(),
  },
  // 다이얼로그가 화면 전체를 덮으니 높이를 확보한다.
  parameters: { layout: 'fullscreen' },
  decorators: [
    (Story) => (
      <div className="h-[720px]">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof CategoryManagerDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: function Render(args) {
    const [open, setOpen] = useState(args.open);
    const [items, setItems] = useState(args.categories);

    return (
      <>
        <button type="button" onClick={() => setOpen(true)}>
          카테고리 관리 열기
        </button>
        <CategoryManagerDialog
          {...args}
          open={open}
          onOpenChange={(next) => {
            setOpen(next);
            args.onOpenChange(next);
          }}
          categories={items}
          onAdd={(name) => {
            setItems((prev) => [...prev, { id: Date.now(), name, todoCount: 0 }]);
            args.onAdd(name);
          }}
          onRename={(category, name) => {
            setItems((prev) =>
              prev.map((item) => (item.id === category.id ? { ...item, name } : item)),
            );
            args.onRename(category, name);
          }}
          onDelete={(category) => {
            setItems((prev) => prev.filter((item) => item.id !== category.id));
            args.onDelete(category);
          }}
        />
      </>
    );
  },
};

// 수정 중 Esc → 수정만 취소, 창은 그대로. 한 번 더 Esc → 창 닫힘
export const EscapeWhileEditing: Story = {
  ...Playground,
  play: async ({ args }) => {
    const dialog = await screen.findByRole('dialog', { name: '카테고리 관리' });
    const body = within(dialog);

    await userEvent.click(body.getByRole('button', { name: '디자인 수정' }));
    await expect(body.getByRole('textbox', { name: '디자인 새 이름' })).toHaveFocus();

    await userEvent.keyboard('{Escape}');
    await expect(body.queryByRole('textbox', { name: /새 이름/ })).not.toBeInTheDocument();
    await expect(screen.getByRole('dialog', { name: '카테고리 관리' })).toBeInTheDocument();
    await expect(args.onOpenChange).not.toHaveBeenCalled();

    await userEvent.keyboard('{Escape}');
    await expect(args.onOpenChange).toHaveBeenCalledWith(false);
  },
};

export const DoneButton: Story = {
  ...Playground,
  play: async ({ args }) => {
    const dialog = await screen.findByRole('dialog', { name: '카테고리 관리' });
    await userEvent.click(within(dialog).getByRole('button', { name: '완료' }));
    await expect(args.onOpenChange).toHaveBeenCalledWith(false);
  },
};
