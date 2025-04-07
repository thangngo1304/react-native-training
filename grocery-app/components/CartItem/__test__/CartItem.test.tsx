import { fireEvent, render, screen } from 'test-utils';
import { CartItem, CartItemProps } from '..';

const mockOnRemove = jest.fn();

describe('CartItem component', () => {
  const mockProps: CartItemProps = {
    id: '1',
    title: 'test',
    image: 'img.png',
    price: 1,
    quantity: 2,
    onRemove: mockOnRemove,
  };

  it('should render properly', () => {
    const { toJSON } = render(<CartItem {...mockProps} />);
    expect(toJSON()).toMatchSnapshot();
  });

  it('onRemove when remove button is clicked', () => {
    render(<CartItem {...mockProps} />);

    fireEvent.press(screen.getByText('Remove'));
    expect(mockOnRemove).toHaveBeenCalledWith('1');
  });
});
