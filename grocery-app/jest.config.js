module.exports = {
  preset: 'react-native',
  coverageThreshold: {
    global: {
      statements: 80,
      branches: 80,
      functions: 80,
      lines: 80,
    },
  },
  transformIgnorePatterns: [
    '/node_modules/(?!((jest-)?react-native|@react-native(-community)?)|react-clone-referenced-element|react-navigation|@react-navigation/.*)',
  ],
  collectCoverageFrom: [
    'components/**/*.{ts,tsx}',
    'apis/**/*.{ts,tsx}',
    'services/**/*.{ts,tsx}',
    'utils/**/*.{ts,tsx}',
    '!**/*.stories.{ts,tsx}',
  ],
  coveragePathIgnorePatterns: [
    '<rootDir>/src/services/',
    '<rootDir>/src/utils/',
    '<rootDir>/src/components/icon',
  ],
  moduleDirectories: [
    'node_modules',
    // add the directory with the test-utils.js file, for example:
    'utils', // a utility folder
    __dirname, // the root directory
  ],
  setupFilesAfterEnv: ['./jest-setup.ts'],
};
