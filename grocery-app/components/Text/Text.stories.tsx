import type { Meta, StoryObj } from '@storybook/react';

import Text from '.';

const meta = {
  title: 'components/Text',
  component: Text,
} satisfies Meta<typeof Text>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Default',
    variant: 'default',
    size: 'xl',
  },
};

export const Heading: Story = {
  args: {
    children: 'Heading',
    variant: 'default',
    size: 'lg',
  },
};

export const Title: Story = {
  args: {
    children: 'Title',
    variant: 'default',
    size: 'md',
  },
};

export const Error: Story = {
  args: {
    children: 'Error',
    variant: 'default',
    size: 'sm',
  },
};
