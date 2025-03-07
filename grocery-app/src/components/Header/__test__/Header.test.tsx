import { render } from 'test-utils';
import Header, { HeaderProps } from '..';

describe('SlideItem component', () => {
  const mockProps: HeaderProps = {
    title: 'test',
    totalQuantity: 2,
  };

  it('Should render properly', () => {
    const { toJSON } = render(<Header {...mockProps} />);

    expect(toJSON()).toMatchSnapshot();
  });
});
