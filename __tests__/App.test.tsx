/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';

jest.mock('../src/storage/storageService', () => ({
  storageService: {
    getString: jest.fn().mockReturnValue(undefined),
    setString: jest.fn(),
  },
}));
jest.mock('../src/navigations/AppNavigation', () => () => null);
jest.mock('react-native-bootsplash', () => ({ hide: jest.fn() }));
jest.mock('react-redux', () => ({
  Provider: ({ children }: { children: React.ReactNode }) => children,
}));
jest.mock('../src/store/store', () => ({ store: {} }));
jest.mock('react-native-toast-message', () => 'Toast');
jest.mock('react-native-linear-gradient', () => 'LinearGradient');
jest.mock('react-native-svg', () => ({
  __esModule: true,
  default: 'Svg',
  Defs: 'Defs',
  RadialGradient: 'RadialGradient',
  Rect: 'Rect',
  Stop: 'Stop',
}));
jest.mock('../src/services/backgroundHealthSync', () => ({
  initializeBackgroundHealthSync: jest.fn().mockResolvedValue(undefined),
}));
jest.mock('@react-native-community/netinfo', () => ({
  addEventListener: jest.fn(() => jest.fn()),
  fetch: jest.fn().mockResolvedValue({
    isConnected: true,
    isInternetReachable: true,
  }),
}));

import App from '../App';

test('renders correctly', async () => {
  await ReactTestRenderer.act(() => {
    ReactTestRenderer.create(<App />);
  });
});
