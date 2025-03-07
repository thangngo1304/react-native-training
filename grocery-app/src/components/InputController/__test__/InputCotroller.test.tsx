import { render, screen, fireEvent } from 'test-utils';
import React from 'react';
import { InputController } from '..';
import { useController } from 'react-hook-form';

jest.mock('react-hook-form', () => ({
  useController: jest.fn(({ name }) => ({
    field: {
      onChange: jest.fn(),
      onBlur: jest.fn(),
      value: '',
    },
    fieldState: {
      error: undefined,
    },
  })),
}));

describe('InputController Component', () => {
  const mockClearErrors = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly', () => {
    const { toJSON } = render(
      <InputController
        name="email"
        placeHolder="Enter email"
        control={{}}
        clearErrors={mockClearErrors}
      />,
    );
    expect(toJSON()).toMatchSnapshot();
  });

  it('renders input field with placeholder', () => {
    render(
      <InputController
        name="email"
        placeHolder="Enter email"
        control={{}}
        clearErrors={mockClearErrors}
      />,
    );
    expect(screen.getByPlaceholderText('Enter email')).toBeTruthy();
  });

  it('calls onChange when text is entered', () => {
    const mockOnChange = jest.fn();
    useController.mockReturnValue({
      field: { onChange: mockOnChange, onBlur: jest.fn(), value: '' },
      fieldState: { error: undefined },
    });

    render(
      <InputController
        name="email"
        placeHolder="Enter email"
        control={{}}
        clearErrors={mockClearErrors}
      />,
    );

    fireEvent.changeText(
      screen.getByPlaceholderText('Enter email'),
      'test@example.com',
    );
    expect(mockOnChange).toHaveBeenCalledWith('test@example.com');
    expect(mockClearErrors).toHaveBeenCalledWith('email');
  });

});
