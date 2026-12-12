import type { Meta, StoryObj } from '@storybook/react-vite';

import { StatusBlock } from './status-block';

const meta = {
  title: 'Components/StatusBlock',
  component: StatusBlock,
  args: {
    code: '404',
    title: '페이지를 찾을 수 없어요',
    description: '요청하신 페이지가 없거나 주소가 바뀌었을 수 있어요.',
  },
  decorators: [
    (Story) => (
      <div className="flex justify-center bg-bg-soft p-64">
        <div className="w-[560px]">
          <Story />
        </div>
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component: '공통 상태 화면(404·500·점검·403·이용 제한). bg-soft 쟁반 위에 둔다.',
      },
    },
  },
} satisfies Meta<typeof StatusBlock>;

export default meta;
type Story = StoryObj<typeof meta>;

export const NotFound: Story = {};

export const ServerError: Story = {
  args: {
    code: '500',
    title: '일시적인 문제가 생겼어요',
    description:
      '잠시 후 다시 시도해 주세요. 문제가 계속되면 whitejungle2@gmail.com으로 알려 주세요.',
  },
};

export const Maintenance: Story = {
  args: {
    code: '점검',
    title: '서비스 점검 중이에요',
    description:
      '2026년 11월 27일 (금) 02:00 ~ 04:00 동안 TOMO를 쓸 수 없어요. 이전까지의 집중 기록은 안전하게 보관돼요.',
  },
};

export const Forbidden: Story = {
  args: {
    code: '403',
    title: '접근할 수 없는 페이지예요',
    description: '이 페이지를 볼 수 있는 권한이 없어요.',
  },
};

export const Restricted: Story = {
  args: {
    code: '제한',
    title: '계정 이용이 제한됐어요',
    description: '서비스 이용 정책에 따라 일정 기간 이용이 제한됐어요.',
  },
};

export const PermanentlyRestricted: Story = {
  args: {
    code: '제한',
    title: '계정 이용이 영구 제한됐어요',
    description: '서비스 이용 정책에 따라 이용이 영구 제한됐어요.',
  },
};
