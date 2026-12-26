import js from '@eslint/js';
import globals from 'globals';

export default [
  { ignores: ['dist/', 'public/', 'node_modules/', '.wrangler/'] },
  js.configs.recommended,
  {
    rules: {
      'no-unused-vars': [
        'error',
        { ignoreRestSiblings: true, varsIgnorePattern: '^_', argsIgnorePattern: '^_' },
      ],
      'no-empty': ['error', { allowEmptyCatch: true }],
    },
  },
  { files: ['src/client/**'], languageOptions: { globals: { ...globals.browser, L: 'readonly' } } },
  {
    files: ['src/sw.js'],
    languageOptions: { globals: { ...globals.serviceworker, __BUILD__: 'readonly', __SHELL__: 'readonly' } },
  },
  {
    files: ['src/server/**'],
    languageOptions: { globals: { ...globals.worker, __SETUP_HASH__: 'readonly' } },
  },
  { files: ['scripts/**', 'test/**', '*.js'], languageOptions: { globals: globals.node } },
];
