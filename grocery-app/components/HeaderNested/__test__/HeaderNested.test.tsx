import { render } from 'test-utils';
import { HeaderNested, HeaderNestedProps } from '..';

describe('SlideItem component', () => {
  const mockProps: HeaderNestedProps = {
    title: 'test',
    onNavigateBack: jest.fn(),
  };

  it('Should render properly', () => {
    const { toJSON } = render(<HeaderNested {...mockProps} />);

    expect(toJSON()).toMatchSnapshot();
  });
});
