import type { Meta, StoryObj } from '@storybook/react';

import { InputField } from '.';
import { SearchIcon } from '../icons';
import { AppTheme } from '@/themes';

const meta = {
  title: 'components/InputField',
  component: InputField,
} satisfies Meta<typeof InputField>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeHolder: 'Practice 1 react native',
    variant: 'default',
  },
};

export const Search: Story = {
  args: {
    placeHolder: 'Practice 1 react native',
    variant: 'search',
    // leftIcon: <SearchIcon color="#13B58C" />,
  },
};
