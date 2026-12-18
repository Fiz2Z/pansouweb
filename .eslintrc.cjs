module.exports = {
  root: true,
  env: { browser: true, es2022: true },
  extends: ['eslint:recommended', 'plugin:react-hooks/recommended'],
  parserOptions: { sourceType: 'module', ecmaFeatures: { jsx: true } },
  ignorePatterns: ['dist/'],
  rules: {
    // Core ESLint does not count JSX tag names as references.
    'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z]', argsIgnorePattern: '^[A-Z]' }]
  },
  overrides: [{ files: ['*.config.js'], env: { node: true } }]
}
