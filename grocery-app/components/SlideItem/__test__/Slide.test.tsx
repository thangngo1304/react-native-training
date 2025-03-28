import { render } from 'test-utils';
import { SlideItem, SlideItemProps } from '..';

describe('SlideItem component', () => {
  const mockProps: SlideItemProps = {
    image: require('../../../assets/images/boarding-item-1.webp'),
    title: 'test',
  };

  it('Should render properly', () => {
    const { toJSON } = render(<SlideItem {...mockProps} />);

    expect(toJSON()).toMatchSnapshot();
  });
});
