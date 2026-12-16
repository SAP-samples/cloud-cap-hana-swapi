import cds from '@sap/cds/eslint.config.mjs'
import cdsPlugin from '@sap/eslint-plugin-cds'

export default [
  ...cds.recommended,
  cdsPlugin.configs.recommended,
  {
    ignores: ['gen/**', 'app/galaxy/dist/**'],
  },
  {
    files: ['app/**/*.js'],
    languageOptions: {
      globals: {
        EventSource: 'readonly',
        requestAnimationFrame: 'readonly',
        cancelAnimationFrame: 'readonly',
        navigator: 'readonly',
      },
    },
  },
  {
    files: ['convert.js'],
    rules: {
      'no-case-declarations': 'off',
    },
  },
  {
    rules: {
      'no-console': 'off',
      'require-atomic-updates': 'off',
    },
  },
]
