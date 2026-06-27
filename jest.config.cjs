module.exports = {
  testEnvironment: 'jest-environment-jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  moduleNameMapper: {
    // Falsifica las importaciones de CSS para que no rompan los tests
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
  },
  transform: {
    // Usa babel-jest para procesar archivos JS y JSX
    '^.+\\.jsx?$': 'babel-jest',
  },
};