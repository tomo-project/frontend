import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, fn, userEvent } from 'storybook/test';

import { AgreementRow } from './agreement-row';
import { Button } from './button';

const meta = {
  title: 'Components/AgreementRow',
  component: AgreementRow,
  args: {
    kind: 'item',
    label: '(필수) 이용약관에 동의해요',
    checked: false,
    onCheckedChange: fn(),
    onView: fn(),
  },
  argTypes: {
    kind: { control: 'inline-radio', options: ['all', 'item'] },
  },
  decorators: [
    (Story) => (
      <div className="w-[440px]">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component:
          '약관 동의 행. 필수 3개는 각각 받고 기본은 미선택. "보기"를 열어도 동의로 처리하지 않는다.',
      },
    },
  },
} satisfies Meta<typeof AgreementRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

const LABELS = [
  '(필수) 만 14세 이상이에요',
  '(필수) 이용약관에 동의해요',
  '(필수) 개인정보 수집·이용에 동의해요',
];

function Agreements({ onView }: { onView?: () => void }) {
  const [items, setItems] = useState([false, false, false]);
  const all = items.every(Boolean);

  return (
    <div className="flex flex-col gap-4">
      <AgreementRow
        kind="all"
        label="모두 동의해요"
        checked={all}
        onCheckedChange={(checked) => setItems(items.map(() => checked))}
      />
      {LABELS.map((label, index) => (
        <AgreementRow
          key={label}
          label={label}
          checked={items[index]}
          onCheckedChange={(checked) =>
            setItems(items.map((value, i) => (i === index ? checked : value)))
          }
          onView={onView}
        />
      ))}
      <Button variant="primary" size="lg" disabled={!all}>
        가입하기
      </Button>
    </div>
  );
}

export const Required: Story = {
  render: (args) => <Agreements onView={args.onView} />,
  play: async ({ canvas, args }) => {
    const join = canvas.getByRole('button', { name: '가입하기' });
    await expect(join).toBeDisabled();

    await userEvent.click(canvas.getByRole('button', { name: '(필수) 이용약관에 동의해요 보기' }));
    await expect(args.onView).toHaveBeenCalledOnce();
    await expect(
      canvas.getByRole('checkbox', { name: '(필수) 이용약관에 동의해요' }),
    ).not.toBeChecked();

    await userEvent.click(canvas.getByRole('checkbox', { name: '모두 동의해요' }));
    await expect(join).toBeEnabled();

    await userEvent.click(canvas.getByRole('checkbox', { name: '(필수) 만 14세 이상이에요' }));
    await expect(canvas.getByRole('checkbox', { name: '모두 동의해요' })).not.toBeChecked();
    await expect(join).toBeDisabled();
  },
};
