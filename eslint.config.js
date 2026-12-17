export default [
  {
    files: ['**/*.ts'],
    rules: {
      'no-unused-vars': 'warn',
      'prefer-const': 'error',
    },
  },
  {
    files: ['**/*.html'],
    rules: {},
  }
];
