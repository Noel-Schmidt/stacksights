import config from '@stacksights/eslint-config/node.js'

export default [
  { ignores: ['dist', 'build', 'coverage', 'node_modules', 'eslint.config.js'] },
  ...config,
]
