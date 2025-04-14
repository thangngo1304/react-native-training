import { render } from 'test-utils';
import { ProfileItem } from '..';

describe('ProfileItem component', () => {
  it('Should render properly', () => {
    const { toJSON } = render(<ProfileItem text="test" />);

    expect(toJSON()).toMatchSnapshot();
  });
});
