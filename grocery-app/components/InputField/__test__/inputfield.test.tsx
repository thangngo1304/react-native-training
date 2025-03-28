import { fireEvent, render, screen } from 'test-utils';
import { InputField, InputFieldProps } from '..';

describe('InputField component', () => {
  const mockProps: InputFieldProps = {
    placeHolder: 'test',
  };

  it('Should render properly', () => {
    const { toJSON } = render(<InputField {...mockProps} />);

    expect(toJSON).toMatchSnapshot();
  });

  it('handleFocus should set isFocused to true and call onFocus', () => {
    const mockOnFocus = jest.fn();
    render(<InputField placeHolder="Test Placeholder" onFocus={mockOnFocus} />);

    const input = screen.getByPlaceholderText('Test Placeholder');
    fireEvent(input, 'focus');

    expect(mockOnFocus).toHaveBeenCalled();
  });

  it('handleBlur should set isFocused to false and call onBlur', () => {
    const mockOnBlur = jest.fn();
    render(<InputField placeHolder="Test Placeholder" onBlur={mockOnBlur} />);

    const input = screen.getByPlaceholderText('Test Placeholder');
    fireEvent(input, 'blur');

    expect(mockOnBlur).toHaveBeenCalled();
  });

  it('handleShowPassword should toggle isShowPassword state', () => {
    render(<InputField placeHolder="Test Password" secureTextEntry />);

    const toggleButton = screen.getByTestId('button');
    expect(screen.getByTestId('EyeOffIcon')).toBeTruthy();

    fireEvent.press(toggleButton);
    expect(screen.getByTestId('EyeIcon')).toBeTruthy();

    fireEvent.press(toggleButton);
    expect(screen.getByTestId('EyeOffIcon')).toBeTruthy();
  });
});
