module.exports = {
    testEnvironment: 'jsdom',
    transform: {
        '^.+\\.[jt]sx?$': ['babel-jest', { presets: ['babel-preset-gatsby'] }],
    },
    moduleNameMapper: {
        '^gatsby$': '<rootDir>/__mocks__/gatsby.js',
        '^gatsby-plugin-image$': '<rootDir>/__mocks__/gatsby-plugin-image.js',
        '\\.(css|scss)$': '<rootDir>/__mocks__/styleMock.js',
    },
    testPathIgnorePatterns: ['/node_modules/', '/.cache/', '/public/'],
    setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
}
