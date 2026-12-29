import js from '@eslint/js';
import globals from 'globals';

export default [
  { ignores: ['dist/', 'docs/', 'public/', 'node_modules/', '.wrangler/'] },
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
  {
    files: ['src/client/**', 'src/demo/boot.js'],
    languageOptions: { globals: { ...globals.browser, L: 'readonly' } },
  },
  {
    files: ['src/sw/**', 'src/demo/**'],
    languageOptions: { globals: { ...globals.serviceworker, __BUILD__: 'readonly', __SHELL__: 'readonly' } },
  },
  {
    files: ['src/server/**'],
    languageOptions: { globals: { ...globals.worker, __SETUP_HASH__: 'readonly' } },
  },
  { files: ['site/main.js', 'site/live.js'], languageOptions: { globals: globals.browser } },
  { files: ['scripts/**', 'test/**', 'site/build.js', '*.js'], languageOptions: { globals: globals.node } },
];
