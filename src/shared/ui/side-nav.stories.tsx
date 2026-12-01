import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';

import { IconButton } from './icon-button';
import { SideNav, SideNavGroup, type SideNavProps, SideNavSeparator } from './side-nav';
import { SideNavItem } from './side-nav-item';

const meta = {
  title: 'Components/SideNav',
  component: SideNav,
  args: { 'aria-label': '예시 메뉴' },
  decorators: [
    (Story) => (
      <div className="w-[232px]">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SideNav>;

export default meta;
type Story = StoryObj<typeof meta>;

const renderFull = (args: SideNavProps) => (
  <SideNav {...args}>
    <SideNavGroup>
      <SideNavItem icon="today" label="오늘" count={4} active />
      <SideNavItem icon="upcoming" label="예정" count={4} />
      <SideNavItem icon="list" label="전체" count={12} />
    </SideNavGroup>
    <SideNavSeparator />
    <SideNavItem icon="calendar" label="캘린더" />
    <SideNavSeparator />
    <SideNavGroup
      title="프론트엔드"
      action={<IconButton icon="plus" aria-label="그룹 관리" className="size-32" />}
    >
      <SideNavItem label="강민주" count={4} />
      <SideNavItem label="전병훈" count={4} />
      <SideNavItem label="조수빈" count={4} />
      <SideNavItem label="아주 긴 하위 항목 이름은 말줄임 처리돼요" count={128} />
    </SideNavGroup>
  </SideNav>
);

export const Playground: Story = {
  render: renderFull,
};

export const Group: Story = {
  render: (args) => (
    <SideNav {...args}>
      <SideNavGroup>
        <SideNavItem icon="today" label="오늘" count={4} active />
        <SideNavItem icon="upcoming" label="예정" count={4} />
        <SideNavItem icon="list" label="전체" count={12} />
      </SideNavGroup>
    </SideNav>
  ),
};

export const Separator: Story = {
  render: (args) => (
    <SideNav {...args}>
      <SideNavItem icon="today" label="오늘" count={4} />
      <SideNavSeparator />
      <SideNavItem icon="calendar" label="캘린더" />
      <SideNavSeparator />
    </SideNav>
  ),
};

export const GroupWithTitle: Story = {
  render: (args) => (
    <SideNav {...args}>
      <SideNavGroup
        title="카테고리"
        action={<IconButton icon="plus" aria-label="그룹 관리" className="size-32" />}
      >
        <SideNavItem label="디자인" count={4} />
        <SideNavItem label="학습" count={4} />
        <SideNavItem label="개인" count={128} />
      </SideNavGroup>
    </SideNav>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('group', { name: '그룹 제목' })).toBeInTheDocument();
  },
};

const ITEMS = [
  { id: 'one', icon: 'today', label: '오늘', count: 4 },
  { id: 'two', icon: 'upcoming', label: '예정', count: 4 },
  { id: 'three', icon: 'list', label: '전체', count: 12 },
] as const;

type ItemId = (typeof ITEMS)[number]['id'];

export const Selectable: Story = {
  render: function Render(args) {
    const [selected, setSelected] = useState<ItemId>('one');

    return (
      <SideNav {...args}>
        <SideNavGroup>
          {ITEMS.map((item) => (
            <SideNavItem
              key={item.id}
              icon={item.icon}
              label={item.label}
              count={item.count}
              active={selected === item.id}
              onClick={() => setSelected(item.id)}
            />
          ))}
        </SideNavGroup>
      </SideNav>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const one = canvas.getByRole('button', { name: /오늘/ });
    const two = canvas.getByRole('button', { name: /예정/ });

    await expect(one).toHaveAttribute('aria-current', 'page');

    await userEvent.click(two);
    await expect(two).toHaveAttribute('aria-current', 'page');
    await expect(one).not.toHaveAttribute('aria-current');

    await userEvent.tab({ shift: true });
    await expect(one).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(one).toHaveAttribute('aria-current', 'page');
  },
};

export const Keyboard: Story = {
  render: renderFull,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const order = [
      canvas.getByRole('button', { name: /오늘/ }),
      canvas.getByRole('button', { name: /예정/ }),
      canvas.getByRole('button', { name: /전체/ }),
      canvas.getByRole('button', { name: /캘린더/ }),
      canvas.getByRole('button', { name: '그룹 관리' }),
      canvas.getByRole('button', { name: /하위 항목 1/ }),
      canvas.getByRole('button', { name: /하위 항목 2/ }),
    ];

    for (const item of order) {
      await userEvent.tab();
      await expect(item).toHaveFocus();
    }
  },
};
