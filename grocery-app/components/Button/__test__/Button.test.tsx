import { render, screen } from 'test-utils';
import { Button } from '..';

describe('Button', () => {
  it('should render properly', () => {
    const { toJSON } = render(<Button />);
    expect(toJSON()).toMatchSnapshot();
  });

  it('should render correct content in the button', () => {
    render(<Button disabled>Press me</Button>);
    expect(screen.getByText('Press me')).toBeVisible();
  });
});
