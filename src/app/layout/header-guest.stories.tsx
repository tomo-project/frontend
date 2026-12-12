import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';

import { HeaderGuest } from './header-guest';

const meta = {
  title: 'App/Layout/HeaderGuest',
  component: HeaderGuest,
  args: { homeHref: '#', showActions: true, onLogin: fn(), onStart: fn() },
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof HeaderGuest>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithoutActions: Story = { args: { showActions: false } };
