
import { View } from 'react-native';
import { InputField } from '../index';


import { fireEvent, render } from '@testing-library/react-native';
import React from 'react';


jest.mock("@/themes", () => ({
  AppTheme: {
    textSecondary: '#000',
    textPrimary: '#fff',
    textBottomTab: '#ccc',
    textSeptenary: '#ddd',
  },
}));

jest.mock("../styles", () => ({
  inputVariant: {
    default: {},
  },
  styles: {
    formInput: {},
    groupInput: {},
    leftIcon: {},
    rightIcon: {},
  },
}));

jest.mock("../../icons", () => ({
  EyeIcon: () => <View testID="eye-icon" />,
  EyeOffIcon: () => <View testID="eye-off-icon" />,
}));

describe('InputField() InputField method', () => {
  // Happy Path Tests
  describe('Happy Paths', () => {
    it('should render the InputField with default props', () => {
      // Test to ensure the component renders with default props
      const { getByPlaceholderText } = render(<InputField placeHolder="Enter text" />);
      expect(getByPlaceholderText('Enter text')).toBeTruthy();
    });

    it('should call onChangeText when text is changed', () => {
      // Test to ensure onChangeText is called with the correct value
      const handleChangeText = jest.fn();
      const { getByPlaceholderText } = render(
        <InputField placeHolder="Enter text" onChangeText={handleChangeText} />
      );
      const input = getByPlaceholderText('Enter text');
      fireEvent.changeText(input, 'new text');
      expect(handleChangeText).toHaveBeenCalledWith('new text');
    });

    it('should display the right icon when provided', () => {
      // Test to ensure the right icon is displayed when provided
      const { getByTestId } = render(
        <InputField placeHolder="Enter text" rightIcon={<View testID="right-icon" />} />
      );
      expect(getByTestId('right-icon')).toBeTruthy();
    });

    it('should toggle password visibility when secureTextEntry is true', () => {
      // Test to ensure password visibility toggles when secureTextEntry is true
      const { getByTestId, getByPlaceholderText } = render(
        <InputField placeHolder="Enter text" secureTextEntry />
      );
      const toggleButton = getByTestId('eye-icon');
      const input = getByPlaceholderText('Enter text');
      expect(input.props.secureTextEntry).toBe(true);
      fireEvent.press(toggleButton);
      expect(input.props.secureTextEntry).toBe(false);
    });
  });

  // Edge Case Tests
  describe('Edge Cases', () => {
    it('should handle focus and blur events', () => {
      // Test to ensure focus and blur events are handled correctly
      const handleFocus = jest.fn();
      const handleBlur = jest.fn();
      const { getByPlaceholderText } = render(
        <InputField placeHolder="Enter text" onFocus={handleFocus} onBlur={handleBlur} />
      );
      const input = getByPlaceholderText('Enter text');
      fireEvent.focus(input);
      expect(handleFocus).toHaveBeenCalled();
      fireEvent.blur(input);
      expect(handleBlur).toHaveBeenCalled();
    });

    it('should display error message when isError is true', () => {
      // Test to ensure error message is displayed when isError is true
      const { getByText } = render(
        <InputField placeHolder="Enter text" isError errorMessages="Error occurred" />
      );
      expect(getByText('Error occurred')).toBeTruthy();
    });

    it('should not crash when no props are provided', () => {
      // Test to ensure the component does not crash when no props are provided
      const { getByPlaceholderText } = render(<InputField placeHolder="Enter text" />);
      expect(getByPlaceholderText('Enter text')).toBeTruthy();
    });
  });
});
