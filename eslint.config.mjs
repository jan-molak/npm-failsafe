import js from '@eslint/js';
import stylistic from '@stylistic/eslint-plugin';
import mocha from 'eslint-plugin-mocha';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import unicorn from 'eslint-plugin-unicorn';
import unusedImports from 'eslint-plugin-unused-imports';
import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig(
    globalIgnores([ '**/lib/**', 'coverage/**' ]),
    {
        files: [ '**/*.ts' ],
        extends: [
            js.configs.recommended,
            tseslint.configs.recommended,
            mocha.configs.recommended,
            unicorn.configs.recommended,
        ],
        languageOptions: {
            parserOptions: {
                project: [ './tsconfig.eslint.json' ],
                tsconfigRootDir: import.meta.dirname,
            },
        },
        plugins: {
            '@stylistic': stylistic,
            'simple-import-sort': simpleImportSort,
            'unused-imports': unusedImports,
        },
        rules: {
            'simple-import-sort/imports': 'error',
            'simple-import-sort/exports': 'error',
            'sort-imports': 'off',
            'unused-imports/no-unused-imports': 'error',

            '@stylistic/no-multiple-empty-lines': [ 'warn', { max: 1 } ],
            '@stylistic/indent': [ 'error', 4, { MemberExpression: 'off', SwitchCase: 1 } ],
            '@stylistic/quotes': [ 'error', 'single', { allowTemplateLiterals: 'always', avoidEscape: true } ],

            '@typescript-eslint/explicit-module-boundary-types': [ 'error', { allowHigherOrderFunctions: true } ],
            '@typescript-eslint/no-explicit-any': 'off',
            '@typescript-eslint/no-unused-vars': [ 'warn', { args: 'none', vars: 'all', varsIgnorePattern: '^.*_$' } ],

            'mocha/no-exclusive-tests': 'error',
            'mocha/no-mocha-arrows': 'off',
            'mocha/no-setup-in-describe': 'off',

            'unicorn/empty-brace-spaces': 'off',
            'unicorn/filename-case': [ 'error', { cases: { kebabCase: true, pascalCase: true, camelCase: true } } ],
            'unicorn/import-style': [ 'error', { styles: { path: false } } ],
            'unicorn/no-array-for-each': 'off',
            'unicorn/no-array-reduce': 'off',
            'unicorn/no-array-callback-reference': 'off',
            'unicorn/no-null': 'off',
            'unicorn/no-static-only-class': 'off',
            'unicorn/numeric-separators-style': 'off',
            'unicorn/prefer-array-flat': 'off',
            'unicorn/prefer-object-from-entries': 'off',
            'unicorn/prefer-module': 'off',
            'unicorn/prefer-node-protocol': 'off',
            'unicorn/prefer-spread': 'off',
            'unicorn/name-replacements': [ 'error', { allowList: { env: true, i: true } } ],
            // Rules added to the recommended presets by typescript-eslint 8 and eslint-plugin-unicorn 81.
            // Existing code doesn't follow them yet; they're disabled to keep this upgrade free of source changes.
            '@typescript-eslint/no-require-imports': 'off',
            '@typescript-eslint/no-unused-expressions': 'off',
            'unicorn/consistent-boolean-name': 'off',
            'unicorn/consistent-class-member-order': 'off',
            'unicorn/logical-assignment-operators': 'off',
            'unicorn/no-array-reverse': 'off',
            'unicorn/no-asterisk-prefix-in-documentation-comments': 'off',
            'unicorn/no-leading-empty-lines': 'off',
            'unicorn/no-this-outside-of-class': 'off',
            'unicorn/no-unnecessary-parameters': 'off',
            'unicorn/no-useless-boolean-cast': 'off',
            'unicorn/no-useless-template-literals': 'off',
            'unicorn/prefer-array-from-map': 'off',
            'unicorn/prefer-continue': 'off',
            'unicorn/prefer-object-iterable-methods': 'off',
            'unicorn/prefer-options-parameter': 'off',
            'unicorn/prefer-simple-condition-first': 'off',
        },
    },
);
