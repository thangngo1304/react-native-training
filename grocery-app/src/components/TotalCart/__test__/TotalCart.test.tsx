import { render } from 'test-utils';
import { TotalCart, TTotalCart } from '..';

jest.mock('@notifee/react-native', () => ({
  requestPermission: jest.fn(),
  displayNotification: jest.fn(),
  cancelNotification: jest.fn(),
  createChannel: jest.fn().mockResolvedValue('mock-channel-id'),
  registerForegroundService: jest.fn(),
  setBadgeCount: jest.fn(),
}));

describe('TotalCart component', () => {
  const mockProps: TTotalCart = {
    totalPrice: 1,
    totalQuantity: 2,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('Shoul render properly', () => {
    const { toJSON } = render(<TotalCart {...mockProps} />);

    expect(toJSON()).toMatchSnapshot();
  });
});
