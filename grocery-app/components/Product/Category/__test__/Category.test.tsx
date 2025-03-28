import { render } from 'test-utils';
import { ProductCategory, TtProductCategory } from '..';

const mockCategory = jest.fn();

describe('Category component', () => {
  const mockProps: TtProductCategory = {
    onCategory: mockCategory,
  };

  it('Should render properly', () => {
    const { toJSON } = render(<ProductCategory {...mockProps} />);

    expect(toJSON()).toMatchSnapshot();
  });
});
