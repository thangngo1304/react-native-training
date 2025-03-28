import { render } from 'test-utils';
import { ProductCard, ProductCardProps } from '..';

describe('ProductCard component', () => {
  const mockProps: ProductCardProps = {
    id: '1',
    title: 'test',
    price: 1,
    image: 'image.png',
    onNavigation: jest.fn(),
  };

  it('Should render properly', () => {
    const { toJSON } = render(<ProductCard {...mockProps} />);

    expect(toJSON).toMatchSnapshot();
  });
});
