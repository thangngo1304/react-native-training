import type { Meta, StoryObj } from '@storybook/react';

import { Button } from './index';

const meta = {
  title: 'components/Button',
  component: Button,
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    children: 'Contact',
    variant: 'primary',
    onPress: () => {},
  },
};

export const Secondary: Story = {
  args: {
    children: 'Contact',
    variant: 'secondary',
    onPress: () => {},
  },
};

export const Tertiary: Story = {
  args: {
    children: 'Contact',
    variant: 'tertiary',
    onPress: () => {},
  },
};

export const Quaternary: Story = {
  args: {
    children: 'Contact',
    variant: 'quaternary',
    onPress: () => {},
  },
};

export const Quinary: Story = {
  args: {
    children: 'Contact',
    variant: 'quinary',
    onPress: () => {},
  },
};
