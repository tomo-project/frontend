import type { Meta, StoryObj } from '@storybook/react-vite';

import { Footer } from './footer';

const meta = {
  title: 'Components/Footer',
  component: Footer,
  args: { termsHref: '#', privacyHref: '#' },
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: '전역 푸터. 개인정보 처리방침은 굵게(법적 고지 관행).',
      },
    },
  },
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
