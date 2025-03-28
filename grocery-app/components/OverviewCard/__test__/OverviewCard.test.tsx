import { render } from 'test-utils';
import { OverviewCard } from '..';

describe('OverviewCard component', () => {
  it('Should render properly', () => {
    const { toJSON } = render(<OverviewCard />);

    expect(toJSON()).toMatchSnapshot();
  });
});
