import { fireEvent, render, screen } from 'test-utils';
import { ProductOverview, TProductOverviewProps } from '..';

const mockOnNavigation = jest.fn();

describe('Overview component', () => {
  const mockProps: TProductOverviewProps = {
    title: 'test',
    productData: [],
    onNavigation: mockOnNavigation,
  };

  it('Should render properly', () => {
    const { toJSON } = render(<ProductOverview {...mockProps} />);

    expect(toJSON()).toMatchSnapshot();
  });

  it('renders correctly with given props', () => {
    render(<ProductOverview {...mockProps} />);

    expect(screen.getByText('Featured Products')).toBeTruthy();
    expect(screen.getByText('See all')).toBeTruthy();
    expect(screen.getByText('Product 1')).toBeTruthy();
    expect(screen.getByText('Product 2')).toBeTruthy();
  });

  it('calls onNavigation with correct ID when a product is clicked', () => {
    render(<ProductOverview {...mockProps} />);

    fireEvent.press(screen.getByText('Product 1'));
    expect(mockOnNavigation).toHaveBeenCalledWith('');
  });
});
