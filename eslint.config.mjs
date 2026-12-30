import js from '@eslint/js';
import stylistic from '@stylistic/eslint-plugin';
import jest from 'eslint-plugin-jest';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';

const singleExportRule = {
  meta: {
    type: 'suggestion',
    schema: [],
    messages: {
      multiple: 'Keep implementation files to one export; add public re-exports to src/index.ts.',
    },
  },
  create(context) {
    let exportCount = 0;

    return {
      ExportNamedDeclaration(node) {
        exportCount += node.declaration?.type === 'VariableDeclaration'
          ? node.declaration.declarations.length
          : node.declaration
            ? 1
            : node.specifiers.length;
        if (exportCount > 1) {
          context.report({ node, messageId: 'multiple' });
        }
      },
      ExportDefaultDeclaration(node) {
        exportCount += 1;
        if (exportCount > 1) {
          context.report({ node, messageId: 'multiple' });
        }
      },
      ExportAllDeclaration(node) {
        exportCount += 1;
        if (exportCount > 1) {
          context.report({ node, messageId: 'multiple' });
        }
      },
    };
  },
};

export default defineConfig([
  {
    files: ['src/**/*.ts', 'tests/**/*.ts'],
    extends: [js.configs.recommended, tseslint.configs.recommended],
    plugins: {
      '@stylistic': stylistic,
    },
    rules: {
      '@stylistic/indent': ['error', 2, { SwitchCase: 1 }],
      '@stylistic/quotes': ['error', 'single', { avoidEscape: true }],
      '@stylistic/semi': ['error', 'always'],
      '@stylistic/comma-dangle': ['error', 'always-multiline'],
      'no-plusplus': 'error',
    },
  },
  {
    files: ['tests/**/*.test.ts'],
    ...jest.configs['flat/recommended'],
  },
  {
    files: ['src/functions/**/*.ts', 'src/mappings/**/*.ts'],
    plugins: {
      luthier: {
        rules: {
          'one-export-per-file': singleExportRule,
        },
      },
    },
    rules: {
      'luthier/one-export-per-file': 'error',
    },
  },
]);
