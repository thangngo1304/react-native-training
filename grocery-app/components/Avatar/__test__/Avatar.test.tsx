import { Avatar } from '../index';
import { render, screen } from 'test-utils';
import React from 'react';

describe('Happy Paths', () => {
  it('should render properly', () => {
    const { toJSON } = render(<Avatar title="grocery" color="#fff" />);
    expect(toJSON()).toMatchSnapshot();
  });
});
