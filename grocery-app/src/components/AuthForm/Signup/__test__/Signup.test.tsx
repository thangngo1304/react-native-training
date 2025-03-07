import { render, screen, fireEvent } from 'test-utils';
import React from 'react';
import { SignupForm } from '..';
import { SCREENS } from '@/constants';
import { useNavigation } from '@react-navigation/native';

jest.mock('@react-navigation/native', () => ({
  useNavigation: jest.fn(() => ({ navigate: jest.fn() })),
}));

jest.mock('@react-navigation/native', () => ({
  useNavigation: jest.fn(() => ({ navigate: jest.fn() })),
}));

jest.mock('@notifee/react-native', () => ({
  requestPermission: jest.fn(),
  displayNotification: jest.fn(),
  cancelNotification: jest.fn(),
  createChannel: jest.fn().mockResolvedValue('mock-channel-id'),
  registerForegroundService: jest.fn(),
  setBadgeCount: jest.fn(),
}));

describe('SignupForm component', () => {
  const mockOnSubmit = jest.fn();
  const mockNavigate = useNavigation().navigate;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('Should render properly', () => {
    const { toJSON } = render(
      <SignupForm onSubmit={mockOnSubmit} isLoading={true} />,
    );
    expect(toJSON()).toMatchSnapshot();
  });

  it('renders signup form elements correctly', () => {
    render(<SignupForm isLoading={false} onSubmit={mockOnSubmit} />);

    expect(screen.getByText('Welcome to tradly')).toBeTruthy();
    expect(screen.getByText('Signup to your account')).toBeTruthy();
    expect(screen.getByPlaceholderText('Last name')).toBeTruthy();
    expect(screen.getByPlaceholderText('Email/Mobile Number')).toBeTruthy();
    expect(screen.getByPlaceholderText('Password')).toBeTruthy();
    expect(screen.getByPlaceholderText('Confirm password')).toBeTruthy();
    expect(screen.getByRole('button', { name: /create/i })).toBeTruthy();
    expect(screen.getByText('Have an account?')).toBeTruthy();
    expect(screen.getByText('Sign in')).toBeTruthy();
  });

  it('calls onSubmit with correct data when create button is clicked', () => {
    render(<SignupForm isLoading={false} onSubmit={mockOnSubmit} />);

    fireEvent.changeText(screen.getByPlaceholderText('Last name'), 'John');
    fireEvent.changeText(
      screen.getByPlaceholderText('Email/Mobile Number'),
      'test@example.com',
    );
    fireEvent.changeText(
      screen.getByPlaceholderText('Password'),
      'password123',
    );
    fireEvent.changeText(
      screen.getByPlaceholderText('Confirm password'),
      'password123',
    );
    fireEvent.press(screen.getByRole('button', { name: /create/i }));

    expect(mockOnSubmit).toHaveBeenCalledWith({
      email: 'test@example.com',
      password: 'password123',
      firstName: 'John',
      lastName: '',
      confirmPassword: 'password123',
    });
  });

  it('navigates to login screen when "Sign in" link is clicked', () => {
    render(<SignupForm isLoading={false} onSubmit={mockOnSubmit} />);
    fireEvent.press(screen.getByText('Sign in'));
    expect(mockNavigate).toHaveBeenCalledWith(SCREENS.LOGIN);
  });
});
