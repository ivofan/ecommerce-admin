import js from '@eslint/js'
import pluginVue from 'eslint-plugin-vue'
import pluginPrettier from 'eslint-plugin-prettier'
import configPrettier from 'eslint-config-prettier'
import tsEsLint from '@typescript-eslint/eslint-plugin'
import tsParser from '@typescript-eslint/parser'
import globals from 'globals'

export default [
  // 1. JS 基础规则
  js.configs.recommended,

  // 2. TS 规则
  {
    files: ['**/*.ts', '**/*.tsx', '**/*.vue'],
    plugins: {
      '@typescript-eslint': tsEsLint
    },
    languageOptions: {
      parser: tsParser
    },
    rules: tsEsLint.configs.recommended.rules
  },

  // 3. Vue 规则
  ...pluginVue.configs['flat/essential'],

  // 4. Prettier 格式化（最重要！不冲突）
  {
    plugins: {
      prettier: pluginPrettier
    },
    rules: {
      ...configPrettier.rules,
      'prettier/prettier': 'error'
    }
  },

  // 5. 全局环境
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node
      }
    }
  },

  // 6. 通用规则
  {
    rules: {
      'no-console': 'warn',
      'no-unused-vars': 'warn',
      'vue/multi-word-component-names': 'off'
    }
  }
]
