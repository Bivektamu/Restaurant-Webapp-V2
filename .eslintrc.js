module.exports = {
    root: true,
    env: {
        browser: true,
        es2020: true,
        node: true,
        jest: true,
    },
    parserOptions: {
        ecmaVersion: 2020,
        sourceType: 'module',
        ecmaFeatures: {
            jsx: true,
        },
    },
    plugins: ['react', 'react-hooks'],
    extends: [
        'eslint:recommended',
        'plugin:react/recommended',
        'plugin:react-hooks/recommended',
    ],
    settings: {
        react: {
            version: 'detect',
        },
    },
    rules: {
        // TODO(TOOL-04): components are untyped. Revisit when TypeScript or
        // prop-types adoption is decided.
        'react/prop-types': 'off',
        // Gatsby 3 / React 17 use the automatic JSX runtime.
        'react/react-in-jsx-scope': 'off',
        // Object-rest destructuring deliberately drops keys (e.g. test mocks).
        'no-unused-vars': ['error', { ignoreRestSiblings: true }],
        // Netlify reads these non-standard form attributes at deploy time.
        'react/no-unknown-property': [
            'error',
            { ignore: ['netlify-honeypot'] },
        ],
    },
}
