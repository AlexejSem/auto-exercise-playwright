import js from '@eslint/js';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  js.configs.recommended,
  ...tseslint.configs.recommendedTypeChecked,
  {
    languageOptions: {
      parserOptions: {
        projectService: {
          allowDefaultProject: ['eslint.config.js'],
        },
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  {
    rules: {
      // Indentation: 2 spaces
      'indent': [
        'error',
        2,
      ],
      // Semicolons: required
      'semi': [
        'error',
        'always'
      ],
      // No trailing spaces
      'no-trailing-spaces': [
        'error',
        {
          skipBlankLines: false,
        },
      ],
      // At most 1 consecutive empty line
      'no-multiple-empty-lines': [
        'error',
        {
          max: 1,
        }
      ],
      // No extra spaces (multiple consecutive spaces, spaces around operators, etc.)
      'no-multi-spaces': [
        'error',
        {
          ignoreEOLComments: true,
        },
      ],
      // No extra spaces inside parentheses
      'space-in-parens': [
        'error',
        'never',
      ],
      // No extra spaces before function parentheses
      'space-before-function-paren': [
        'error',
        'never',
      ],
      // async functions must contain await
      '@typescript-eslint/require-await': 'error',
      // await can only be used on thenable values
      '@typescript-eslint/await-thenable': 'error',
      // No redundant return await
      '@typescript-eslint/return-await': [
        'error',
        'in-try-catch',
      ],
      // No floating promises
      '@typescript-eslint/no-floating-promises': 'error',
      // Don't pass Promise where void return is expected
      '@typescript-eslint/no-misused-promises': 'error',
    },
  }
);