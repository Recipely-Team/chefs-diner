// @ts-check
import js from '@eslint/js';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';

/**
 * Lint for a plain-JavaScript React client: ESLint's recommended rules, React's own hooks rules,
 * and the readability block the Recipely games share (strict equality, no console, files under
 * 300 lines). `design/` is drawn art, kept as is.
 */
export default [
  { ignores: ['dist/**', 'node_modules/**', 'src/design/**'] },
  js.configs.recommended,
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: { ...globals.browser },
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: { 'react-hooks': reactHooks },
    rules: {
      // The classic hooks rules. The React Compiler rules (refs, immutability) are left out: this
      // client does not use the compiler, and adopting them means restructuring App.jsx.
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
      'no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^[A-Z]' }],
      eqeqeq: 'error',
      'no-console': 'error',
      'max-lines': ['error', { max: 300, skipBlankLines: true, skipComments: true }],
    },
  },
  { files: ['vite.config.js', 'scripts/**'], languageOptions: { globals: { ...globals.node } }, rules: { 'no-console': 'off' } },
];
